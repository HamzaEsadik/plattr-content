// Shared by build.mjs (Node) and the editor (browser): no Node imports here.

export const LANGS = ['en', 'de', 'es', 'fr'];
export const LANG_NAMES = { en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français' };
export const SLOTS = ['breakfast', 'lunch', 'dinner', 'lunchbox', 'snack'];
export const EQUIPMENT = ['oven', 'stovetop', 'microwave', 'airfryer', 'slowcooker', 'blender'];
export const AUTHORED_TAGS = ['kidFriendly', 'batchable', 'freezable'];
export const AISLES = ['produce', 'meat-fish', 'dairy-eggs', 'bakery', 'pantry', 'frozen'];
export const BASE_UNITS = ['g', 'ml', 'pcs'];
export const UNITS = ['g', 'kg', 'mg', 'ml', 'cl', 'dl', 'l', 'tsp', 'tbsp', 'cup', 'pcs'];
export const ALLERGENS = ['gluten', 'crustaceans', 'eggs', 'fish', 'peanuts', 'soy', 'milk', 'nuts', 'celery', 'mustard', 'sesame', 'sulphites', 'lupin', 'molluscs'];
export const FLAGS = ['meat', 'poultry', 'pork', 'fish', 'shellfish', 'dairy', 'egg', 'honey', 'highCarb', 'gluten'];
export const PROTEIN_GROUPS = ['chicken', 'beef', 'pork', 'fish', 'legumes', 'egg', 'tofu', 'dairy'];

const MASS = { mg: 0.001, g: 1, kg: 1000 };
const VOLUME = { ml: 1, cl: 10, dl: 100, l: 1000, tsp: 5, tbsp: 15, cup: 240 };
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isId(value) {
  return typeof value === 'string' && ID.test(value);
}

export function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function grams(ingredient, qty, unit) {
  if (unit in MASS) return qty * MASS[unit];
  if (unit in VOLUME) return qty * VOLUME[unit] * (ingredient.gramsPerMl ?? 1);
  if (unit === 'pcs') {
    if (ingredient.gramsPerPiece === undefined) {
      throw new Error(`${ingredient.id} is counted in pieces but has no grams per piece`);
    }
    return qty * ingredient.gramsPerPiece;
  }
  throw new Error(`${ingredient.id}: unknown unit ${unit}`);
}

/** Per serving, from the non-optional ingredients. */
export function nutritionOf(recipe, ingredientsById) {
  const total = { kcal: 0, proteinG: 0, carbsG: 0, fatG: 0 };
  for (const item of recipe.ingredients) {
    const ingredient = ingredientsById.get(item.id);
    if (ingredient === undefined) throw new Error(`unknown ingredient ${item.id}`);
    if (item.optional) continue;
    const factor = grams(ingredient, item.qty, item.unit) / 100;
    for (const key of Object.keys(total)) total[key] += ingredient.nutrition[key] * factor;
  }
  const servings = Math.max(1, recipe.servings);
  return Object.fromEntries(Object.entries(total).map(([key, value]) => [key, Math.round(value / servings)]));
}

export function derivedTags(recipe, nutrition) {
  const tags = new Set(recipe.tags.filter((tag) => AUTHORED_TAGS.includes(tag)));
  if (nutrition.proteinG >= 30) tags.add('highProtein');
  if (nutrition.kcal <= 500) tags.add('lowCalorie');
  if (recipe.totalMin <= 30) tags.add('quick');
  return [...tags];
}

function tokens(text) {
  return [...text.matchAll(/\{\{(qty|time|temp):([^}]*)\}\}/g)].map((match) => `${match[1]}:${match[2]}`).sort();
}

