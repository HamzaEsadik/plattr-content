// Reads and writes authoring/data/<country>. One JSON file per recipe keeps changes easy to review in git.

import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { isId } from './lib.mjs';

const dataRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

function writeJson(file, value) {
  const temporary = `${file}.tmp`;
  writeFileSync(temporary, `${JSON.stringify(value, null, 2)}\n`);
  renameSync(temporary, file);
}

/** Country folders, lowercase ISO codes such as `de`. */
export function listCountries() {
  return readdirSync(dataRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^[a-z]{2}$/.test(entry.name) && existsSync(path.join(dataRoot, entry.name, 'settings.json')))
    .map((entry) => entry.name)
    .sort();
}

function countryDir(country) {
  if (!listCountries().includes(country)) throw new Error(`Unknown country "${country}"`);
  return path.join(dataRoot, country);
}

function recipeFile(country, id) {
  if (!isId(id)) throw new Error(`"${id}" is not a valid id`);
  return path.join(countryDir(country), 'recipes', `${id}.json`);
}

export function loadData(country) {
  const dir = countryDir(country);
  const recipesDir = path.join(dir, 'recipes');
  mkdirSync(recipesDir, { recursive: true });
  const recipes = readdirSync(recipesDir)
    .filter((name) => name.endsWith('.json'))
    .sort()
    .map((name) => readJson(path.join(recipesDir, name)));
  return {
    country,
    settings: readJson(path.join(dir, 'settings.json')),
    ingredients: readJson(path.join(dir, 'ingredients.json')),
    stores: readJson(path.join(dir, 'stores.json')),
    deals: readJson(path.join(dir, 'deals.json')),
    recipes,
  };
}

export function saveRecipe(country, recipe, previousId) {
  writeJson(recipeFile(country, recipe.id), recipe);
  if (previousId !== undefined && previousId !== recipe.id && existsSync(recipeFile(country, previousId))) {
    rmSync(recipeFile(country, previousId));
  }
}

export function deleteRecipe(country, id) {
  rmSync(recipeFile(country, id), { force: true });
}

export function recipeExists(country, id) {
  return existsSync(recipeFile(country, id));
}

export function saveIngredients(country, ingredients) {
  writeJson(path.join(countryDir(country), 'ingredients.json'), [...ingredients].sort((a, b) => (a.id < b.id ? -1 : 1)));
}

export function saveSettings(country, settings) {
  writeJson(path.join(countryDir(country), 'settings.json'), settings);
}

export function saveStores(country, stores) {
  const ordered = { ...stores, stores: [...stores.stores].sort((a, b) => a.rank - b.rank) };
  writeJson(path.join(countryDir(country), 'stores.json'), ordered);
}

export function saveDeals(country, deals) {
  const sorted = [...deals].sort((a, b) => a.from.localeCompare(b.from) || a.store.localeCompare(b.store) || a.ingredient.localeCompare(b.ingredient));
  writeJson(path.join(countryDir(country), 'deals.json'), sorted);
}
