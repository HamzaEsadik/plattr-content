// Writes sheets/de/*.csv from authoring/data.
// node authoring/build.mjs [--deals-week 2026-12-07]

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { LANGS, derivedTags, nutritionOf } from './lib.mjs';
import { loadData } from './store.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'sheets', 'de');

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
    const text = value === true ? 'TRUE' : Array.isArray(value) ? value.join('|') : String(value);
    return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return `${[columns.join(','), ...rows.map((row) => columns.map((key) => cell(row[key])).join(','))].join('\n')}\n`;
}

function priceAt(base, store, ingredientId) {
  const jitter = 1 + (hash(`${store.id}:${ingredientId}`) - 0.5) * 0.08;
  const raw = base * store.factor * jitter;
  return Math.max(0.19, Math.round(raw * 10) / 10 - 0.01).toFixed(2);
}

export function nextMonday(today = new Date()) {
  const date = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  date.setUTCDate(date.getUTCDate() + ((8 - date.getUTCDay()) % 7 || 7));
  return date.toISOString().slice(0, 10);
}

export function buildSheets({ dealsWeek } = {}) {
  const { ingredients, stores, recipes } = loadData();
  const ingredientsById = new Map(ingredients.map((item) => [item.id, item]));
  const dealsMonday = dealsWeek ?? stores.dealsWeek ?? nextMonday();

  const translations = [];
  const tr = (key, text) => translations.push({ key, de: text.de, es: text.es, fr: text.fr });

  const ingredientRows = ingredients.map((item) => {
    tr(`ingredient.${item.id}.name`, item.names);
    return {
      id: item.id,
      name: item.names.en,
      aisle: item.aisle,
      baseUnit: item.unit,
      gramsPerPiece: item.gramsPerPiece,
      gramsPerMl: item.gramsPerMl,
      allergens: item.allergens,
      flags: item.flags,
      proteinGroup: item.proteinGroup,
      pantryChipRank: item.pantryChipRank,
      defaultPantryStaple: item.defaultPantryStaple,
      oftenDislikedRank: item.oftenDislikedRank,
      pantryDurable: item.pantryDurable,
    };
  });

  const productRows = [];
  for (const store of stores.stores) {
    for (const item of ingredients) {
      const { qty, unit, price } = item.pack;
      productRows.push({
        id: `${store.id}-${item.id}-${String(qty).replace('.', 'p')}${unit}`,
        storeId: store.id,
        ingredientId: item.id,
        packQty: qty,
        packUnit: unit,
        price: priceAt(price, store, item.id),
        updatedAt: stores.pricesUpdatedAt,
      });
    }
  }

  const monday = new Date(`${dealsMonday}T00:00:00Z`);
  if (Number.isNaN(monday.getTime()) || monday.getUTCDay() !== 1) {
    throw new Error(`The deals week must start on a Monday, got ${dealsMonday}`);
  }
  const saturday = new Date(monday.getTime() + 5 * 86400000).toISOString().slice(0, 10);
  const dealRows = [];
  for (const store of stores.stores) {
    const picks = stores.dealCandidates
      .filter((id) => ingredientsById.has(id))
      .sort((a, b) => hash(`${dealsMonday}:${store.id}:${a}`) - hash(`${dealsMonday}:${store.id}:${b}`))
      .slice(0, 6);
    for (const ingredientId of picks) {
      const product = productRows.find((row) => row.storeId === store.id && row.ingredientId === ingredientId);
      const off = 0.2 + Math.floor(hash(`${dealsMonday}:${product.id}`) * 4) * 0.05;
      const dealPrice = Math.max(0.19, Math.round(Number(product.price) * (1 - off) * 10) / 10 - 0.01);
      dealRows.push({ productId: product.id, dealPrice: dealPrice.toFixed(2), validFrom: dealsMonday, validTo: saturday });
    }
  }

  const recipeRows = [];
  const recipeIngredientRows = [];
  const stepRows = [];
  for (const recipe of recipes) {
    const nutrition = nutritionOf(recipe, ingredientsById);
    for (const item of recipe.ingredients) {
      recipeIngredientRows.push({ recipeId: recipe.id, ingredientId: item.id, qty: item.qty, unit: item.unit, optional: item.optional === true });
    }
    tr(`recipe.${recipe.id}.title`, recipe.title);
    tr(`recipe.${recipe.id}.summary`, recipe.summary);
    recipe.steps.forEach((step, index) => {
      tr(`recipe.${recipe.id}.step.${index + 1}`, step.text);
      stepRows.push({ recipeId: recipe.id, step: index + 1, text: step.text.en, timerMin: step.timerMin, tempC: step.tempC });
    });
    recipeRows.push({
      id: recipe.id,
      title: recipe.title.en,
      summary: recipe.summary.en,
      slots: recipe.slots,
      servings: recipe.servings,
      activeMin: recipe.activeMin,
      totalMin: recipe.totalMin,
      equipment: recipe.equipment,
      cuisine: recipe.cuisine,
      tags: derivedTags(recipe, nutrition),
      leftoverDays: recipe.leftoverDays,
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
  write('stores', stores.stores.map(({ id, name, aisleOrder }) => ({ id, name, aisleOrder })), ['id', 'name', 'aisleOrder']);
  write('ingredients', ingredientRows, ['id', 'name', 'aisle', 'baseUnit', 'gramsPerPiece', 'gramsPerMl', 'allergens', 'flags', 'proteinGroup', 'pantryChipRank', 'defaultPantryStaple', 'oftenDislikedRank', 'pantryDurable']);
  write('products', productRows, ['id', 'storeId', 'ingredientId', 'packQty', 'packUnit', 'price', 'updatedAt']);
  write('deals', dealRows, ['productId', 'dealPrice', 'validFrom', 'validTo']);
  write('recipes', recipeRows, ['id', 'title', 'summary', 'slots', 'servings', 'activeMin', 'totalMin', 'equipment', 'cuisine', 'tags', 'leftoverDays', 'photoUrl', 'photoCredit', 'kcal', 'proteinG', 'carbsG', 'fatG', 'version']);
  write('recipe-ingredients', recipeIngredientRows, ['recipeId', 'ingredientId', 'qty', 'unit', 'optional']);
  write('steps', stepRows, ['recipeId', 'step', 'text', 'timerMin', 'tempC']);
  write('translations', translations, ['key', 'de', 'es', 'fr']);

  const bySlot = {};
  for (const recipe of recipes) for (const slot of recipe.slots) bySlot[slot] = (bySlot[slot] ?? 0) + 1;
  return `${recipes.length} recipes ${JSON.stringify(bySlot)}, ${ingredients.length} ingredients, ${productRows.length} products, ${dealRows.length} deals for the week of ${dealsMonday}`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const index = process.argv.indexOf('--deals-week');
  console.log(buildSheets(index === -1 ? {} : { dealsWeek: process.argv[index + 1] }));
}
