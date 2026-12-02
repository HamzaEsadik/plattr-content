// Writes sheets/de/*.csv from the authoring files.
// node authoring/build.mjs [--deals-week 2026-12-07]

import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { INGREDIENTS } from './ingredients.mjs';
import { DEAL_CANDIDATES, PRICES_UPDATED_AT, STORES } from './stores.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'sheets', 'de');
const LANGS = ['en', 'de', 'es', 'fr'];

const argWeek = process.argv.indexOf('--deals-week');
const dealsMonday = argWeek === -1 ? '2026-12-07' : process.argv[argWeek + 1];

const MASS = { mg: 0.001, g: 1, kg: 1000 };
const VOLUME = { ml: 1, cl: 10, dl: 100, l: 1000, tsp: 5, tbsp: 15, cup: 240 };

function hash(text) {
  let value = 2166136261;
  for (const char of text) {
    value = Math.imul(value ^ char.codePointAt(0), 16777619) >>> 0;
  }
  return value / 4294967295;
}

function csv(rows, columns) {
  const cell = (value) => {
    if (value === undefined || value === null || value === false) return '';
    const text = value === true ? 'TRUE' : String(value);
    return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return [columns.join(','), ...rows.map((row) => columns.map((key) => cell(row[key])).join(','))].join('\n') + '\n';
}

function split(names, what) {
  const parts = names.split('|');
  if (parts.length !== 4 || parts.some((part) => part.trim() === '')) {
    throw new Error(`${what}: needs English|Deutsch|Español|Français, got "${names}"`);
  }
  return parts;
}

function priceAt(base, store, ingredientId) {
  const jitter = 1 + (hash(`${store.id}:${ingredientId}`) - 0.5) * 0.08;
  const raw = base * store.factor * jitter;
  return Math.max(0.19, Math.round(raw * 10) / 10 - 0.01).toFixed(2);
}

function packLabel(qty, unit) {
  return `${String(qty).replace('.', 'p')}${unit}`;
}

const ingredients = new Map(INGREDIENTS.map((item) => [item.id, item]));
if (ingredients.size !== INGREDIENTS.length) throw new Error('duplicate ingredient id');

function grams(item, qty, unit) {
  if (unit in MASS) return qty * MASS[unit];
  if (unit in VOLUME) return qty * VOLUME[unit] * (item.gpml ?? 1);
  if (unit === 'pcs') {
    if (item.gpp === undefined) throw new Error(`${item.id}: pcs needs gpp`);
    return qty * item.gpp;
  }
  throw new Error(`${item.id}: unknown unit ${unit}`);
}

const recipeDir = path.join(here, 'recipes');
const recipes = [];
for (const file of readdirSync(recipeDir).filter((name) => name.endsWith('.mjs')).sort()) {
  const module = await import(pathToFileURL(path.join(recipeDir, file)).href);
  recipes.push(...module.default);
}

const translations = [];
const tr = (key, values) => {
  const [, de, es, fr] = values;
  translations.push({ key, de, es, fr });
};

const ingredientRows = INGREDIENTS.map((item) => {
  const names = split(item.names, item.id);
  tr(`ingredient.${item.id}.name`, names);
  return {
    id: item.id,
    name: names[0],
    aisle: item.aisle,
    baseUnit: item.unit,
    gramsPerPiece: item.gpp,
    gramsPerMl: item.gpml,
    allergens: item.al,
    flags: item.fl,
    proteinGroup: item.pg,
    pantryChipRank: item.pc,
    defaultPantryStaple: item.ps,
    oftenDislikedRank: item.od,
    pantryDurable: item.dur,
  };
});

const productRows = [];
for (const store of STORES) {
  for (const item of INGREDIENTS) {
    const [qty, unit, base] = item.pack;
    productRows.push({
      id: `${store.id}-${item.id}-${packLabel(qty, unit)}`,
      storeId: store.id,
      ingredientId: item.id,
      packQty: qty,
      packUnit: unit,
      price: priceAt(base, store, item.id),
      updatedAt: PRICES_UPDATED_AT,
    });
  }
}

const monday = new Date(`${dealsMonday}T00:00:00Z`);
if (monday.getUTCDay() !== 1) throw new Error(`--deals-week must be a Monday, got ${dealsMonday}`);
const saturday = new Date(monday.getTime() + 5 * 86400000).toISOString().slice(0, 10);
const dealRows = [];
for (const store of STORES) {
  const picks = [...DEAL_CANDIDATES]
    .sort((a, b) => hash(`${dealsMonday}:${store.id}:${a}`) - hash(`${dealsMonday}:${store.id}:${b}`))
    .slice(0, 6);
  for (const ingredientId of picks) {
    const product = productRows.find((row) => row.storeId === store.id && row.ingredientId === ingredientId);
    if (product === undefined) throw new Error(`deal candidate ${ingredientId} has no product`);
    const off = 0.2 + Math.floor(hash(`${dealsMonday}:${product.id}`) * 4) * 0.05;
    const dealPrice = Math.max(0.19, Math.round(Number(product.price) * (1 - off) * 10) / 10 - 0.01);
    dealRows.push({ productId: product.id, dealPrice: dealPrice.toFixed(2), validFrom: dealsMonday, validTo: saturday });
  }
}

const recipeRows = [];
const recipeIngredientRows = [];
const stepRows = [];
const seen = new Set();
for (const recipe of recipes) {
  if (seen.has(recipe.id)) throw new Error(`duplicate recipe ${recipe.id}`);
  seen.add(recipe.id);
  const total = { kcal: 0, p: 0, c: 0, f: 0 };
  for (const [ingredientId, qty, unit, options = {}] of recipe.ing) {
    const item = ingredients.get(ingredientId);
    if (item === undefined) throw new Error(`${recipe.id}: unknown ingredient ${ingredientId}`);
    if (!options.opt) {
      const g = grams(item, qty, unit) / 100;
      total.kcal += item.n[0] * g;
      total.p += item.n[1] * g;
      total.c += item.n[2] * g;
      total.f += item.n[3] * g;
    }
    recipeIngredientRows.push({ recipeId: recipe.id, ingredientId, qty, unit, optional: options.opt === true });
  }
  const per = (value) => Math.round(value / recipe.serves);
  const nutrition = { kcal: per(total.kcal), proteinG: per(total.p), carbsG: per(total.c), fatG: per(total.f) };
  const tags = new Set((recipe.tags ?? '').split('|').filter(Boolean));
  if (nutrition.proteinG >= 30) tags.add('highProtein');
  if (nutrition.kcal <= 500) tags.add('lowCalorie');
  if (recipe.total <= 30) tags.add('quick');

  if (recipe.title.length !== 4 || recipe.summary.length !== 4) throw new Error(`${recipe.id}: title and summary need 4 languages`);
  tr(`recipe.${recipe.id}.title`, recipe.title);
  tr(`recipe.${recipe.id}.summary`, recipe.summary);
  recipe.steps.forEach((step, index) => {
    const [en, de, es, fr, extra = {}] = step;
    if ([en, de, es, fr].some((text) => typeof text !== 'string' || text === '')) {
      throw new Error(`${recipe.id}: step ${index + 1} needs 4 languages`);
    }
    tr(`recipe.${recipe.id}.step.${index + 1}`, [en, de, es, fr]);
    stepRows.push({ recipeId: recipe.id, step: index + 1, text: en, timerMin: extra.timer, tempC: extra.temp });
  });
  recipeRows.push({
    id: recipe.id,
    title: recipe.title[0],
    summary: recipe.summary[0],
    slots: recipe.slots,
    servings: recipe.serves,
    activeMin: recipe.active,
    totalMin: recipe.total,
    equipment: recipe.eq,
    cuisine: recipe.cuisine,
    tags: [...tags].join('|'),
    leftoverDays: recipe.left,
    photoUrl: recipe.photo?.url,
    photoCredit: recipe.photo?.credit,
    ...nutrition,
    version: recipe.version ?? 1,
  });
}

mkdirSync(out, { recursive: true });
const write = (name, rows, columns) => writeFileSync(path.join(out, `${name}.csv`), csv(rows, columns));
write('settings', [
  { key: 'country', value: 'DE' },
  { key: 'enabled', value: 'TRUE' },
  { key: 'currency', value: 'EUR' },
  { key: 'languages', value: LANGS.join('|') },
  { key: 'adultMealCost', value: '3.20' },
  { key: 'kidMealCost', value: '2.00' },
], ['key', 'value']);
write('stores', STORES.map(({ id, name, aisleOrder }) => ({ id, name, aisleOrder })), ['id', 'name', 'aisleOrder']);
write('ingredients', ingredientRows, ['id', 'name', 'aisle', 'baseUnit', 'gramsPerPiece', 'gramsPerMl', 'allergens', 'flags', 'proteinGroup', 'pantryChipRank', 'defaultPantryStaple', 'oftenDislikedRank', 'pantryDurable']);
write('products', productRows, ['id', 'storeId', 'ingredientId', 'packQty', 'packUnit', 'price', 'updatedAt']);
write('deals', dealRows, ['productId', 'dealPrice', 'validFrom', 'validTo']);
write('recipes', recipeRows, ['id', 'title', 'summary', 'slots', 'servings', 'activeMin', 'totalMin', 'equipment', 'cuisine', 'tags', 'leftoverDays', 'photoUrl', 'photoCredit', 'kcal', 'proteinG', 'carbsG', 'fatG', 'version']);
write('recipe-ingredients', recipeIngredientRows, ['recipeId', 'ingredientId', 'qty', 'unit', 'optional']);
write('steps', stepRows, ['recipeId', 'step', 'text', 'timerMin', 'tempC']);
write('translations', translations, ['key', 'de', 'es', 'fr']);

const bySlot = {};
for (const recipe of recipes) for (const slot of recipe.slots.split('|')) bySlot[slot] = (bySlot[slot] ?? 0) + 1;
console.log(`${recipes.length} recipes`, bySlot, `${INGREDIENTS.length} ingredients, ${productRows.length} products, ${dealRows.length} deals`);
