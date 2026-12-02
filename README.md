# plattr-content

Recipes, ingredients, store products and weekly deals for the Plattr app, published as static
JSON on GitHub Pages (SRS CD-01). The app downloads them on launch, so changes here reach users
without an app update.

**Prices are estimates.** Pack prices are typical German discounter prices (late 2026), scaled
per store in `authoring/stores.mjs`. They were not read from store websites. Check them in store
and correct the pack prices in `authoring/ingredients.mjs`.

## Layout

| Path                      | Content                                                                         |
| ------------------------- | ------------------------------------------------------------------------------- |
| `authoring/`              | The source: ingredients, store price levels and recipes in four languages.      |
| `sheets/<country>/*.csv`  | Generated from `authoring/`, one CSV per spreadsheet tab. What the tools check. |
| `public/manifest.json`    | Generated. Every country's files with their SHA-256 and `contentVersion`.       |
| `public/<country>/*.json` | Generated. `stores`, `ingredients`, `products`, `recipes`, `deals-YYYY-WW`.     |
| `public/<lang>/…/*.html`  | Generated. Privacy policy, terms, FAQ and support pages, from the app repo.     |

Only `public/` is published. Never edit `sheets/` or `public/` by hand: `sheets/` is rewritten
from `authoring/`, and the app rejects any file in `public/` whose hash does not match the
manifest.

## Editing recipes

- `authoring/ingredients.mjs`: one line per ingredient with its names (English, German, Spanish,
  French), nutrition per 100 g, allergens and the estimated pack price.
- `authoring/recipes/*.mjs`: one object per recipe with title, summary and steps in the four
  languages. Quantities in step text are written `{{qty:<ingredient id>}}`, times `{{time:<min>}}`
  and oven temperatures `{{temp:<°C>}}`, the same in every language.
- Nutrition per serving is computed from the ingredients. The `highProtein`, `lowCalorie` and
  `quick` tags are set from it; diets (vegan, gluten-free, keto…) are worked out by the app.
- Photos: put the photo in `public/photos/<recipe id>.jpg` and add
  `photo: { url: 'https://hamzaesadik.github.io/plattr-content/photos/<recipe id>.jpg', credit: '…' }`
  to the recipe, then raise its `version`. Recipes without a photo show the drawn placeholder.

## Updating content

From a checkout of the app repository next to this one:

```sh
node authoring/build.mjs --deals-week 2026-12-14                   # in this repository
npm run content:validate -- --dataset ../plattr-content/sheets      # in the app repository
npm run content:coverage -- --dataset ../plattr-content/sheets
npm run content:build -- --dataset ../plattr-content/sheets --out ../plattr-content/public
npm run content:site -- --out ../plattr-content/public
```

- `content:validate` refuses errors and names the file, row and column to fix.
- `content:coverage` checks that every store prices every recipe ingredient and that each meal
  has at least 7 recipes for every common diet, so a week can be planned without repeats.
- `content:build` raises a country's `contentVersion` only when its content changed.

Commit `authoring/`, `sheets/` and `public/` together and push to `main`. The `publish` workflow
checks every hash again and deploys `public/` to Pages.

**Weekly deals:** run `node authoring/build.mjs --deals-week <next Monday>`, rebuild and push
before Monday. Deals run Monday to Saturday; an expired week just shows no deals in the app.

## Repository settings

- Settings → Pages → Source: **GitHub Actions**. The site is served at
  `https://hamzaesadik.github.io/plattr-content/`; the app links to
  `<site>/<lang>/<page>/` and downloads content from `<site>/manifest.json`.
- If a custom domain is added later, change `SITE_ORIGIN` in the app and `CONTENT_BASE_URL` in
  `eas.json` in the same release.
