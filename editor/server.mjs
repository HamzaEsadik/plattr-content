// Local content editor: node editor/server.mjs, then open http://localhost:4321
// Listens on this Mac only. Reads and writes authoring/data; Check and Publish call the app repository.

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildSheets } from '../authoring/build.mjs';
import { dealProblems, ingredientProblems, isId, isMonday, recipeProblems } from '../authoring/lib.mjs';
import {
  deleteRecipe,
  listCountries,
  loadData,
  recipeExists,
  saveDeals,
  saveIngredients,
  saveRecipe,
  saveSettings,
  saveStores,
} from '../authoring/store.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const contentRoot = path.resolve(here, '..');
const appRoot = path.resolve(process.env.PLATTR_APP ?? path.join(contentRoot, '..', 'plattr'));
const PORT = Number(process.env.PORT ?? 4321);
/** Where public/ is served; recipe photos are linked from here. */
const SITE = (process.env.PLATTR_SITE ?? 'https://hamzaesadik.github.io/plattr-content').replace(/\/$/, '');
const photosDir = path.join(contentRoot, 'public', 'photos');
const MAX_PHOTO_BYTES = 25 * 1024 * 1024;

const STATIC = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
  '/lib.mjs': ['../authoring/lib.mjs', 'text/javascript; charset=utf-8'],
};

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', env: process.env });
  return {
    ok: result.status === 0,
    text: `$ ${[command, ...args].join(' ')}\n${result.stdout ?? ''}${result.stderr ?? ''}${result.error ? String(result.error) : ''}`,
  };
}

function usage(data) {
  const recipesByIngredient = {};
  for (const recipe of data.recipes) {
    for (const item of recipe.ingredients) {
      (recipesByIngredient[item.id] ??= []).push(recipe.id);
    }
  }
  return recipesByIngredient;
}

function sameContent(a, b) {
  const { version: _a, ...restA } = a;
  const { version: _b, ...restB } = b;
  return JSON.stringify(restA) === JSON.stringify(restB);
}

function check() {
  const sheets = path.join(contentRoot, 'sheets');
  const steps = [];
  try {
    steps.push({ ok: true, text: `Sheets written: ${buildSheets()}` });
  } catch (error) {
    return { ok: false, text: `Could not write the sheets: ${error.message}` };
  }
  if (!existsSync(path.join(appRoot, 'package.json'))) {
    return { ok: false, text: `The app repository was not found at ${appRoot}. Start the editor with PLATTR_APP=<path>.` };
  }
  steps.push(run('npm', ['run', '-s', 'content:validate', '--', '--dataset', sheets], appRoot));
  if (steps.at(-1).ok) steps.push(run('npm', ['run', '-s', 'content:coverage', '--', '--dataset', sheets], appRoot));
  return { ok: steps.every((step) => step.ok), text: steps.map((step) => step.text).join('\n') };
}

function operatorReady() {
  const file = path.join(appRoot, 'content-tools', 'site', 'operator.json');
  return existsSync(file) && JSON.parse(readFileSync(file, 'utf8')).standIn !== true;
}

