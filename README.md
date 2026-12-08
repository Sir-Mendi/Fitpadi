# FitPadi: Check my meal | Phone prototype

A small, free calculator for Nigerian meals. This version has 100 selectable entries, including nine editable recipes. Try household portions without a scale, then optionally log one or more meals to compare the day with general adult references. No account, server database or build tools are needed.

## What's new in the phone prototype

This is a separate copy of the live site's 100-entry source, not an update to the public link or to an Emergent session. Find a food by typing a name, then tap a result: try *ogi*, *akamu*, *okro soup* or *agbalumo*. All nutrition and portion data are unchanged.

Open the prototype online once and wait for **Ready for offline use on this device**. Then the calculator, catalogue, glossary and local food history can work without a connection in the same browser. External sources still need the internet. History will not carry over from a different browser, port or hostname.

On an HTTPS host, iPhone users can use Safari → Share → Add to Home Screen. Android users can use Chrome → Install app or Add to Home screen (wording may vary). Install controls depend on the browser. Use localhost for development; a phone cannot use your laptop's localhost address. The app is not an App Store release.

**When editing:** while this prototype's service worker is active, the page uses cached app files. In Chrome DevTools → Application → Service Workers, enable **Bypass for network** while you edit. For a release, change `RELEASE` in `website/sw.js`, update `FILES` if you add an asset, upload the whole `website` folder together, then close and reopen the prototype after the new worker installs. Disabling or clearing browser-site storage can also clear saved meal history.

## Open it in VS Code

1. Extract this ZIP. In VS Code, choose **File → Open Folder** and select the folder containing this README and `website`.
2. Open **Terminal → New Terminal**. On Windows run:
   ```powershell
   py -m http.server 8002 --bind 127.0.0.1 --directory website
   ```
   On macOS or Linux use `python3` instead of `py`.
3. Visit http://localhost:8002. The terminal must stay open. JavaScript modules need a local server, so don’t double-click `index.html`.
4. Click **Load example meal**. Expect **259 kcal** and **15 g protein** on screen (15.02 g before rounding). Click **Log this meal today**. Energy should show **259 kcal** against **2,000 kcal** (13%). Open **Food history**, then **Today** to see the individual foods. Ctrl+C stops the server.

## Where to edit

| File | What to change |
|---|---|
| `website/index.html` | Headings, controls and the cooking guide |
| `website/styles.css` | Colours and phone layout |
| `website/foods.mjs` | Food names, preparation and original per-100 g macros |
| `website/composition.mjs` | Additional nutrients from the same WAFCT food ID |
| `website/extra-foods.mjs` | Forty new foods, with source codes and all available values |
| `website/food-search.mjs` | Food search and common local aliases |
| `website/sw.js`, `manifest.webmanifest` | Offline app files and home-screen installation |
| `website/food-log.mjs`, `website/icons.mjs` | Saved meal format and reusable line icons |
| `website/portions.mjs` | Measures, grams per unit, assumptions and source links |
| `website/recipes.mjs` | Ingredients and example cooked yield for each dish |
| `website/nutrients.mjs` | Calculations, completeness and reference values |
| `website/guide.mjs`, `glossary.mjs` | Nutrient explanations and food glossary |
| `website/app.mjs` | What the page does when someone enters or saves a portion |

**Add a food:** copy a record in `foods.mjs`, assign a unique ID, and enter edible values per 100 g for the exact preparation. Add its extra values under that ID in `composition.mjs` or directly to `per100g`. Use `null` for missing or nonnumeric trace values, not `0`. Use the `sourceTrace` map to identify trace values. Add a matching glossary tip if useful.

**Add a measure:** add a record under the food ID in `portions.mjs`. Example fields: `id`, `label`, `grams`, `note`, `source`. Specify whether the food is raw or cooked, what was actually measured, and whose measurement it is. Portion weight = quantity × grams per unit. Ladles use serving ladles ÷ all the pot’s ladles. The yam drawing shows fractions, not a standard tuber weight. Choose slices when you cannot estimate the edible cooked tuber weight.

**Check your edit:** with Node.js installed, run `node --test tests/*.mjs` (or specify the test filenames individually on Windows). Host the entire `website/` folder on a static host that serves `.mjs` as JavaScript, then connect your own domain when ready.

## Sources and limits

- **Composition:** [FAO/INFOODS Food Composition Table for Western Africa (2019)](https://www.fao.org/food-composition/tables-and-databases/detail/food-composition-tables/en), © FAO 2020, sheet `03 NV_sum_39` and the [published condensed table](https://www.fao.org/3/ca7779b/CA7779B.PDF). Adapted composition data are licensed [CC BY-NC-SA 3.0 IGO](https://creativecommons.org/licenses/by-nc-sa/3.0/igo/). Source food codes match the app. Vitamin A is RAE and folate is dietary folate equivalents (DFE). Modelled values are estimates. Data missing or present only as a trace are not counted as zero. This free educational tool is not endorsed by FAO. Review [FAO permissions](https://www.fao.org/publications/about-fao-publishing/permissions/) before commercial use or adding paid features.
- **Household amounts:** [FAO density database](https://www.fao.org/fileadmin/templates/food_composition/documents/density_DB_v2_0_01.pdf), [cowpea physical-property study](https://journal.funaab.edu.ng/index.php/JNSET/article/view/1409), [Ibadan portion study](https://africanjournalofbiomedicalresearch.com/index.php/AJBR/article/view/640), [USDA egg portions](https://fdc.nal.usda.gov/food-details/171287/nutrients). A level 170 mL tin is the chosen rice/beans benchmark, not a guarantee of local tin volume. The study’s garri tin capacity was not verified as 170 mL. A “rough serving” is an editable starting estimate, not a recommended serving size. If no pot total is supplied, the app assumes eight ladles per example batch. You can override this.
- **Daily context:** Nigeria’s [food-based guidelines](https://www.fao.org/nutrition/education/food-dietary-guidelines/regions/countries/Nigeria/en) inform food variety guidance. Quantitative comparisons use FAO/WHO Codex adult labelling references for protein and micronutrients, [WHO healthy-diet guidance](https://www.who.int/news-room/fact-sheets/detail/healthy-diet) for fibre and sodium and an illustrative 2,000 kcal adult baseline for energy, carbohydrate and fat. Iron and zinc absorption varies by diet. References are not individual prescriptions or deficiency tests. Only sodium uses a warning limit in this version. Data do not include supplements or the sodium in salt and seasoning that are not entered. An incomplete nutrient shows the known amount, not a full-day total. Known sodium alone may already reach the limit.
- **Recipes:** Editable examples assume the nutrients in the listed ingredient weights stay in the dish. Cooking retention, unlogged salt and seasoning, variable yield and uneven distribution can change a real serving.
- **Privacy:** With no saved meals, there is no need to log or keep anything. If you choose **Log this meal today**, the portion, food name and nutrient data are saved in that browser, not on a FitPadi server. Food history does not sync across browsers or devices. Older entries keep their nutrient totals, but may not have a recoverable food name. Mark a day complete only if it was fully logged, including drinks. A pattern cue needs three complete recent logged days, with quantitative data for that nutrient, all below the reference. You can undo a meal or clear all saved days.
