import {
  AISLES,
  ALLERGENS,
  AUTHORED_TAGS,
  BASE_UNITS,
  EQUIPMENT,
  FLAGS,
  LANGS,
  LANG_NAMES,
  PROTEIN_GROUPS,
  SLOTS,
  UNITS,
  DIET_LABELS,
  addDays,
  dealProblems,
  dealsOfWeek,
  estimatedPrice,
  mondayOf,
  storePrice,
  derivedTags,
  dietsOf,
  grams,
  ingredientProblems,
  nutritionOf,
  recipeProblems,
  slugify,
} from '/lib.mjs';

const TAG_LABELS = { kidFriendly: 'Kid friendly', batchable: 'Good for batch cooking', freezable: 'Freezes well', highProtein: 'High protein', lowCalorie: 'Low calorie', quick: 'Quick' };
const SLOT_LABELS = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', lunchbox: 'Lunchbox', snack: 'Snack' };

let data;
let tab = 'recipes';
let selectedRecipe;
let draft;
let previousId;
let selectedIngredient;
let ingredientDraft;
let lastTextArea;
let recipeQuery = '';
let recipeSlot = '';
let ingredientQuery = '';
let output = '';
let offerWeek;
let photoChanged = false;
let photoEverywhere = true;
let offerDraft;

const main = document.getElementById('main');
let country;
let countries = [];

/** The currency sign of the country being edited, e.g. €. */
function sym() {
  const currency = data?.settings?.currency ?? 'EUR';
  return new Intl.NumberFormat('en', { style: 'currency', currency }).formatToParts(0).find((part) => part.type === 'currency')?.value ?? currency;
}

/** The store whose prices are the base for the estimates: level 1.00. */
function base() {
  return data.stores.stores.find((store) => store.factor === 1)?.name ?? data.stores.stores[0]?.name ?? 'base store';
}

function h(tag, props = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('on')) element.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'class') element.className = value;
    else if (key === 'value') element.value = value ?? '';
    else if (key === 'checked') element.checked = Boolean(value);
    else if (value !== undefined && value !== false && value !== null) element.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child !== null && child !== undefined && child !== false) element.append(child instanceof Node ? child : String(child));
  }
  return element;
}

function toast(text) {
  const element = document.getElementById('toast');
  element.textContent = text;
  element.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (element.hidden = true), 2500);
}