function publish(message) {
  const checked = check();
  if (!checked.ok) return { ok: false, text: `Fix the problems below first.\n\n${checked.text}` };
  if (!operatorReady()) {
    return {
      ok: false,
      text: `${checked.text}\n\nNot published: the postal address in content-tools/site/operator.json is still a stand-in, so the privacy policy and terms are not ready to go online.`,
    };
  }
  const sheets = path.join(contentRoot, 'sheets');
  const pub = path.join(contentRoot, 'public');
  const steps = [checked];
  for (const [command, args, cwd] of [
    ['npm', ['run', '-s', 'content:build', '--', '--dataset', sheets, '--out', pub], appRoot],
    ['npm', ['run', '-s', 'content:site', '--', '--out', pub], appRoot],
    ['git', ['add', 'authoring', 'sheets', 'public'], contentRoot],
  ]) {
    const result = run(command, args, cwd);
    steps.push(result);
    if (!result.ok) return { ok: false, text: steps.map((step) => step.text).join('\n') };
  }
  const staged = run('git', ['diff', '--cached', '--quiet'], contentRoot);
  if (staged.ok) {
    steps.push({ ok: true, text: 'Nothing changed since the last publish.' });
    return { ok: true, text: steps.map((step) => step.text).join('\n') };
  }
  for (const [command, args] of [
    ['git', ['commit', '-m', message?.trim() || `content: update ${new Date().toISOString().slice(0, 10)}`]],
    ['git', ['push']],
  ]) {
    const result = run(command, args, contentRoot);
    steps.push(result);
    if (!result.ok) return { ok: false, text: steps.map((step) => step.text).join('\n') };
  }
  steps.push({ ok: true, text: 'Published. GitHub deploys it in about a minute; the app picks it up on its next content check.' });
  return { ok: true, text: steps.map((step) => step.text).join('\n') };
}

function status() {
  const result = run('git', ['status', '--porcelain', 'authoring', 'sheets', 'public'], contentRoot);
  const changed = result.text.split('\n').slice(1).filter((line) => line.trim() !== '').length;
  return { changedFiles: changed, operatorReady: operatorReady(), appRoot };
}

async function rawBody(request, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) throw new Error('The photo is larger than 25 MB.');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

/** Any image macOS can read (JPEG, PNG, HEIC…) becomes a 1200 px JPEG named after its content. */
function savePhoto(recipeId, bytes) {
  const work = path.join(tmpdir(), `plattr-photo-${process.pid}-${Date.now()}`);
  mkdirSync(work, { recursive: true });
  try {
    const input = path.join(work, 'input');
    const output = path.join(work, 'photo.jpg');
    writeFileSync(input, bytes);
    const converted = spawnSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '1200', input, '--out', output], { encoding: 'utf8' });
    if (converted.status !== 0 || !existsSync(output)) throw new Error('This file is not an image macOS can open.');
    const jpeg = readFileSync(output);
    const name = `${recipeId}-${createHash('sha256').update(jpeg).digest('hex').slice(0, 8)}.jpg`;
    mkdirSync(photosDir, { recursive: true });
    renameSync(output, path.join(photosDir, name));
    return { name, url: `${SITE}/photos/${name}`, kilobytes: Math.round(jpeg.length / 1024) };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

async function body(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString('utf8');
  return text === '' ? {} : JSON.parse(text);
}

function send(response, status, value) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  response.end(JSON.stringify(value));
}

