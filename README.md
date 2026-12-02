# plattr-content

Recipes, ingredients, store products and weekly deals for the Plattr app, published as static
JSON on GitHub Pages (SRS CD-01).

## Layout

| Path                      | Content                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| `sheets/<country>/*.csv`  | One CSV per spreadsheet tab, exported from the country's spreadsheet. This is the source. |
| `public/manifest.json`    | Generated. Every country's files with their SHA-256 and `contentVersion`.                 |
| `public/<country>/*.json` | Generated. `stores`, `ingredients`, `products`, `recipes`, `deals-YYYY-WW`.               |
| `public/<lang>/…/*.html`  | Generated. Privacy policy, terms, FAQ and support pages, from the app repository.         |

Only `public/` is published. Never edit it by hand: the app rejects any file whose hash does not
match the manifest.

## Updating content

From a checkout of the app repository next to this one:

```sh
npm run content:validate -- --dataset ../plattr-content/sheets
npm run content:build -- --dataset ../plattr-content/sheets --out ../plattr-content/public
```

Website pages:

```sh
npm run content:site -- --out ../plattr-content/public
```

`content:build` refuses to write anything while a sheet has an error, and every error names the
file, row and column to fix. It raises a country's `contentVersion` only when that country's
content changed, so rebuilding unchanged sheets leaves `public/` untouched.

Commit `sheets/` and `public/` together and push to `main`. The `publish` workflow checks every
hash again and deploys `public/` to Pages.

Weekly deals: replace `sheets/<country>/deals.csv`, rebuild, push. Only the new
`deals-YYYY-WW.json` and `manifest.json` change; the previous week's file is removed.

## Repository settings

- Settings → Pages → Source: **GitHub Actions**; custom domain `plattr.app` (the app and the
  App Store listing link to `https://plattr.app/<lang>/<page>/`).
- Branch protection on `main`: require the `verify` job.
