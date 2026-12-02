// Prices are estimates: each store's level relative to Lidl, applied to the pack prices in
// ingredients.mjs with a small per-product variation.
export const PRICES_UPDATED_AT = '2026-12-01';

export const STORES = [
  { id: 'de-lidl', name: 'Lidl', factor: 1.0, aisleOrder: 'produce|bakery|dairy-eggs|meat-fish|pantry|frozen' },
  { id: 'de-aldi-sued', name: 'Aldi Süd', factor: 0.99, aisleOrder: 'produce|bakery|pantry|dairy-eggs|meat-fish|frozen' },
  { id: 'de-rewe', name: 'Rewe', factor: 1.18, aisleOrder: 'produce|meat-fish|dairy-eggs|bakery|pantry|frozen' },
  { id: 'de-edeka', name: 'Edeka', factor: 1.2, aisleOrder: 'produce|meat-fish|dairy-eggs|bakery|pantry|frozen' },
  { id: 'de-kaufland', name: 'Kaufland', factor: 1.03, aisleOrder: 'produce|bakery|meat-fish|dairy-eggs|frozen|pantry' },
  { id: 'de-penny', name: 'Penny', factor: 1.02, aisleOrder: 'produce|bakery|pantry|dairy-eggs|meat-fish|frozen' },
  { id: 'de-netto', name: 'Netto', factor: 1.01, aisleOrder: 'produce|bakery|pantry|dairy-eggs|meat-fish|frozen' },
  { id: 'de-aldi-nord', name: 'Aldi Nord', factor: 0.99, aisleOrder: 'produce|bakery|pantry|dairy-eggs|meat-fish|frozen' },
];

// Products that typically go on offer; each store gets six of them per week.
export const DEAL_CANDIDATES = [
  'chicken-breast', 'chicken-thighs', 'turkey-steaks', 'minced-beef', 'mixed-mince', 'pork-schnitzel',
  'salmon-fillet', 'frozen-pollock', 'prawns', 'bratwurst', 'eggs', 'skyr', 'quark', 'mozzarella',
  'grated-cheese', 'feta', 'halloumi', 'tofu', 'broccoli', 'red-pepper', 'tomatoes', 'cherry-tomatoes',
  'courgette', 'carrots', 'potatoes', 'sweet-potato', 'apples', 'bananas', 'strawberries', 'avocado',
  'mushrooms', 'baby-spinach', 'cucumber', 'olive-oil', 'spaghetti', 'penne', 'rice', 'coconut-milk',
  'frozen-berries', 'butter',
];