async function api(request, response, parts, country) {
  const [resource, id] = parts;
  if (request.method === 'GET' && resource === 'countries') {
    return send(response, 200, listCountries().map((code) => ({ code, settings: loadData(code).settings })));
  }
  if (!listCountries().includes(country)) return send(response, 404, { problems: [`Unknown country "${country}"`] });
  const data = loadData(country);

  if (request.method === 'GET' && resource === 'data') {
    return send(response, 200, { ...data, usage: usage(data), status: status() });
  }

  if (resource === 'recipes' && isId(id)) {
    if (request.method === 'PUT') {
      const { recipe, previousId } = await body(request);
      const byId = new Map(data.ingredients.map((item) => [item.id, item]));
      const problems = recipeProblems(recipe, byId);
      if (recipe.id !== previousId && recipeExists(country, recipe.id)) problems.push(`A recipe with the id "${recipe.id}" already exists.`);
      if (problems.length > 0) return send(response, 422, { problems });
      const previous = data.recipes.find((item) => item.id === (previousId ?? recipe.id));
      const saved = { ...recipe, version: previous === undefined ? 1 : sameContent(previous, recipe) ? previous.version : (previous.version ?? 1) + 1 };
      saveRecipe(country, saved, previousId);
      return send(response, 200, { recipe: saved });
    }
    if (request.method === 'DELETE') {
      deleteRecipe(country, id);
      return send(response, 200, {});
    }
  }

  if (resource === 'ingredients' && isId(id)) {
    const used = usage(data)[id] ?? [];
    if (request.method === 'PUT') {
      const { ingredient, previousId } = await body(request);
      const problems = ingredientProblems(ingredient);
      for (const [storeId, price] of Object.entries(ingredient.storePrices ?? {})) {
        if (!data.stores.stores.some((store) => store.id === storeId)) problems.push(`Unknown store ${storeId}.`);
        if (!(price > 0)) problems.push(`The price at ${storeId} must be above 0.`);
      }
      const renamed = previousId !== undefined && previousId !== ingredient.id;
      if ((previousId === undefined || renamed) && data.ingredients.some((item) => item.id === ingredient.id)) {
        problems.push(`An ingredient with the id "${ingredient.id}" already exists.`);
      }
      if (renamed && (usage(data)[previousId] ?? []).length > 0) problems.push('The id of an ingredient that recipes use cannot change.');
      if (problems.length > 0) return send(response, 422, { problems });
      const rest = data.ingredients.filter((item) => item.id !== (previousId ?? ingredient.id));
      saveIngredients(country, [...rest, ingredient]);
      return send(response, 200, { ingredient });
    }
    if (request.method === 'DELETE') {
      if (used.length > 0) return send(response, 422, { problems: [`Used by ${used.length} recipes: ${used.join(', ')}`] });
      if (data.deals.some((deal) => deal.ingredient === id)) return send(response, 422, { problems: ['This ingredient has offers. Delete them first.'] });
      if (data.ingredients.find((item) => item.id === id)?.pantryChipRank || data.ingredients.find((item) => item.id === id)?.oftenDislikedRank) {
        return send(response, 422, { problems: ['This ingredient is one of the onboarding chips and cannot be deleted.'] });
      }
      saveIngredients(country, data.ingredients.filter((item) => item.id !== id));
      return send(response, 200, {});
    }
  }

  if (resource === 'stores' && request.method === 'PUT') {
    const stores = await body(request);
    const problems = [];
    if (!isMonday(stores.dealsWeek)) problems.push('The offers week must start on a Monday.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(stores.pricesUpdatedAt ?? '')) problems.push('The estimate date must look like 2026-12-01.');
    const ranks = stores.stores.map((store) => store.rank);
    if (ranks.some((rank) => !Number.isInteger(rank) || rank < 1) || new Set(ranks).size !== ranks.length) problems.push('Every store needs its own position.');
    for (const store of stores.stores) {
      if (!(store.factor > 0.5 && store.factor < 2)) problems.push(`${store.name}: the price level must be between 0.5 and 2.`);
      if (store.offersUrl !== undefined && !/^https:\/\/\S+$/.test(store.offersUrl)) problems.push(`${store.name}: the offers page must start with https://`);
      if (store.pricesCheckedOn !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(store.pricesCheckedOn)) problems.push(`${store.name}: the checked date must look like 2026-12-01.`);
    }
    if (problems.length > 0) return send(response, 422, { problems });
    saveStores(country, stores);
    return send(response, 200, { stores });
  }

  if (resource === 'settings' && request.method === 'PUT') {
    const { enabled, adultMealCost, kidMealCost, flyersUrl } = await body(request);
    const problems = [];
    if (flyersUrl !== undefined && !/^https:\/\/\S+$/.test(flyersUrl)) problems.push('The flyer site must start with https://');
    if (!(adultMealCost > 0) || !(kidMealCost > 0)) problems.push('Meal costs must be above 0.');
    if (enabled === true && data.recipes.length === 0) problems.push('A country needs recipes before it can be switched on.');
    if (problems.length > 0) return send(response, 422, { problems });
    const { flyersUrl: _previous, ...rest } = data.settings;
    saveSettings(country, { ...rest, enabled: enabled === true, adultMealCost, kidMealCost, ...(flyersUrl ? { flyersUrl } : {}) });
    return send(response, 200, {});
  }

  if (resource === 'deals' && request.method === 'PUT') {
    const deals = await body(request);
    const ingredientsById = new Map(data.ingredients.map((item) => [item.id, item]));
    const storesById = new Map(data.stores.stores.map((store) => [store.id, store]));
    const problems = [];
    const seen = new Set();
    deals.forEach((deal, index) => {
      for (const problem of dealProblems(deal, ingredientsById, storesById)) problems.push(`Offer ${index + 1}: ${problem}`);
      const key = `${deal.store}|${deal.ingredient}`;
      const overlapping = deals.some((other, otherIndex) => otherIndex !== index && `${other.store}|${other.ingredient}` === key && other.from <= deal.to && deal.from <= other.to);
      if (overlapping && !seen.has(key)) problems.push(`Two offers on ${deal.ingredient} at ${storesById.get(deal.store)?.name ?? deal.store} overlap.`);
      if (overlapping) seen.add(key);
    });
    if (problems.length > 0) return send(response, 422, { problems });
    saveDeals(country, deals.map(({ store, ingredient, price, from, to, label }) => ({ store, ingredient, price, from, to, ...(label?.trim() ? { label: label.trim() } : {}) })));
    return send(response, 200, {});
  }

  if (resource === 'photo' && request.method === 'POST' && isId(id)) {
    const photo = savePhoto(id, await rawBody(request, MAX_PHOTO_BYTES));
    return send(response, 200, photo);
  }

  if (resource === 'photo-everywhere' && request.method === 'POST' && isId(id)) {
    const { photo } = await body(request);
    if (photo !== undefined && !/^https:\/\/\S+$/.test(photo.url ?? '')) return send(response, 422, { problems: ['The photo address must start with https://'] });
    const updated = [];
    for (const other of listCountries()) {
      if (other === country) continue;
      const recipe = loadData(other).recipes.find((item) => item.id === id);
      if (recipe === undefined) continue;
      const { photo: _old, ...rest } = recipe;
      const next = { ...rest, ...(photo === undefined ? {} : { photo }) };
      if (JSON.stringify(next) !== JSON.stringify(recipe)) {
        saveRecipe(other, { ...next, version: (recipe.version ?? 1) + 1 });
        updated.push(other.toUpperCase());
      }
    }
    return send(response, 200, { updated });
  }

  if (request.method === 'POST' && resource === 'check') return send(response, 200, check());
  if (request.method === 'POST' && resource === 'publish') {
    const { message } = await body(request);
    return send(response, 200, publish(message));
  }

  return send(response, 404, { problems: ['Not found'] });
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', `http://localhost:${PORT}`);
    if (url.pathname.startsWith('/api/')) {
      const country = url.searchParams.get('country') ?? listCountries()[0];
      return await api(request, response, url.pathname.slice(5).split('/').map(decodeURIComponent), country);
    }
    if (request.method === 'GET' && /^\/photos\/[a-z0-9-]+\.jpg$/.test(url.pathname)) {
      const file = path.join(photosDir, path.basename(url.pathname));
      if (existsSync(file)) {
        response.writeHead(200, { 'content-type': 'image/jpeg', 'cache-control': 'no-store' });
        return response.end(readFileSync(file));
      }
    }
    const entry = STATIC[url.pathname];
    if (entry === undefined || request.method !== 'GET') {
      response.writeHead(404);
      return response.end('Not found');
    }
    response.writeHead(200, { 'content-type': entry[1], 'cache-control': 'no-store' });
    response.end(readFileSync(path.join(here, entry[0])));
  } catch (error) {
    send(response, 500, { problems: [error.message] });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Plattr content editor: http://localhost:${PORT}`);
  console.log(`App repository: ${appRoot}`);
});
