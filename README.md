# Construction Toolkit

Free, open-source quantity takeoff and unit price analysis tools for architects, contractors and architecture students. Herramientas gratuitas de cuantificación de obra y análisis de precios unitarios (APU).

## v0.12

- Four work modules: Foundations (isolated and strip footings, foundation slabs, pedestals, tie beams, circular piles, excavation, filling, concrete blinding); Structures (beams, bond beams, columns, tie columns, slabs, reinforcement by user-entered kg/m, stock length, formwork and existing masonry/concrete tools); Services (sanitary, water supply, rainwater, gas, electrical, data, fire protection, HVAC, fittings and fixtures); Finishes (tile by box or piece, porcelain, vinyl, paint, adhesives, waterproofing, plaster, baseboards, doors, windows, glazing, drywall and surfaces). Multiple takeoff rows can be added and transferred to APU. All dimensions and specifications come from the user. No structural, electrical, hydraulic or gas design.
- Eleven new verified Home Depot product references (seven pipes, three porcelain tiles, one adhesive), with linked online category directories; not a complete inventory. Selected stock lengths and box coverage are loaded from source; product selection is not design advice. Other materials can be entered manually.
- Español / English. Responsive workspace with mobile-first forms, live result summary, reset per calculator, clear unit/cost breakdown and category-filtered catalog.
- Masonry: gross/net wall area, disjoint deductions for openings, columns and beams, real unit dimensions and joint width, rounded purchase quantities, geometric wet mortar estimate.
- Drywall: straight non-loadbearing interior walls, one layer per face, adjustable panel dimensions, one/two faces, framing spacing and stock lengths, openings and additional framing, approximate board, stud, track, screw, tape and premixed joint-compound quantities. No structural/fire rating or detailed cut plan. The USG technical manual (wall material consumption table, 61 cm baseline spacing) is linked in the calculator. The Home Depot Mexico panel picker includes all 13 SKUs displayed in the Coapa panel category at review time, one additional priced retail listing, and three separately verified unavailable Pro listings (17 total). Dimensions, thickness, SKU, source link and indicative panel-only price are shown; unavailable entries have no invented price. Cement boards, exterior glass-mat gypsum and mesh-reinforced EPS use area-only takeoff, not the interior gypsum assembly rates. Covintec counts whole-wall coverage once. Custom dimensions remain available. Local availability and price must be confirmed.
- Concrete: rectangular volume, repeated elements, waste and price.
- Finishes: net surface, waste and price.
- Unit pricing: editable material, labor, equipment and other resources, per-work-unit quantities and costs, overhead, profit, optional tax, project total, transfer quantities from calculators.
- Currency selector (labels only; no exchange rate conversion). Prices are supplied by the user.
- Print/save as PDF using the browser print dialog.

## Multiple walls / Muros acumulados

- Add each independently calculated wall to a running total; the next wall starts with blank length and height and retains user-entered unit dimensions, waste and prices.
- Each saved wall can be edited or removed. Totals sum rounded purchase quantities, net areas and wet mortar estimates; different unit sizes are listed separately, and monetary totals are not mixed across currencies.
- Saved walls are stored in this browser only. The current draft is not counted until added. Missing prices are identified as partial costs.

## Simple masonry calculator / Muros y blocks

The default calculator now asks for wall length, wall height, actual masonry unit dimensions (length, height and thickness) and joint width, optional unit price and extra material percentage. Optional expandable sections keep technical settings available without requiring them for a solid wall.

- Doors and windows: add each group by width, height and count, or enter a total area directly. Only the selected method is deducted.
- Advanced settings: manually exclude columns/castillos and beams/dalas, adjust mortar settings, and change currency.
- The wall estimator starts with blank dimensions; choose a catalog masonry unit to load editable reference dimensions, or enter your own. The 40 × 20 cm concrete modules use a clearly marked 39 × 19 cm illustrative unit (verify actual size). Concrete and surface dimensions also start empty. The joint width and waste defaults remain editable.
- If no unit or mortar price is provided, the calculator indicates that a price is needed instead of suggesting a zero-cost estimate.

## Projects and budgets / Proyectos y presupuestos

- Create and switch between projects with a fixed currency per project.
- Add editable work items, chapters, units, quantities and total unit prices, with chapter subtotals and a project total.
- Import an APU into a project as a cost snapshot retaining resource details and rates. Editing the unit price converts the work item to a manual price. No extra tax is added to imported APU unit prices.
- Projects are saved in browser local storage when valid, without a remote account. Export a JSON backup and restore it when moving devices or clearing browser data. Restoring replaces the current project collection after confirmation.
- Export a UTF-8 semicolon-delimited CSV for Excel (not a native XLSX file), or print/save the budget summary as PDF through the browser.
- No currency conversion, multi-user synchronization, or server storage.

