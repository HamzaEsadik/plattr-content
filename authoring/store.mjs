// Reads and writes authoring/data. One JSON file per recipe keeps changes easy to review in git.

import { existsSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { isId } from './lib.mjs';

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
const recipesDir = path.join(dataDir, 'recipes');

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

function writeJson(file, value) {
  const temporary = `${file}.tmp`;
  writeFileSync(temporary, `${JSON.stringify(value, null, 2)}\n`);
  renameSync(temporary, file);
}

function recipeFile(id) {
  if (!isId(id)) throw new Error(`"${id}" is not a valid id`);
  return path.join(recipesDir, `${id}.json`);
}

export function loadData() {
  const recipes = readdirSync(recipesDir)
    .filter((name) => name.endsWith('.json'))
    .sort()
    .map((name) => readJson(path.join(recipesDir, name)));
  return {
    ingredients: readJson(path.join(dataDir, 'ingredients.json')),
    stores: readJson(path.join(dataDir, 'stores.json')),
    deals: readJson(path.join(dataDir, 'deals.json')),
    recipes,
  };
}

export function saveRecipe(recipe, previousId) {
  writeJson(recipeFile(recipe.id), recipe);
  if (previousId !== undefined && previousId !== recipe.id && existsSync(recipeFile(previousId))) {
    rmSync(recipeFile(previousId));
  }
}

export function deleteRecipe(id) {
  rmSync(recipeFile(id), { force: true });
}

export function recipeExists(id) {
  return existsSync(recipeFile(id));
}

export function saveIngredients(ingredients) {
  writeJson(path.join(dataDir, 'ingredients.json'), [...ingredients].sort((a, b) => (a.id < b.id ? -1 : 1)));
}

export function saveStores(stores) {
  writeJson(path.join(dataDir, 'stores.json'), stores);
}

export function saveDeals(deals) {
  const sorted = [...deals].sort((a, b) => a.from.localeCompare(b.from) || a.store.localeCompare(b.store) || a.ingredient.localeCompare(b.ingredient));
  writeJson(path.join(dataDir, 'deals.json'), sorted);
}
