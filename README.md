# Construction Toolkit

Free, open-source quantity takeoff and unit price analysis tools for architects, contractors and architecture students. Herramientas gratuitas de cuantificación de obra y análisis de precios unitarios (APU).

## v0.2

- Español / English. Responsive web interface.
- Masonry: gross/net wall area, disjoint deductions for openings, columns and beams, real unit dimensions and joint width, rounded purchase quantities, geometric wet mortar estimate.
- Concrete: rectangular volume, repeated elements, waste and price.
- Finishes: net surface, waste and price.
- Unit pricing: editable material, labor, equipment and other resources, per-work-unit quantities and costs, overhead, profit, optional tax, project total, transfer quantities from calculators.
- Currency selector (labels only; no exchange rate conversion). Prices are supplied by the user.
- Print/save as PDF using the browser print dialog.

## Run / Uso

Download this repository and open `index.html` in a browser. No server, dependencies or account needed; keep `calc.js` next to `index.html`. Los datos son temporales y no se guardan al recargar la página.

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
node --test tests/calculations.test.cjs
```

## Contribute / Contribuir

Report mismatches or improvements via Issues, ideally with dimensions, units, expected values and references. For a code contribution, fork the repo, create a branch and submit a pull request with tests. Contributions must be original and useful.

## Scope / Alcance

Preliminary estimates only. Not structural, mix, reinforcement or tax design. Validate the project-specific requirements, prices, dimensions, deductions and productivity before procurement or budgeting. No market prices are bundled. No data is stored permanently. Browser print-to-PDF availability depends on the device.

[MIT License](LICENSE).
