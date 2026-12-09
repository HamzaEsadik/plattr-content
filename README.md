# plattr-content

Recipes, ingredients, store products and weekly deals for the Plattr app, published as static
JSON on GitHub Pages (SRS CD-01). The app downloads them on launch, so changes here reach users
without an app update.

**Prices start as estimates.** Each ingredient has a Lidl pack price, and the other stores get an
estimate from their price level (Stores tab). Typing a store's real price in the editor replaces its
estimate. **Offers are only the ones you enter**: with none, the app shows no deals.

## Layout

| Path                      | Content                                                                         |
| ------------------------- | ------------------------------------------------------------------------------- |
| `authoring/data/<country>/` | The source per country: settings, ingredients, stores, offers and one JSON file per recipe. |
| `sheets/<country>/*.csv`  | Generated from `authoring/`, one CSV per spreadsheet tab. What the tools check. |
| `public/manifest.json`    | Generated. Every country's files with their SHA-256 and `contentVersion`.       |
| `public/<country>/*.json` | Generated. `stores`, `ingredients`, `products`, `recipes`, `deals-YYYY-WW`.     |
| `public/<lang>/…/*.html`  | Generated. Privacy policy, terms, FAQ and support pages, from the app repo.     |

Only `public/` is published. Never edit `sheets/` or `public/` by hand: `sheets/` is rewritten
from `authoring/`, and the app rejects any file in `public/` whose hash does not match the
manifest.

## Editing recipes and prices

Double-click **Plattr Editor.command** (or run `npm run editor`) and the editor opens at
http://localhost:4321. It runs on this Mac only and needs the app repository next to this one
(`../plattr`), or its path in `PLATTR_APP`. Stop it with Ctrl+C in the Terminal window.

- **Recipes:** add, edit, duplicate or delete. Titles, summaries and steps in English, German,
  Spanish and French. Click a step, then an ingredient chip to insert its amount. Nutrition, labels,
  diets, allergens and the cost per serving update as you type.
- **Ingredients & prices:** change the Lidl price in the table and press Enter, or open an
  ingredient for its names, nutrition per 100 g, allergens and the real price at each store.
- **Offers:** links to each store's offers page and a site with all the flyers, then the week's real offers from the store flyers: store, ingredient, offer price and
  dates. The regular price and the % off show next to each one. Copy last week's offers to start
  the next week, and choose which week the app shows.
- **Stores:** the order users see when they pick their stores (↑ ↓), each store's price level
  compared with the base store (level 1.00), and when its real prices were checked.

**Countries:** all six are switched on: Germany, Spain, France, the UK, the US and Canada. Spain,
France, the UK, the US and Canada started as copies of the German recipes and ingredients, with
their own eight largest supermarket chains and prices converted roughly into the local currency, so
their prices are rough estimates until real ones are entered. A country can be switched off again
under Stores → Available in the app. A new country also has to ship inside the app: the app
repository's `content:snapshot` takes every country listed in `--countries`.

**Countries are separate.** Pick the country at the top right. Each country has its own stores,
ingredients, prices, offers and recipes, and a phone only loads its own country. To add a country,
copy `authoring/data/de` to a new two-letter folder (for example `at`), change `settings.json`
(country, currency, languages, `enabled: false` until it is ready) and replace the stores, then
edit it in the editor. Its sheets go to `sheets/<country>/`.
- **Check & publish:** Check runs every content rule; Publish checks again, builds `public/`,
  commits and pushes. Users get the changes on their next app start.

Everything is saved in `authoring/data/<country>/` (one JSON file per recipe). Nutrition per serving is
computed from the ingredients, and the `highProtein`, `lowCalorie` and `quick` labels follow
from it.

Photos: open a recipe and drop a photo on the Photo box (JPEG, PNG or iPhone HEIC). The editor
resizes it to 1600 px, saves it in `public/photos/` under a name that changes with the picture,
and fills in its address. Save the recipe, then publish. With "every country" ticked, the same
recipe in the other countries gets the photo too.

## Updating content

From a checkout of the app repository next to this one:

```sh
npm run sheets                                                      # in this repository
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

**Weekly offers:** enter next week's offers under Offers, press "Show this week in the app" and
publish before Monday. Deals run Monday to Saturday; an expired week just shows no deals in the app.

## Repository settings

- Settings → Pages → Source: **GitHub Actions**. The site is served at
  `https://hamzaesadik.github.io/plattr-content/`; the app links to
  `<site>/<lang>/<page>/` and downloads content from `<site>/manifest.json`.
- If a custom domain is added later, change `SITE_ORIGIN` in the app and `CONTENT_BASE_URL` in
  `eas.json` in the same release.
