# Amer Karim - Organic Nomenclature

The organic chemistry naming part of the Thanawiya course as a working page: choose the number of carbon
atoms, the family and the position, and get the IUPAC name, the molecular formula and the molar mass.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The name**: the root for one to ten carbons, then the ending the family asks for. `butane` for the
  alkane, `but-1-ene` and `but-2-yne` for the unsaturated ones, `propan-1-ol`, `pentan-2-one`,
  `ethan-1-amine`, `butanal` and `propanoic acid`. The unsaturated names drop the "an" (`but-1-ene`) while
  the alcohol, ketone and amine keep it (`butan-1-ol`), which is the rule the test pins down.
- **The formula**: the alkane `CnH2n+2`, the alkene `CnH2n`, the alkyne `CnH2n-2`, the alcohol
  `CnH2n+2O`, the aldehyde and ketone `CnH2nO`, the carboxylic acid `CnH2nO2` and the amine `CnH2n+3N`,
  written without a 1 (methane is `CH4`, not `C1H4`).
- **The molar mass**: from the formula with carbon 12, hydrogen 1, oxygen 16 and nitrogen 14, so butane
  is 58, ethanol 46 and ethanoic acid 60.
- **The position rules**: an alkene or alkyne position must exist in the chain, a ketone needs three
  carbons and a carbon on each side of its group, and the aldehyde and the carboxylic acid refuse any
  position other than one.
- Refusals: no carbons, more than ten carbons, a family that is not in the table, a position that does
  not exist, and a non-whole count.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the roots, the family rules and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/organic-nomenclature.test.mjs` - the suite.

## License

MIT, Amer Karim.