async function call(method, url, body) {
  const response = await fetch(`${url}${url.includes('?') ? '&' : '?'}country=${encodeURIComponent(country ?? '')}`, {
    method,
    headers: { 'content-type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const value = await response.json();
  if (!response.ok) throw Object.assign(new Error((value.problems ?? ['Failed']).join('\n')), { problems: value.problems });
  return value;
}

async function reload() {
  data = await call('GET', '/api/data');
  const { changedFiles, operatorReady } = data.status;
  document.getElementById('status').textContent =
    `${data.recipes.length} recipes · ${data.ingredients.length} ingredients · ` +
    (changedFiles > 0 ? `${changedFiles} unpublished changes` : 'everything published') +
    (operatorReady ? '' : ' · website waits for the postal address');
}

const byId = () => new Map(data.ingredients.map((item) => [item.id, item]));
const clone = (value) => JSON.parse(JSON.stringify(value));
const field = (label, control, hint) => h('label', { class: 'field' }, h('span', {}, label), control, hint ? h('div', { class: 'hint' }, hint) : null);
const number = (value, onInput, step = 'any') => h('input', { type: 'number', step, min: '0', value, onInput: (event) => onInput(event.target.value === '' ? undefined : Number(event.target.value)) });

function checks(options, selected, onChange, labels = {}) {
  return h('div', { class: 'checks' }, options.map((option) =>
    h('label', {}, h('input', {
      type: 'checkbox', checked: selected.includes(option),
      onChange: (event) => onChange(event.target.checked ? [...selected, option] : selected.filter((item) => item !== option)),
    }), labels[option] ?? option)));
}

function select(options, value, onChange, labels = {}) {
  return h('select', { onChange: (event) => onChange(event.target.value) },
    options.map((option) => h('option', { value: option, selected: option === value }, labels[option] ?? option)));
}

function render() {
  for (const button of document.querySelectorAll('#tabs button')) button.classList.toggle('active', button.dataset.tab === tab);
  main.replaceChildren(({ recipes: recipesView, ingredients: ingredientsView, offers: offersView, stores: storesView, publish: publishView })[tab]());
}

// Recipes

function emptyRecipe() {
  const text = () => ({ en: '', de: '', es: '', fr: '' });
  return { id: '', title: text(), summary: text(), slots: ['dinner'], servings: 4, activeMin: 15, totalMin: 30, equipment: ['stovetop'], cuisine: 'german', tags: [], ingredients: [], steps: [{ text: text() }], version: 1 };
}

function photoSource(url) {
  const name = url?.split('/').at(-1);
  return name && /^[a-z0-9-]+\.jpg$/.test(name) ? `/photos/${name}` : url;
}

async function uploadPhoto(file) {
  if (!draft.id) return toast('Give the recipe a title first');
  toast('Preparing the photo…');
  try {
    const response = await fetch(`/api/photo/${encodeURIComponent(draft.id)}?country=${encodeURIComponent(country)}`, { method: 'POST', body: file });
    const value = await response.json();
    if (!response.ok) throw new Error((value.problems ?? ['Upload failed']).join(' '));
    draft.photo = { url: value.url, ...(draft.photo?.credit ? { credit: draft.photo.credit } : {}) };
    photoChanged = true;
    render();
    toast(`Photo added (${value.kilobytes} KB). Save the recipe to keep it.`);
  } catch (error) {
    toast(error.message);
  }
}

function photoPanel(update) {
  const input = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onChange: (event) => event.target.files[0] && uploadPhoto(event.target.files[0]) });
  const drop = h('div', {
    class: 'photo-drop',
    onClick: () => input.click(),
    onDragover: (event) => { event.preventDefault(); drop.classList.add('over'); },
    onDragleave: () => drop.classList.remove('over'),
    onDrop: (event) => { event.preventDefault(); drop.classList.remove('over'); const file = event.dataTransfer.files[0]; if (file) uploadPhoto(file); },
  },
  draft.photo?.url ? h('img', { src: photoSource(draft.photo.url), alt: '' }) : h('div', { class: 'hint' }, 'Drop a photo here or click to choose one. JPEG, PNG or iPhone HEIC; it is resized to 1200 px.'));
  return h('div', { class: 'grid cols-2', style: 'margin-top:10px;align-items:start' },
    h('div', {}, h('span', { class: 'hint' }, 'Photo'), drop, input),
    h('div', { class: 'grid' },
      field('Photo credit (optional)', h('input', { value: draft.photo?.credit, disabled: !draft.photo?.url, placeholder: 'e.g. Photo: Hamza Esadik', onInput: (event) => update(() => {
        if (!draft.photo) return;
        const credit = event.target.value.trim();
        draft.photo = credit ? { ...draft.photo, credit } : { url: draft.photo.url };
        photoChanged = true;
      }) })),
      h('label', { class: 'checks' }, h('input', { type: 'checkbox', checked: photoEverywhere, onChange: (event) => (photoEverywhere = event.target.checked) }), 'Use this photo for this recipe in every country'),
      draft.photo?.url ? h('div', { class: 'actions', style: 'margin-top:0' },
        h('button', { class: 'btn', onClick: () => input.click() }, 'Replace photo'),
        h('button', { class: 'btn danger', onClick: () => { delete draft.photo; photoChanged = true; render(); } }, 'Remove photo')) : null,
      h('p', { class: 'hint' }, 'The photo goes online when you publish. Until then the app shows the drawn placeholder.')));
}

function openRecipe(recipe) {
  photoChanged = false;
  history.replaceState(null, '', recipe ? `#recipe=${recipe.id}` : '#recipes');
  selectedRecipe = recipe?.id;
  previousId = recipe?.id;
  draft = recipe ? clone(recipe) : emptyRecipe();
  render();
}

function recipesView() {
  const query = recipeQuery.toLowerCase();
  const items = data.recipes
    .filter((recipe) => (recipeSlot === '' || recipe.slots.includes(recipeSlot)) &&
      (query === '' || LANGS.some((lang) => recipe.title[lang].toLowerCase().includes(query)) || recipe.id.includes(query)))
    .sort((a, b) => a.title.en.localeCompare(b.title.en));
  const list = h('div', { class: 'panel list' },
    h('div', { class: 'grid' },
      h('button', { class: 'btn primary', onClick: () => openRecipe(undefined) }, '+ New recipe'),
      h('input', { placeholder: 'Search recipes…', value: recipeQuery, onInput: (event) => { recipeQuery = event.target.value; refreshList(); } }),
      select(['', ...SLOTS], recipeSlot, (value) => { recipeSlot = value; refreshList(); }, { '': 'All meals', ...SLOT_LABELS })),
    h('div', { class: 'hint', style: 'margin-top:8px' }, `${items.length} shown`),
    h('div', { class: 'items' }, items.map((recipe) =>
      h('div', { class: `item${recipe.id === selectedRecipe ? ' selected' : ''}`, onClick: () => openRecipe(recipe) },
        recipe.title.en, h('small', {}, recipe.slots.map((slot) => SLOT_LABELS[slot]).join(' · '))))));
  return h('div', { class: 'split' }, list, draft ? recipeEditor() : h('div', { class: 'panel' }, h('h2', {}, 'Pick a recipe or add a new one'), h('p', { class: 'hint' }, 'Changes are saved on this Mac. Use “Check & publish” to put them online.')));
}

function refreshList() {
  const scroll = main.querySelector('.items')?.scrollTop ?? 0;
  render();
  const input = main.querySelector('.list input');
  input?.focus();
  input?.setSelectionRange(input.value.length, input.value.length);
  const items = main.querySelector('.items');
  if (items) items.scrollTop = scroll;
}

function languageGrid(values, onInput, multiline) {
  return h('div', { class: 'grid cols-4' }, LANGS.map((lang) =>
    field(LANG_NAMES[lang], h(multiline ? 'textarea' : 'input', { rows: 3, value: values[lang], onInput: (event) => onInput(lang, event.target.value) }))));
}

function recipeEditor() {
  const ingredients = byId();
  const side = h('div', { class: 'panel side' });
  const refreshSide = () => side.replaceChildren(...recipeSide(ingredients));
  const update = (change) => { change(); refreshSide(); };

  const ingredientOptions = h('datalist', { id: 'ingredient-options' },
    data.ingredients.map((item) => h('option', { value: `${item.names.en} — ${item.id}` })));

  const ingredientRows = draft.ingredients.map((item, index) => {
    const ingredient = ingredients.get(item.id);
    return h('div', { class: 'row ing-row' },
      h('input', {
        list: 'ingredient-options', value: ingredient ? `${ingredient.names.en} — ${item.id}` : item.id,
        onChange: (event) => {
          const id = event.target.value.split(' — ').at(-1).trim();
          const match = ingredients.get(id) ?? data.ingredients.find((candidate) => candidate.names.en.toLowerCase() === event.target.value.trim().toLowerCase());
          const fresh = item.id === '';
          item.id = match?.id ?? id;
          if (match && fresh) item.unit = match.unit;
          render();
        },
      }),
      number(item.qty, (value) => update(() => (item.qty = value))),
      select(UNITS, item.unit, (value) => update(() => (item.unit = value))),
      h('label', { class: 'checks' }, h('input', { type: 'checkbox', checked: item.optional, onChange: (event) => update(() => (event.target.checked ? (item.optional = true) : delete item.optional)) }), 'optional'),
      h('button', { class: 'icon', title: 'Remove', onClick: () => { draft.ingredients.splice(index, 1); render(); } }, '✕'));
  });

  const chips = h('div', { class: 'chips' }, draft.ingredients.filter((item) => ingredients.has(item.id)).map((item) =>
    h('button', {
      class: 'chip', title: 'Insert the amount into the step you are editing',
      onMousedown: (event) => event.preventDefault(),
      onClick: () => insertToken(`{{qty:${item.id}}}`),
    }, ingredients.get(item.id).names.en)),
    h('button', { class: 'chip', onMousedown: (event) => event.preventDefault(), onClick: () => insertToken('{{time:10}}') }, '⏱ time'),
    h('button', { class: 'chip', onMousedown: (event) => event.preventDefault(), onClick: () => insertToken('{{temp:200}}') }, '🌡 temperature'));

  const steps = draft.steps.map((step, index) =>
    h('div', { class: 'step' },
      h('header', {},
        h('strong', {}, `Step ${index + 1}`),
        h('span', { class: 'hint' }, 'Timer (min)'), number(step.timerMin, (value) => update(() => (value ? (step.timerMin = value) : delete step.timerMin)), '1'),
        h('span', { class: 'hint' }, 'Oven °C'), number(step.tempC, (value) => update(() => (value ? (step.tempC = value) : delete step.tempC)), '1'),
        h('span', { style: 'margin-left:auto' }),
        h('button', { class: 'icon', title: 'Move up', disabled: index === 0, onClick: () => { draft.steps.splice(index - 1, 0, draft.steps.splice(index, 1)[0]); render(); } }, '↑'),
        h('button', { class: 'icon', title: 'Move down', disabled: index === draft.steps.length - 1, onClick: () => { draft.steps.splice(index + 1, 0, draft.steps.splice(index, 1)[0]); render(); } }, '↓'),
        h('button', { class: 'icon', title: 'Remove', onClick: () => { draft.steps.splice(index, 1); render(); } }, '✕')),
      h('div', { class: 'grid cols-2' }, LANGS.map((lang) =>
        field(LANG_NAMES[lang], h('textarea', {
          rows: 4,
          value: step.text[lang],
          onFocus: (event) => (lastTextArea = { element: event.target, step, lang }),
          onInput: (event) => update(() => (step.text[lang] = event.target.value)),
        }))))));

  const form = h('div', { class: 'panel' },
    h('h2', {}, previousId ? draft.title.en || previousId : 'New recipe'),
    h('h3', {}, 'Title'), languageGrid(draft.title, (lang, value) => update(() => {
      draft.title[lang] = value;
      if (lang === 'en' && previousId === undefined) {
        draft.id = slugify(value);
        main.querySelector('#recipe-id').value = draft.id;
      }
    })),
    h('h3', {}, 'Summary (one line on the recipe card)'), languageGrid(draft.summary, (lang, value) => update(() => (draft.summary[lang] = value)), true),
    h('h3', {}, 'Details'),
    h('div', { class: 'grid cols-6' },
      field('Id', h('input', { id: 'recipe-id', value: draft.id, onInput: (event) => update(() => (draft.id = event.target.value.trim())) })),
      field('Servings', number(draft.servings, (value) => update(() => (draft.servings = value)), '1')),
      field('Hands-on min', number(draft.activeMin, (value) => update(() => (draft.activeMin = value)), '1')),
      field('Total min', number(draft.totalMin, (value) => update(() => (draft.totalMin = value)), '1')),
      field('Cuisine', h('input', { list: 'cuisines', value: draft.cuisine, onInput: (event) => update(() => (draft.cuisine = event.target.value.trim().toLowerCase())) })),
      field('Leftovers keep (days)', number(draft.leftoverDays, (value) => update(() => (value ? (draft.leftoverDays = value) : delete draft.leftoverDays)), '1'))),
    h('datalist', { id: 'cuisines' }, [...new Set(data.recipes.map((recipe) => recipe.cuisine))].sort().map((cuisine) => h('option', { value: cuisine }))),
    h('div', { class: 'grid cols-2', style: 'margin-top:10px' },
      field('Meals', checks(SLOTS, draft.slots, (value) => update(() => (draft.slots = value)), SLOT_LABELS)),
      field('Equipment', checks(EQUIPMENT, draft.equipment, (value) => update(() => (draft.equipment = value))))),
    field('Labels', checks(AUTHORED_TAGS, draft.tags.filter((tag) => AUTHORED_TAGS.includes(tag)), (value) => update(() => (draft.tags = value)), TAG_LABELS), 'High protein, low calorie and quick are added automatically.'),
    photoPanel(update),
    h('h3', {}, 'Ingredients (for all servings)'),
    ingredientOptions, ingredientRows,
    h('button', { class: 'btn', onClick: () => { draft.ingredients.push({ id: '', qty: 100, unit: 'g' }); render(); } }, '+ Ingredient'),
    h('p', { class: 'hint' }, 'Missing an ingredient? Add it under “Ingredients & prices” first.'),
    h('h3', {}, 'Steps'),
    h('p', { class: 'hint' }, 'Click a step, then a chip to insert the amount, a timer or an oven temperature. Use the same marks in every language.'),
    chips, h('div', { style: 'margin-top:10px' }, steps),
    h('button', { class: 'btn', onClick: () => { draft.steps.push({ text: { en: '', de: '', es: '', fr: '' } }); render(); } }, '+ Step'),
    h('div', { class: 'actions' },
      h('button', { class: 'btn primary', onClick: saveRecipe }, 'Save recipe'),
      previousId ? h('button', { class: 'btn', onClick: () => { previousId = undefined; selectedRecipe = undefined; draft = { ...clone(draft), id: `${draft.id}-copy`, version: 1 }; render(); } }, 'Duplicate') : null,
      previousId ? h('button', { class: 'btn danger', onClick: removeRecipe }, 'Delete') : null,
      h('button', { class: 'btn', onClick: () => openRecipe(data.recipes.find((recipe) => recipe.id === previousId)) }, 'Discard changes')));

  refreshSide();
  return h('div', { class: 'editor' }, form, side);
}

function insertToken(token) {
  if (lastTextArea === undefined || !document.contains(lastTextArea.element)) {
    toast('Click inside a step first');
    return;
  }
  const { element, step, lang } = lastTextArea;
  const start = element.selectionStart;
  element.value = `${element.value.slice(0, start)}${token}${element.value.slice(element.selectionEnd)}`;
  element.focus();
  element.setSelectionRange(start + token.length, start + token.length);
  step.text[lang] = element.value;
  element.dispatchEvent(new Event('input'));
}

function recipeSide(ingredients) {
  let nutrition;
  try {
    nutrition = nutritionOf(draft, ingredients);
  } catch {
    nutrition = undefined;
  }
  const problems = recipeProblems(draft, ingredients);
  const allergens = [...new Set(draft.ingredients.flatMap((item) => ingredients.get(item.id)?.allergens ?? []))];
  const cost = draft.ingredients.reduce((sum, item) => {
    const ingredient = ingredients.get(item.id);
    if (!ingredient || item.optional) return sum;
    try {
      return sum + (grams(ingredient, item.qty, item.unit) / grams(ingredient, ingredient.pack.qty, ingredient.pack.unit)) * ingredient.pack.price;
    } catch {
      return sum;
    }
  }, 0);
  return [
    h('h3', { style: 'margin-top:0' }, 'Per serving'),
    nutrition
      ? h('div', { class: 'facts' }, h('div', {}, h('b', {}, nutrition.kcal), 'kcal'), h('div', {}, h('b', {}, nutrition.proteinG), 'protein g'), h('div', {}, h('b', {}, nutrition.carbsG), 'carbs g'), h('div', {}, h('b', {}, nutrition.fatG), 'fat g'))
      : h('p', { class: 'hint' }, 'Complete the ingredients to see nutrition.'),
    nutrition ? h('p', {}, h('span', { class: 'hint' }, 'Labels: '), derivedTags(draft, nutrition).map((tag) => TAG_LABELS[tag] ?? tag).join(', ') || '—') : null,
    nutrition ? h('p', {}, h('span', { class: 'hint' }, 'Fits: '), dietsOf(draft, ingredients, nutrition).map((diet) => DIET_LABELS[diet]).join(', ') || 'no diet') : null,
    h('p', {}, h('span', { class: 'hint' }, 'Allergens: '), allergens.join(', ') || 'none'),
    h('p', {}, h('span', { class: 'hint' }, `Ingredients cost at ${base()}, about: `), `${sym()}${(cost / Math.max(1, draft.servings || 1)).toFixed(2)} per serving`),
    problems.length === 0 ? h('p', { class: 'ok' }, '✓ Ready to save') : h('ul', { class: 'problems' }, problems.map((problem) => h('li', {}, problem))),
  ];
}

async function saveRecipe() {
  try {
    const { recipe } = await call('PUT', `/api/recipes/${encodeURIComponent(draft.id || 'new')}`, { recipe: draft, previousId });
    let also = '';
    if (photoChanged && photoEverywhere) {
      const { updated } = await call('POST', `/api/photo-everywhere/${encodeURIComponent(recipe.id)}`, { photo: recipe.photo });
      if (updated.length > 0) also = ` · photo also set in ${updated.join(', ')}`;
    }
    await reload();
    openRecipe(recipe);
    toast(`Saved${also}`);
  } catch (error) {
    toast(`Not saved: ${error.message.split('\n')[0]}`);
  }
}

async function removeRecipe() {
  if (!confirm(`Delete “${draft.title.en}”? This cannot be undone here.`)) return;
  await call('DELETE', `/api/recipes/${encodeURIComponent(previousId)}`);
  await reload();
  selectedRecipe = undefined;
  draft = undefined;
  render();
  toast('Deleted');
}

// Ingredients

function emptyIngredient() {
  return { id: '', names: { en: '', de: '', es: '', fr: '' }, aisle: 'produce', unit: 'g', nutrition: { kcal: 0, proteinG: 0, carbsG: 0, fatG: 0 }, pack: { qty: 500, unit: 'g', price: 1 }, allergens: [], flags: [] };
}

function ingredientsView() {
  const query = ingredientQuery.toLowerCase();
  const items = data.ingredients
    .filter((item) => query === '' || LANGS.some((lang) => item.names[lang].toLowerCase().includes(query)) || item.id.includes(query))
    .sort((a, b) => a.names.en.localeCompare(b.names.en));
  const table = h('div', { class: 'panel' },
    h('div', { class: 'grid cols-2' },
      h('input', { placeholder: 'Search ingredients…', value: ingredientQuery, onInput: (event) => { ingredientQuery = event.target.value; render(); const input = main.querySelector('input'); input.focus(); input.setSelectionRange(input.value.length, input.value.length); } }),
      h('button', { class: 'btn primary', onClick: () => { selectedIngredient = undefined; ingredientDraft = emptyIngredient(); render(); } }, '+ New ingredient')),
    h('p', { class: 'hint' }, `The price column is the ${base()} pack price. Other stores use their own real price when you have entered one, and an estimate from their price level otherwise. Change a price and press Enter.`),
    h('table', {},
      h('tr', {}, h('th', {}, 'Ingredient'), h('th', {}, 'Aisle'), h('th', {}, 'Pack'), h('th', { class: 'num' }, `${base()} ${sym()}`), h('th', { class: 'num' }, 'Real prices'), h('th', { class: 'num' }, 'Recipes')),
      items.map((item) => h('tr', { class: 'clickable', onClick: (event) => { if (event.target.tagName !== 'INPUT') { selectedIngredient = item.id; ingredientDraft = clone(item); render(); } } },
        h('td', {}, item.names.en, h('div', { class: 'hint' }, item.names.de)),
        h('td', {}, item.aisle),
        h('td', {}, `${item.pack.qty} ${item.pack.unit}`),
        h('td', { class: 'num', style: 'width:110px' }, h('input', {
          type: 'number', step: '0.01', min: '0.01', value: item.pack.price,
          onChange: async (event) => {
            try {
              await call('PUT', `/api/ingredients/${item.id}`, { ingredient: { ...item, pack: { ...item.pack, price: Number(event.target.value) } }, previousId: item.id });
              await reload();
              toast(`${item.names.en}: ${sym()}${Number(event.target.value).toFixed(2)}`);
            } catch (error) {
              toast(error.message);
            }
          },
        })),
        h('td', { class: 'num' }, `${Object.keys(item.storePrices ?? {}).length} of ${data.stores.stores.length}`),
        h('td', { class: 'num' }, (data.usage[item.id] ?? []).length)))));
  return h('div', { class: 'split', style: 'grid-template-columns: 1fr 460px' }, table, ingredientDraft ? ingredientEditor() : h('div', { class: 'panel' }, h('p', { class: 'hint' }, 'Click an ingredient to edit its names, nutrition and allergens.')));
}

function ingredientEditor() {
  const item = ingredientDraft;
  const problemsBox = h('div');
  const refresh = () => {
    const problems = ingredientProblems(item);
    problemsBox.replaceChildren(problems.length === 0 ? h('p', { class: 'ok' }, '✓ Ready to save') : h('ul', { class: 'problems' }, problems.map((problem) => h('li', {}, problem))));
  };
  const set = (change) => { change(); refresh(); };
  const used = selectedIngredient ? (data.usage[selectedIngredient] ?? []) : [];
  const storeTable = h('table', {}, h('tr', {}, h('th', {}, 'Store'), h('th', { class: 'num' }, `Estimate ${sym()}`), h('th', { class: 'num' }, `Real price ${sym()}`), h('th', {})),
    data.stores.stores.map((store) => {
      const input = h('input', {
        type: 'number', step: '0.01', min: '0.01', placeholder: estimatedPrice(item, store).toFixed(2), value: item.storePrices?.[store.id],
        onInput: (event) => set(() => {
          const value = event.target.value === '' ? undefined : Number(event.target.value);
          const prices = { ...(item.storePrices ?? {}) };
          if (value === undefined) delete prices[store.id];
          else prices[store.id] = value;
          if (Object.keys(prices).length === 0) delete item.storePrices;
          else item.storePrices = prices;
        }),
      });
      return h('tr', {}, h('td', {}, store.name), h('td', { class: 'num hint' }, estimatedPrice(item, store).toFixed(2)), h('td', { class: 'num', style: 'width:120px' }, input),
        h('td', {}, h('button', { class: 'icon', title: 'Use the estimate', onClick: () => { input.value = ''; input.dispatchEvent(new Event('input')); } }, '✕')));
    }));
  const panel = h('div', { class: 'panel side' },
    h('h2', {}, selectedIngredient ? item.names.en : 'New ingredient'),
    h('div', { class: 'grid cols-2' }, LANGS.map((lang) => field(LANG_NAMES[lang], h('input', {
      value: item.names[lang],
      onInput: (event) => set(() => {
        item.names[lang] = event.target.value;
        if (lang === 'en' && !selectedIngredient) {
          item.id = slugify(event.target.value);
          panel.querySelector('#ingredient-id').value = item.id;
        }
      }),
    })))),
    h('div', { class: 'grid cols-2', style: 'margin-top:10px' },
      field('Id', h('input', { id: 'ingredient-id', value: item.id, disabled: used.length > 0, onInput: (event) => set(() => (item.id = event.target.value.trim())) }), used.length > 0 ? `Used by ${used.length} recipes, so the id stays.` : undefined),
      field('Aisle', select(AISLES, item.aisle, (value) => set(() => (item.aisle = value)))),
      field('Counted in', select(BASE_UNITS, item.unit, (value) => set(() => (item.unit = value))), 'g, ml or pieces'),
      field('Grams per piece', number(item.gramsPerPiece, (value) => set(() => (value ? (item.gramsPerPiece = value) : delete item.gramsPerPiece))), 'Needed for anything counted in pieces'),
      field('Grams per ml', number(item.gramsPerMl, (value) => set(() => (value ? (item.gramsPerMl = value) : delete item.gramsPerMl))), 'Needed for spoons of dry things'),
      field('Protein group', select(['', ...PROTEIN_GROUPS], item.proteinGroup ?? '', (value) => set(() => (value ? (item.proteinGroup = value) : delete item.proteinGroup)), { '': '—' }))),
    h('h3', {}, `Pack and ${base()} price`),
    h('div', { class: 'grid cols-4' },
      field('Size', number(item.pack.qty, (value) => set(() => (item.pack.qty = value)))),
      field('Unit', select(UNITS, item.pack.unit, (value) => set(() => (item.pack.unit = value)))),
      field(`${base()} price ${sym()}`, number(item.pack.price, (value) => set(() => (item.pack.price = value)), '0.01'), 'Base for the estimates'),
      field('Keeps long', h('input', { type: 'checkbox', checked: item.pantryDurable, onChange: (event) => set(() => (event.target.checked ? (item.pantryDurable = true) : delete item.pantryDurable)) }))),
    h('h3', {}, 'Price per store (same pack)'),
    h('p', { class: 'hint' }, 'Type the shelf price you saw. Empty means the estimate is used. Save the ingredient afterwards.'),
    storeTable,
    h('h3', {}, 'Nutrition per 100 g'),
    h('div', { class: 'grid cols-4' }, [['kcal', 'kcal'], ['proteinG', 'Protein g'], ['carbsG', 'Carbs g'], ['fatG', 'Fat g']].map(([key, label]) =>
      field(label, number(item.nutrition[key], (value) => set(() => (item.nutrition[key] = value ?? 0)))))),
    h('p', { class: 'hint' }, 'Use the values from the pack (EU label: carbohydrates without fibre).'),
    h('h3', {}, 'Allergens'), checks(ALLERGENS, item.allergens, (value) => set(() => (item.allergens = value))),
    h('h3', {}, 'Flags'), checks(FLAGS, item.flags, (value) => set(() => (item.flags = value))),
    h('p', { class: 'hint' }, 'Flags decide diets: meat, poultry, pork, fish or shellfish make a recipe non-vegetarian; dairy, egg or honey make it non-vegan; highCarb rules out keto.'),
    problemsBox,
    h('div', { class: 'actions' },
      h('button', { class: 'btn primary', onClick: saveIngredient }, 'Save ingredient'),
      selectedIngredient && used.length === 0 ? h('button', { class: 'btn danger', onClick: removeIngredient }, 'Delete') : null,
      used.length > 0 ? h('span', { class: 'hint' }, `In: ${used.slice(0, 6).join(', ')}${used.length > 6 ? '…' : ''}`) : null));
  refresh();
  return panel;
}

async function saveIngredient() {
  try {
    await call('PUT', `/api/ingredients/${encodeURIComponent(ingredientDraft.id || 'new')}`, { ingredient: ingredientDraft, previousId: selectedIngredient });
    selectedIngredient = ingredientDraft.id;
    await reload();
    render();
    toast('Saved');
  } catch (error) {
    toast(error.message.split('\n')[0]);
  }
}

async function removeIngredient() {
  if (!confirm(`Delete “${ingredientDraft.names.en}”?`)) return;
  try {
    await call('DELETE', `/api/ingredients/${encodeURIComponent(selectedIngredient)}`);
    selectedIngredient = undefined;
    ingredientDraft = undefined;
    await reload();
    render();
    toast('Deleted');
  } catch (error) {
    toast(error.message.split('\n')[0]);
  }
}

// Stores

function settingsPanel() {
  const settings = clone(data.settings);
  return h('div', { class: 'panel', style: 'max-width:900px;margin-bottom:20px' },
    h('h2', {}, `Country: ${settings.country}`),
    h('label', { class: 'checks', style: 'font-size:15px' },
      h('input', { type: 'checkbox', checked: settings.enabled, onChange: (event) => (settings.enabled = event.target.checked) }),
      h('strong', {}, 'Available in the app')),
    h('p', { class: 'hint' }, settings.enabled
      ? 'Users in this country can plan with this content.'
      : 'Off: users in this country see “not available yet” and the app never downloads it. Switch it on when the stores, prices and recipes are ready, then publish.'),
    h('div', { class: 'grid cols-4', style: 'margin-top:10px' },
      field(`Budget guide per adult meal ${sym()}`, number(settings.adultMealCost, (value) => (settings.adultMealCost = value), '0.05')),
      field(`Per child meal ${sym()}`, number(settings.kidMealCost, (value) => (settings.kidMealCost = value), '0.05')),
      field('Currency', h('input', { value: settings.currency, disabled: true })),
      field('Languages', h('input', { value: settings.languages.join(', '), disabled: true }))),
    field('Site with all the store flyers', h('input', { value: settings.flyersUrl, placeholder: 'https://…', onInput: (event) => (event.target.value.trim() ? (settings.flyersUrl = event.target.value.trim()) : delete settings.flyersUrl) })),
    h('div', { class: 'actions' }, h('button', {
      class: 'btn primary',
      onClick: async () => {
        try {
          await call('PUT', '/api/settings', settings);
          await reload();
          countries = await (await fetch('/api/countries')).json();
          document.getElementById('country').replaceChildren(...countries.map((item) => h('option', { value: item.code, selected: item.code === country }, `${item.settings.country} · ${item.settings.currency}${item.settings.enabled ? '' : ' (off)'}`)));
          render();
          toast('Saved');
        } catch (error) {
          toast(error.message.split('\n')[0]);
        }
      },
    }, 'Save country settings')));
}

function storesView() {
  return h('div', {}, settingsPanel(), storesPanel());
}

function storesPanel() {
  const stores = clone(data.stores);
  const realCount = (store) => data.ingredients.filter((item) => item.storePrices?.[store.id] !== undefined).length;
  return h('div', { class: 'panel', style: 'max-width:900px' },
    h('h2', {}, 'Stores'),
    h('p', { class: 'hint' }, `The price level turns the ${base()} price into an estimate for each store: 1.00 is the same, 1.18 is 18 % more expensive. Prices you type for a store always win over the estimate.`),
    h('p', { class: 'hint' }, 'The order here is the order users see when they pick their stores. Put the most popular first.'),
    h('table', {}, h('tr', {}, h('th', {}, '#'), h('th', {}, 'Store'), h('th', {}, 'Price level'), h('th', { class: 'num' }, 'Real prices'), h('th', {}, 'Real prices checked on'), h('th', {}, 'Offers page'), h('th', {})),
      stores.stores.map((store, index) => h('tr', {},
        h('td', { class: 'hint' }, index + 1),
        h('td', {}, store.name),
        h('td', { style: 'width:120px' }, number(store.factor, (value) => (store.factor = value), '0.01')),
        h('td', { class: 'num' }, `${realCount(store)} of ${data.ingredients.length}`),
        h('td', { style: 'width:190px' }, h('input', { type: 'date', value: store.pricesCheckedOn, onInput: (event) => (event.target.value ? (store.pricesCheckedOn = event.target.value) : delete store.pricesCheckedOn) })),
        h('td', { style: 'width:240px' }, h('div', { style: 'display:flex;gap:6px;align-items:center' },
          h('input', { value: store.offersUrl, placeholder: 'https://…', onInput: (event) => (event.target.value.trim() ? (store.offersUrl = event.target.value.trim()) : delete store.offersUrl) }),
          store.offersUrl ? h('a', { href: store.offersUrl, target: '_blank', rel: 'noopener', title: 'Open' }, '↗') : null)),
        h('td', {},
          h('button', { class: 'icon', title: 'Move up', disabled: index === 0, onClick: () => moveStore(stores, index, -1) }, '↑'),
          h('button', { class: 'icon', title: 'Move down', disabled: index === stores.stores.length - 1, onClick: () => moveStore(stores, index, 1) }, '↓'))))),
    h('div', { class: 'grid cols-2', style: 'margin-top:12px' },
      field('Estimates made on', h('input', { type: 'date', value: stores.pricesUpdatedAt, onInput: (event) => (stores.pricesUpdatedAt = event.target.value) }), 'The date shown in the app for prices that are still estimates.')),
    h('div', { class: 'actions' }, h('button', {
      class: 'btn primary',
      onClick: async () => {
        try {
          await call('PUT', '/api/stores', stores);
          await reload();
          render();
          toast('Saved');
        } catch (error) {
          toast(error.message.split('\n')[0]);
        }
      },
    }, 'Save stores')));
}

async function moveStore(stores, index, step) {
  const list = [...stores.stores];
  list.splice(index + step, 0, list.splice(index, 1)[0]);
  try {
    await call('PUT', '/api/stores', { ...stores, stores: list.map((store, position) => ({ ...store, rank: position + 1 })) });
    await reload();
    render();
  } catch (error) {
    toast(error.message.split('\n')[0]);
  }
}

// Offers

function openOfferWeek(monday) {
  offerWeek = monday;
  offerDraft = clone(dealsOfWeek(data.deals, monday));
  render();
}

function offersView() {
  if (offerWeek === undefined) {
    offerWeek = data.stores.dealsWeek;
    offerDraft = clone(dealsOfWeek(data.deals, offerWeek));
  }
  const ingredients = byId();
  const stores = new Map(data.stores.stores.map((store) => [store.id, store]));
  const live = data.stores.dealsWeek;
  const problemsBox = h('div');
  const refresh = () => {
    const problems = offerDraft.flatMap((deal, index) => dealProblems(deal, ingredients, stores).map((problem) => `Offer ${index + 1}: ${problem}`));
    problemsBox.replaceChildren(offerDraft.length === 0 ? h('p', { class: 'hint' }, 'No offers this week: the app shows none.') :
      problems.length === 0 ? h('p', { class: 'ok' }, '✓ Ready to save') : h('ul', { class: 'problems' }, problems.map((problem) => h('li', {}, problem))));
  };
  const options = h('datalist', { id: 'offer-ingredients' }, data.ingredients.map((item) => h('option', { value: `${item.names.en} — ${item.id}` })));
  const rows = [...offerDraft.entries()].sort(([, a], [, b]) => a.store.localeCompare(b.store)).map(([index, deal]) => {
    const ingredient = ingredients.get(deal.ingredient);
    const store = stores.get(deal.store);
    const regular = ingredient && store ? storePrice(ingredient, store) : undefined;
    const off = h('td', { class: 'num' });
    const showOff = () => (off.textContent = regular && deal.price > 0 ? `−${Math.round((1 - deal.price / regular) * 100)} %` : '');
    showOff();
    return h('tr', {},
      h('td', { style: 'width:130px' }, select(data.stores.stores.map((item) => item.id), deal.store, (value) => { deal.store = value; render(); }, Object.fromEntries(data.stores.stores.map((item) => [item.id, item.name])))),
      h('td', {}, h('input', { list: 'offer-ingredients', value: ingredient ? `${ingredient.names.en} — ${ingredient.id}` : deal.ingredient, onChange: (event) => { deal.ingredient = event.target.value.split(' — ').at(-1).trim(); render(); } }),
        ingredient ? h('div', { class: 'hint' }, `${ingredient.pack.qty} ${ingredient.pack.unit} pack`) : null),
      h('td', { class: 'num hint' }, regular === undefined ? '' : `${sym()}${regular.toFixed(2)}${ingredient.storePrices?.[deal.store] === undefined ? ' (est.)' : ''}`),
      h('td', { style: 'width:100px' }, number(deal.price, (value) => { deal.price = value; showOff(); refresh(); }, '0.01')),
      off,
      h('td', { style: 'width:150px' }, h('input', { type: 'date', value: deal.from, onInput: (event) => { deal.from = event.target.value; refresh(); } })),
      h('td', { style: 'width:150px' }, h('input', { type: 'date', value: deal.to, onInput: (event) => { deal.to = event.target.value; refresh(); } })),
      h('td', { style: 'width:120px' }, h('input', { value: deal.label, placeholder: '−% shown', onInput: (event) => (deal.label = event.target.value) })),
      h('td', {}, h('button', { class: 'icon', title: 'Remove', onClick: () => { offerDraft.splice(index, 1); render(); } }, '✕')));
  });

  const save = async () => {
    try {
      const others = data.deals.filter((deal) => mondayOf(deal.from) !== offerWeek);
      await call('PUT', '/api/deals', [...others, ...offerDraft]);
      await reload();
      openOfferWeek(offerWeek);
      toast('Offers saved');
    } catch (error) {
      toast(error.message.split('\n')[0]);
    }
  };
  const setLive = async () => {
    try {
      await call('PUT', '/api/stores', { ...data.stores, dealsWeek: offerWeek });
      await reload();
      render();
      toast('The app will show this week after you publish');
    } catch (error) {
      toast(error.message.split('\n')[0]);
    }
  };
  const copyLastWeek = () => {
    const previous = dealsOfWeek(data.deals, addDays(offerWeek, -7));
    if (previous.length === 0) return toast('No offers last week');
    const have = new Set(offerDraft.map((deal) => `${deal.store}|${deal.ingredient}`));
    for (const deal of previous) {
      if (!have.has(`${deal.store}|${deal.ingredient}`)) offerDraft.push({ ...deal, from: addDays(deal.from, 7), to: addDays(deal.to, 7) });
    }
    render();
    toast('Copied. Check the prices, then save.');
  };

  const view = h('div', { class: 'panel' },
    h('h2', {}, 'Weekly offers'),
    h('p', { class: 'hint' }, country === 'de'
      ? 'Enter this week’s real offers from the store flyers (lidl.de/angebote, rewe.de/angebote, kaufda.de, marktguru.de …). Only ingredients the recipes use matter. Offers usually run Monday to Saturday.'
      : 'Enter this week’s real offers from the store flyers. Only ingredients the recipes use matter.'),
    h('div', { class: 'actions', style: 'align-items:center;margin-top:0' },
      h('button', { class: 'btn', onClick: () => openOfferWeek(addDays(offerWeek, -7)) }, '← Previous week'),
      h('strong', {}, `Week of ${offerWeek} – ${addDays(offerWeek, 6)}`),
      h('button', { class: 'btn', onClick: () => openOfferWeek(addDays(offerWeek, 7)) }, 'Next week →'),
      h('span', { class: offerWeek === live ? 'ok' : 'hint' }, offerWeek === live ? '● This week is shown in the app' : `The app shows the week of ${live}`),
      offerWeek === live ? null : h('button', { class: 'btn', onClick: setLive }, 'Show this week in the app')),
    h('h3', {}, 'Where to find this week’s offers'),
    h('div', { class: 'chips' },
      data.settings.flyersUrl ? h('a', { class: 'chip all', href: data.settings.flyersUrl, target: '_blank', rel: 'noopener' }, `All flyers: ${new URL(data.settings.flyersUrl).hostname.replace(/^www\./, '')} ↗`) : null,
      data.stores.stores.filter((store) => store.offersUrl).map((store) =>
        h('a', { class: 'chip', href: store.offersUrl, target: '_blank', rel: 'noopener', title: store.offersUrl }, `${store.name} ↗`))),
    h('p', { class: 'hint' }, 'Some stores ask you to pick a branch first, because offers differ by region. Change a link under Stores.'),
    options,
    h('table', { style: 'margin-top:12px' },
      h('tr', {}, h('th', {}, 'Store'), h('th', {}, 'Ingredient'), h('th', { class: 'num' }, 'Regular'), h('th', {}, `Offer ${sym()}`), h('th', { class: 'num' }, 'Off'), h('th', {}, 'From'), h('th', {}, 'To'), h('th', {}, 'Label'), h('th', {})),
      rows),
    h('div', { class: 'actions' },
      h('button', { class: 'btn', onClick: () => { offerDraft.push({ store: offerDraft.at(-1)?.store ?? data.stores.stores[0].id, ingredient: '', price: undefined, from: offerWeek, to: addDays(offerWeek, 5) }); render(); } }, '+ Offer'),
      h('button', { class: 'btn', onClick: copyLastWeek }, 'Copy last week’s offers'),
      h('button', { class: 'btn primary', onClick: save }, 'Save offers'),
      h('button', { class: 'btn', onClick: () => openOfferWeek(offerWeek) }, 'Discard changes')),
    problemsBox,
    h('h3', {}, 'Offers per store this week'),
    h('p', {}, data.stores.stores.map((store) => `${store.name} ${offerDraft.filter((deal) => deal.store === store.id).length}`).join(' · ')));
  refresh();
  return view;
}

// Check and publish

function publishView() {
  const pre = h('pre', { class: 'output' }, output || 'Nothing run yet.');
  const message = h('input', { placeholder: 'What changed? (optional)' });
  const runAction = async (label, url, body) => {
    pre.textContent = `${label}…`;
    for (const button of main.querySelectorAll('button')) button.disabled = true;
    try {
      const result = await call('POST', url, body);
      output = `${result.ok ? '✓' : '✗'} ${label}\n\n${result.text}`;
      await reload();
    } catch (error) {
      output = `✗ ${label}\n\n${error.message}`;
    }
    render();
  };
  return h('div', { class: 'panel', style: 'max-width:1000px' },
    h('h2', {}, 'Check & publish'),
    h('p', {}, data.status.changedFiles > 0 ? `${data.status.changedFiles} files changed since the last publish.` : 'Everything is published.'),
    h('p', {}, `Offers that go live: week of ${data.stores.dealsWeek}, ${dealsOfWeek(data.deals, data.stores.dealsWeek).length} offers.`),
    data.status.operatorReady ? null : h('p', { class: 'problems', style: 'list-style:none;padding:0' }, 'Publishing waits for the postal address in the app repository (content-tools/site/operator.json).'),
    h('ol', { class: 'hint' },
      h('li', {}, 'Check: rebuilds the sheets and runs every content rule and the diet coverage check.'),
      h('li', {}, 'Publish: checks again, builds the files the app downloads and the website, commits and pushes to GitHub. Users get the changes on their next app start.')),
    h('div', { class: 'actions' },
      h('button', { class: 'btn', onClick: () => runAction('Check', '/api/check') }, 'Check'),
      h('div', { style: 'flex:1;min-width:240px' }, message),
      h('button', { class: 'btn primary', onClick: () => runAction('Publish', '/api/publish', { message: message.value }) }, 'Publish')),
    h('h3', {}, 'Result'), pre);
}

document.getElementById('tabs').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  tab = button.dataset.tab;
  history.replaceState(null, '', `#${tab}`);
  render();
});