/** Problems a person can fix in the editor; the full check runs in the app repository. */
export function recipeProblems(recipe, ingredientsById) {
  const problems = [];
  if (!isId(recipe.id)) problems.push('The id must use lowercase letters, digits and single dashes.');
  for (const lang of LANGS) {
    if (!recipe.title?.[lang]?.trim()) problems.push(`Title is missing in ${LANG_NAMES[lang]}.`);
    if (!recipe.summary?.[lang]?.trim()) problems.push(`Summary is missing in ${LANG_NAMES[lang]}.`);
  }
  if (recipe.slots.length === 0) problems.push('Pick at least one meal.');
  if (!(recipe.servings >= 1)) problems.push('Servings must be at least 1.');
  if (!(recipe.activeMin >= 1) || !(recipe.totalMin >= 1)) problems.push('Times must be at least 1 minute.');
  if (recipe.activeMin > recipe.totalMin) problems.push('Hands-on time cannot be longer than total time.');
  if (!isId(recipe.cuisine ?? '')) problems.push('Cuisine must be a lowercase word, like italian.');
  if (recipe.ingredients.length === 0) problems.push('Add at least one ingredient.');
  const used = new Set();
  for (const item of recipe.ingredients) {
    const ingredient = ingredientsById.get(item.id);
    if (ingredient === undefined) problems.push(`Unknown ingredient "${item.id}".`);
    if (used.has(item.id)) problems.push(`${item.id} is listed twice.`);
    used.add(item.id);
    if (!(item.qty > 0)) problems.push(`${item.id} needs a quantity above 0.`);
    if (ingredient !== undefined) {
      try {
        grams(ingredient, item.qty, item.unit);
      } catch (error) {
        problems.push(error.message);
      }
    }
  }
  if (recipe.steps.length === 0) problems.push('Add at least one step.');
  recipe.steps.forEach((step, index) => {
    const english = tokens(step.text.en ?? '');
    for (const lang of LANGS) {
      const text = step.text[lang] ?? '';
      if (!text.trim()) problems.push(`Step ${index + 1} is missing in ${LANG_NAMES[lang]}.`);
      for (const token of tokens(text)) {
        if (token.startsWith('qty:') && !used.has(token.slice(4))) {
          problems.push(`Step ${index + 1} (${LANG_NAMES[lang]}) uses {{${token}}}, which is not an ingredient of this recipe.`);
        }
      }
      if (lang !== 'en' && text.trim() && tokens(text).join() !== english.join()) {
        problems.push(`Step ${index + 1} (${LANG_NAMES[lang]}) must use the same {{…}} marks as English.`);
      }
    }
  });
  if (recipe.equipment.some((item) => item === 'oven' || item === 'airfryer') && !recipe.steps.some((step) => step.tempC)) {
    problems.push('Recipes with an oven or air fryer need a temperature on one step.');
  }
  return problems;
}

export function ingredientProblems(ingredient) {
  const problems = [];
  if (!isId(ingredient.id)) problems.push('The id must use lowercase letters, digits and single dashes.');
  for (const lang of LANGS) {
    if (!ingredient.names?.[lang]?.trim()) problems.push(`Name is missing in ${LANG_NAMES[lang]}.`);
  }
  if (!(ingredient.pack?.price > 0)) problems.push('The pack price must be above 0.');
  if (!(ingredient.pack?.qty > 0)) problems.push('The pack size must be above 0.');
  try {
    grams(ingredient, ingredient.pack.qty, ingredient.pack.unit);
  } catch (error) {
    problems.push(error.message);
  }
  const pairs = [['milk', 'dairy'], ['eggs', 'egg'], ['fish', 'fish'], ['gluten', 'gluten']];
  for (const [allergen, flag] of pairs) {
    if (ingredient.allergens.includes(allergen) !== ingredient.flags.includes(flag)) {
      problems.push(`Allergen "${allergen}" and flag "${flag}" go together: set both or neither.`);
    }
  }
  const seafood = ingredient.allergens.includes('crustaceans') || ingredient.allergens.includes('molluscs');
  if (seafood !== ingredient.flags.includes('shellfish')) {
    problems.push('Crustaceans or molluscs go together with the flag "shellfish".');
  }
  return problems;
}

