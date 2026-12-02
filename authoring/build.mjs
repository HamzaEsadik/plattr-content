// Writes sheets/<country>/*.csv from authoring/data/<country>.
// node authoring/build.mjs [--deals-week 2026-12-07]

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { LANGS, addDays, dealsOfWeek, derivedTags, isMonday, nutritionOf, storePrice } from './lib.mjs';
import { listCountries, loadData } from './store.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));

function csv(rows, columns) {
  const cell = (value) => {
    if (value === undefined || value === null || value === false) return '';
    const text = value === true ? 'TRUE' : Array.isArray(value) ? value.join('|') : String(value);
    return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return `${[columns.join(','), ...rows.map((row) => columns.map((key) => cell(row[key])).join(','))].join('\n')}\n`;
}

export function nextMonday(today = new Date()) {
  const date = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  date.setUTCDate(date.getUTCDate() + ((8 - date.getUTCDay()) % 7 || 7));
  return date.toISOString().slice(0, 10);
}

export function buildCountry(country, { dealsWeek } = {}) {
  const { settings, ingredients, stores, deals, recipes } = loadData(country);
  const out = path.join(here, '..', 'sheets', country);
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
      const { qty, unit } = item.pack;
      productRows.push({
        id: `${store.id}-${item.id}-${String(qty).replace('.', 'p')}${unit}`,
        storeId: store.id,
        ingredientId: item.id,
        packQty: qty,
        packUnit: unit,
        price: storePrice(item, store).toFixed(2),
        updatedAt: item.storePrices?.[store.id] !== undefined ? (store.pricesCheckedOn ?? stores.pricesUpdatedAt) : stores.pricesUpdatedAt,
      });
    }
  }

  if (!isMonday(dealsMonday)) throw new Error(`The deals week must start on a Monday, got ${dealsMonday}`);
  const productFor = new Map(productRows.map((row) => [`${row.storeId}|${row.ingredientId}`, row]));
  const dealRows = dealsOfWeek(deals, dealsMonday).map((deal) => {
    const product = productFor.get(`${deal.store}|${deal.ingredient}`);
    if (product === undefined) throw new Error(`No product for the offer on ${deal.ingredient} at ${deal.store}`);
    return { productId: product.id, dealPrice: deal.price.toFixed(2), validFrom: deal.from, validTo: deal.to, label: deal.label };
  });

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
    { key: 'country', value: settings.country },
    { key: 'enabled', value: settings.enabled ? 'TRUE' : 'FALSE' },
    { key: 'currency', value: settings.currency },
    { key: 'languages', value: (settings.languages ?? LANGS).join('|') },
    { key: 'adultMealCost', value: settings.adultMealCost.toFixed(2) },
    { key: 'kidMealCost', value: settings.kidMealCost.toFixed(2) },
    { key: 'dealsWeek', value: dealsMonday },
  ], ['key', 'value']);
  write('stores', stores.stores.map(({ id, name, rank, aisleOrder }) => ({ id, name, rank, aisleOrder })), ['id', 'name', 'rank', 'aisleOrder']);
  write('ingredients', ingredientRows, ['id', 'name', 'aisle', 'baseUnit', 'gramsPerPiece', 'gramsPerMl', 'allergens', 'flags', 'proteinGroup', 'pantryChipRank', 'defaultPantryStaple', 'oftenDislikedRank', 'pantryDurable']);
  write('products', productRows, ['id', 'storeId', 'ingredientId', 'packQty', 'packUnit', 'price', 'updatedAt']);
  write('deals', dealRows, ['productId', 'dealPrice', 'validFrom', 'validTo', 'label']);
  for (const row of dealRows) {
    if (row.label) translations.push({ key: `deal.${row.productId}.${row.validFrom}.label`, de: row.label, es: row.label, fr: row.label });
  }
  write('recipes', recipeRows, ['id', 'title', 'summary', 'slots', 'servings', 'activeMin', 'totalMin', 'equipment', 'cuisine', 'tags', 'leftoverDays', 'photoUrl', 'photoCredit', 'kcal', 'proteinG', 'carbsG', 'fatG', 'version']);
  write('recipe-ingredients', recipeIngredientRows, ['recipeId', 'ingredientId', 'qty', 'unit', 'optional']);
  write('steps', stepRows, ['recipeId', 'step', 'text', 'timerMin', 'tempC']);
  write('translations', translations, ['key', 'de', 'es', 'fr']);

  const bySlot = {};
  for (const recipe of recipes) for (const slot of recipe.slots) bySlot[slot] = (bySlot[slot] ?? 0) + 1;
  return `${settings.country}: ${recipes.length} recipes ${JSON.stringify(bySlot)}, ${ingredients.length} ingredients, ${productRows.length} products, ${dealRows.length} deals for the week of ${dealsMonday} (to ${addDays(dealsMonday, 6)})`;
}

/** Every country; `dealsWeek` only overrides the week of a single-country build. */
export function buildSheets() {
  return listCountries().map((country) => buildCountry(country)).join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const index = process.argv.indexOf('--deals-week');
  const countryIndex = process.argv.indexOf('--country');
  if (countryIndex !== -1) {
    console.log(buildCountry(process.argv[countryIndex + 1], index === -1 ? {} : { dealsWeek: process.argv[index + 1] }));
  } else {
    console.log(buildSheets());
  }
}