countries = await (await fetch('/api/countries')).json();
const savedCountry = localStorage.getItem('plattr-editor-country');
const preferred = countries.find((item) => item.code === 'de' && item.settings.enabled) ?? countries.find((item) => item.settings.enabled) ?? countries[0];
country = countries.some((item) => item.code === savedCountry) ? savedCountry : preferred?.code;
const picker = document.getElementById('country');
picker.replaceChildren(...countries.map((item) => h('option', { value: item.code, selected: item.code === country }, `${item.settings.country} · ${item.settings.currency}${item.settings.enabled ? '' : ' (off)'}`)));
picker.addEventListener('change', async () => {
  country = picker.value;
  localStorage.setItem('plattr-editor-country', country);
  selectedRecipe = draft = previousId = selectedIngredient = ingredientDraft = offerWeek = offerDraft = undefined;
  await reload();
  render();
});
await reload();
const [hashKey, hashValue] = location.hash.slice(1).split('=');
if (hashKey === 'recipe') {
  const recipe = data.recipes.find((item) => item.id === hashValue);
  if (recipe) {
    selectedRecipe = recipe.id;
    previousId = recipe.id;
    draft = clone(recipe);
  }
} else if (hashKey === 'ingredient') {
  tab = 'ingredients';
  const ingredient = data.ingredients.find((item) => item.id === hashValue);
  if (ingredient) {
    selectedIngredient = ingredient.id;
    ingredientDraft = clone(ingredient);
  }
} else if (['recipes', 'ingredients', 'offers', 'stores', 'publish'].includes(hashKey)) {
  tab = hashKey;
}
render();
