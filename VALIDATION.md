# Validación reproducible / Reproducible validation

Construction Toolkit v0.15 — pruebas aritméticas, no certificación profesional. / Arithmetic tests, not professional certification.

## Ejemplos de referencia / Reference examples

Los resultados esperados se pueden verificar con calculadora o una hoja de cálculo. Los precios son ejemplos ficticios, no cotizaciones. / Expected values can be reproduced with a calculator or spreadsheet. Prices are fictional examples, not quotes.

| Caso / Case | Operación / Calculation | Resultado / Result |
|---|---|---|
| Muro / Wall | 9 × 2.6 = 23.4 m²; (0.39 + 0.01) × (0.19 + 0.01) = 0.08 m²; 23.4 ÷ 0.08 × 1.05 = 307.125 | 308 piezas / units; × 15 = 4,620 MXN |
| Mortero geométrico / Geometric mortar | 23.4 × 0.12 × (1 − 0.39 × 0.19 ÷ 0.08) × 1.10 | 0.227799 m³ |
| Cuatro zapatas / Four footings | 1 × 1 × 0.30 × 4 × 1.05 | 1.26 m³; × 2,500 = 3,150 MXN |
| Piso / Floor | (5 × 4 − 2) × 1.10 ÷ 1.5 m² por caja / per box = 13.2 | 14 cajas / boxes; × 350 = 4,900 MXN |
| Tubería / Pipe | 12 × 1.10 ÷ 3 m = 4.4 | 5 piezas / lengths; × 100 = 500 MXN |
| Tablaroca / Drywall | 4 × 2.4 × 2 × 1.10 ÷ (1.2 × 2.4) = 7.333… | 8 paneles / panels |
| APU | Directo / direct 100; indirectos / overhead 10; utilidad / profit 11; subtotal 121; impuesto / tax 19.36 | 140.36 MXN / unidad; × 5 = 701.80 MXN |
| Presupuesto / Budget | 701.80 + 100 | 801.80 MXN |

### Cómo reproducir / How to reproduce

1. Abre la calculadora correspondiente y captura los datos indicados; para muro usa 39 × 19 cm reales, junta 1 cm, espesor 12 cm, contacto 100%, merma de mortero 10%, sin exclusiones. / Enter the listed values in the matching calculator; use actual wall unit 39 × 19 cm, joint 1 cm, thickness 12 cm, 100% contact, 10% mortar waste, no deductions.
2. Abre **Ver procedimiento de cálculo** y compara las operaciones. / Open **View calculation steps** and compare the operations.
3. Ejecuta `node --test tests/*.test.cjs` desde el repositorio; `tests/validation.test.cjs` contiene los valores esperados fijos. / Run the command from the repository; this test file contains fixed expected values.

### Límites / Limitations

- Verificación aritmética de modelos simplificados, no revisión independiente por un profesional ni validación con cantidades medidas en obra. / Arithmetic verification of simplified models, not independent professional review or field verification.
- No calcula resistencia estructural, diseño de instalaciones, reglamentación ni despiece exacto. No autoriza ejecutar obra. / Does not calculate structural strength, system design, code compliance or exact cutting layouts. Does not authorize construction.
- Los rendimientos, precios y dimensiones deben verificarse contra fichas técnicas, planos y proveedores. Las referencias del catálogo no son precios actuales garantizados. / Verify yields, prices and dimensions against manufacturer data, plans and suppliers. Catalog references are not guaranteed live prices.
- Reportar discrepancias con los datos ingresados, el resultado esperado, la unidad y la versión; no incluir datos privados del proyecto. / Report discrepancies with inputs, expected result, units and version; do not include private project data.

[Reportar error / Report an issue](https://github.com/diegocruzdev/construction-toolkit/issues/new)