## Material selection / Selección de materiales

- 29 masonry reference options from Home Depot Mexico retail and Pro plus the existing local traditional brick reference. Includes concrete, clay, thermal and AAC units. Each links to its source; listings are not a live inventory. Commercial dimensions are ordered width × height × length; all calculation fields can be edited. The nominal concrete module uses an explicitly estimated 39 × 19 cm face with a 1 cm joint.
- APU selection supports every priced catalog entry, retaining sale units. Concrete, mortar and finishes can use applicable package prices only with a user-entered real yield (liters of prepared mix per bag or finished m² per pail); missing yield means no computed unit price. Reference package prices are MXN and never automatically converted.
- Retail price references in the new options are indicative listings in the Coapa/CDMX location context, not guaranteed stock or quote. Pro-only sizes do not automatically import a price.

## CDMX reference catalog / Catálogo tentativo

The catalog in `catalog.js` contains public list prices in MXN, accessed on 2026-12-30 from a supplier that advertises sales to Mexico City and The Home Depot México's online catalog. Each entry links to its product or source listing. Local references are tagged separately from national online prices that require confirmation in CDMX. The lookup date is not the vendor's date of last update. These are indicative, source-specific prices, not market averages or guaranteed quotes. Check availability, final price, freight, volume discounts and whether dimensions are nominal or actual.

Prices can be transferred to the masonry calculator or added as material resources to unit pricing (APU). Bag prices are not converted to wet-mortar volume. Catalog imports only the price, never the dimensions. When using catalog prices already including VAT or with unconfirmed tax status, check the cost and tax basis before applying an additional tax rate.

For now, updates are curated and require a new data revision; no live API or web scraper is implemented. Steel prices preserve the listed tonne unit; approximate piece equivalents divide by the supplier's approximate number of rods per tonne and are not retail-piece quotations. Review the references periodically, update the exact source links and consultation date, and run the tests. If an authorized supplier feed becomes available, it can replace this snapshot after validation.

## Run / Uso

Download this repository and open `index.html` in a browser. No server, dependencies or account needed; keep `calc.js`, `catalog.js` and `budget.js` next to `index.html`. Los presupuestos válidos se guardan en el navegador, pero otras calculadoras mantienen datos temporales.

## Calculation methods / Métodos

- Masonry net area = length × height − openings − excluded columns − excluded beams. Deductions must not overlap.
- Modular unit area = (actual piece length + joint) × (actual piece height + joint), in m². Purchase quantity = ceiling(net area / modular area × (1 + waste rate)). Example: 9 × 2.6 m, 39 × 19 cm units, 1 cm joint, 5% waste → 308 units.
- Wet mortar = net area × wall thickness × (1 − unit face area / modular area) × effective contact fraction × (1 + mortar waste rate). This is a full-depth geometric approximation, not a mortar or grout mix design. Adjust contact for hollow units and actual application; validate against supplier specifications and site experience.
- Concrete volume = length × width × depth × number of identical elements × (1 + waste rate). Metric units, with depth converted from cm.
- Finishes = (length × width − deductions) × (1 + waste rate).
- APU: direct cost = sum of each resource quantity per unit × resource price. Overhead is applied to direct cost; profit to direct plus overhead; optional tax to the pre-tax subtotal. Total work cost = unit price × work quantity. All rates default to zero and must be selected by the user. Imported quantities reflect rounding and waste averaged across the original project.
- Reference piece sizes are examples, not guaranteed manufacturer dimensions or national standards.

## Tests / Pruebas

Run with Node.js 18+:

```sh
node --test tests/*.test.cjs
```

## Contribute / Contribuir

Report mismatches or improvements via Issues, ideally with dimensions, units, expected values and references. For a code contribution, fork the repo, create a branch and submit a pull request with tests. Contributions must be original and useful.

## Scope / Alcance

Preliminary estimates only. Not structural, mix, reinforcement or tax design. Validate the project-specific requirements, prices, dimensions, deductions and productivity before procurement or budgeting. Catalog values are tentative source-specific reference prices only. Projects are stored locally when browser storage is available; download backups. Browser print-to-PDF availability depends on the device.

[MIT License](LICENSE).