export const DIET_LABELS = {
  vegetarian: 'Vegetarian', vegan: 'Vegan', pescatarian: 'Pescatarian', glutenFree: 'Gluten-free',
  lactoseFree: 'Lactose-free', keto: 'Keto', lowCarb: 'Low carb', highProtein: 'High protein', lowCalorie: 'Low calorie',
};

/** The app's rules (src/domain/constraints/profile.ts), for the editor's preview. */
export function dietsOf(recipe, ingredientsById, nutrition) {
  const flags = new Set();
  for (const item of recipe.ingredients) {
    const ingredient = ingredientsById.get(item.id);
    if (!ingredient) continue;
    for (const flag of ingredient.flags) flags.add(flag);
    const allergens = new Set(ingredient.allergens);
    if (allergens.has('milk')) flags.add('dairy');
    if (allergens.has('eggs')) flags.add('egg');
    if (allergens.has('fish')) flags.add('fish');
    if (allergens.has('gluten')) flags.add('gluten');
    if (allergens.has('crustaceans') || allergens.has('molluscs')) flags.add('shellfish');
  }
  const none = (list) => list.every((flag) => !flags.has(flag));
  const rules = {
    vegetarian: none(['meat', 'poultry', 'pork', 'fish', 'shellfish']),
    vegan: none(['meat', 'poultry', 'pork', 'fish', 'shellfish', 'dairy', 'egg', 'honey']),
    pescatarian: none(['meat', 'poultry', 'pork']),
    glutenFree: none(['gluten']),
    lactoseFree: none(['dairy']),
    keto: !flags.has('highCarb') && nutrition.carbsG <= 10,
    lowCarb: nutrition.carbsG <= 30,
    highProtein: nutrition.proteinG >= 30,
    lowCalorie: nutrition.kcal <= 500,
  };
  return Object.keys(rules).filter((diet) => rules[diet]);
}

function hash(text) {
  let value = 2166136261;
  for (const char of text) {
    value = Math.imul(value ^ char.codePointAt(0), 16777619) >>> 0;
  }
  return value / 4294967295;
}

/** The pack price at a store when nobody has entered the real one: Lidl price × store level, ±4 %. */
export function estimatedPrice(ingredient, store) {
  if (store.factor === 1) return ingredient.pack.price;
  const jitter = 1 + (hash(`${store.id}:${ingredient.id}`) - 0.5) * 0.08;
  const raw = ingredient.pack.price * store.factor * jitter;
  return Number(Math.max(0.19, Math.round(raw * 10) / 10 - 0.01).toFixed(2));
}

export function storePrice(ingredient, store) {
  return ingredient.storePrices?.[store.id] ?? estimatedPrice(ingredient, store);
}

export function addDays(date, days) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);
}

export function isMonday(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date ?? '') && new Date(`${date}T00:00:00Z`).getUTCDay() === 1;
}

export function mondayOf(date) {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  return addDays(date, -((day + 6) % 7));
}

/** A deal belongs to the week its first day falls in. */
export function dealsOfWeek(deals, monday) {
  return deals.filter((deal) => mondayOf(deal.from) === monday);
}

export function dealProblems(deal, ingredientsById, storesById) {
  const problems = [];
  const ingredient = ingredientsById.get(deal.ingredient);
  const store = storesById.get(deal.store);
  if (store === undefined) problems.push('Pick a store.');
  if (ingredient === undefined) problems.push('Pick an ingredient.');
  if (!(deal.price > 0)) problems.push('The offer price must be above 0.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(deal.from ?? '') || !/^\d{4}-\d{2}-\d{2}$/.test(deal.to ?? '')) problems.push('Enter both dates.');
  else if (deal.from > deal.to) problems.push('The offer cannot end before it starts.');
  if (store && ingredient && deal.price >= storePrice(ingredient, store)) {
    problems.push(`The offer price must be below the regular price (€${storePrice(ingredient, store).toFixed(2)}).`);
  }
  return problems;
}
