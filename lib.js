// Amer Karim Organic Nomenclature - the IUPAC name, formula and molar mass of a simple organic molecule (no DOM)
(function (root) {
  'use strict';

  var ROOTS = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec'];
  var ATOMS = { C: 12, H: 1, O: 16, N: 14 };

  // Each family says how it is named and what it adds to the alkane formula.
  var FAMILIES = {
    'alkane': { suffix: 'ane', hydrogens: 2, extra: 0, needsPosition: false, maxPosition: null },
    'alkene': { suffix: 'ene', hydrogens: 0, extra: 0, needsPosition: true, maxPosition: null },
    'alkyne': { suffix: 'yne', hydrogens: -2, extra: 0, needsPosition: true, maxPosition: null },
    'alcohol': { suffix: 'ol', hydrogens: 2, extra: 1, needsPosition: true, maxPosition: null },
    'aldehyde': { suffix: 'al', hydrogens: 0, extra: 1, needsPosition: false, maxPosition: 1 },
    'ketone': { suffix: 'one', hydrogens: 0, extra: 1, needsPosition: true, maxPosition: null },
    'carboxylic acid': { suffix: 'oic acid', hydrogens: 0, extra: 2, needsPosition: false, maxPosition: 1 },
    'amine': { suffix: 'amine', hydrogens: 3, extra: 0, nitrogen: 1, needsPosition: true, maxPosition: null }
  };

  function whole(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n !== Math.round(n)) throw new Error(name + ' لازم يكون عدد صحيح');
    return n;
  }
  function carbons(v) {
    var n = whole(v, 'عدد ذرات الكربون');
    if (n < 1) throw new Error('عدد ذرات الكربون لازم يكون 1 على الأقل');
    if (n > 10) throw new Error('الجدول بيغطي 10 ذرات كربون على الأكثر');
    return n;
  }
  function family(name) {
    var key = String(name === undefined || name === null ? '' : name).trim();
    if (!(key in FAMILIES)) throw new Error('العائلة "' + key + '" مش في الجدول');
    return { key: key, rules: FAMILIES[key] };
  }

  function rootWord(n) { return ROOTS[n - 1]; }

  // How many of each atom the molecule has.
  function atoms(carbonCount, familyName) {
    var n = carbons(carbonCount);
    var f = family(familyName);
    var h = 2 * n + f.rules.hydrogens;
    var out = { C: n, H: h };
    if (f.rules.extra) out.O = f.rules.extra;
    if (f.rules.nitrogen) out.N = f.rules.nitrogen;
    return out;
  }

  // A symbol with its count, and no number when there is only one of it: CH4, not C1H4.
  function part(symbol, count) {
    return symbol + (count === 1 ? '' : String(count));
  }

  // The molecular formula, in the order carbon, hydrogen, then the rest.
  function formula(carbonCount, familyName) {
    var a = atoms(carbonCount, familyName);
    return part('C', a.C) + part('H', a.H) + (a.O ? part('O', a.O) : '') + (a.N ? part('N', a.N) : '');
  }

  function molarMass(carbonCount, familyName) {
    var a = atoms(carbonCount, familyName);
    var total = 0;
    for (var k in a) if (Object.prototype.hasOwnProperty.call(a, k)) total += a[k] * ATOMS[k];
    return Math.round(total * 1e6) / 1e6;
  }

  // The position check: an alkene needs a double bond that fits, a ketone needs a carbon on each side.
  function checkPosition(n, f, position) {
    if (!f.rules.needsPosition) {
      if (position !== undefined && position !== null && position !== '' && Number(position) !== 1) {
        throw new Error('العائلة دي الرقم فيها بيبقى 1 دايماً، فمفيش موضع تاني');
      }
      return 1;
    }
    var p = whole(position === undefined || position === null || position === '' ? 1 : position, 'الموضع');
    if (p < 1) throw new Error('الموضع لازم يكون 1 على الأقل');
    if (f.key === 'ketone') {
      if (n < 3) throw new Error('الكيتون محتاج 3 ذرات كربون على الأقل');
      if (p < 2 || p > n - 1) throw new Error('موضع الكيتون لازم يكون بين 2 و ' + (n - 1));
    } else {
      if (p > n - 1 && n > 1) throw new Error('الموضع ' + p + ' مش موجود في سلسلة فيها ' + n + ' ذرات كربون');
      if (n === 1 && p > 1) throw new Error('مفيش موضع ' + p + ' في ذرة كربون واحدة');
    }
    return p;
  }

  // The IUPAC name: butane, but-1-ene, butan-1-ol, butanal, pentan-2-one, propanoic acid.
  function iupacName(carbonCount, familyName, position) {
    var n = carbons(carbonCount);
    var f = family(familyName);
    var p = checkPosition(n, f, position);
    var base = rootWord(n);
    if (!f.rules.needsPosition) {
      if (f.key === 'aldehyde') return base + 'an' + 'al';
      if (f.key === 'carboxylic acid') return base + 'an' + 'oic acid';
      return base + f.rules.suffix;
    }
    // but-1-ene and but-1-yne drop the "an", while butan-1-ol and pentan-2-one keep it
    var stem = (f.key === 'alkene' || f.key === 'alkyne') ? base : base + 'an';
    return stem + '-' + p + '-' + f.rules.suffix;
  }

  var api = {
    ROOTS: ROOTS,
    FAMILIES: Object.keys(FAMILIES),
    atoms: atoms,
    formula: formula,
    molarMass: molarMass,
    iupacName: iupacName
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.OrganicNomenclature = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);