import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const N = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("naming the straight alkanes", () => {
  assert.equal(N.iupacName(1, "alkane"), "methane");
  assert.equal(N.iupacName(2, "alkane"), "ethane");
  assert.equal(N.iupacName(4, "alkane"), "butane");
  assert.equal(N.iupacName(10, "alkane"), "decane");
  assert.throws(() => N.iupacName(0, "alkane"), /1 على الأقل/);
  assert.throws(() => N.iupacName(11, "alkane"), /10 ذرات كربون/);
  assert.throws(() => N.iupacName(4, "ester"), /مش في الجدول/);
});

test("naming with a position", () => {
  assert.equal(N.iupacName(4, "alkene", 1), "but-1-ene");
  assert.equal(N.iupacName(4, "alkyne", 2), "but-2-yne");
  assert.equal(N.iupacName(3, "alcohol", 1), "propan-1-ol");
  assert.equal(N.iupacName(5, "ketone", 2), "pentan-2-one");
  assert.equal(N.iupacName(2, "amine", 1), "ethan-1-amine");
  assert.throws(() => N.iupacName(4, "alkene", 4), /مش موجود/);
  assert.throws(() => N.iupacName(2, "ketone", 1), /3 ذرات كربون/);
  assert.throws(() => N.iupacName(5, "ketone", 5), /بين 2 و 4/);
});

test("the families that take a fixed position", () => {
  assert.equal(N.iupacName(4, "aldehyde"), "butanal");
  assert.equal(N.iupacName(3, "carboxylic acid"), "propanoic acid");
  assert.throws(() => N.iupacName(4, "aldehyde", 2), /الرقم فيها بيبقى 1/);
});

test("the molecular formula of each family", () => {
  assert.equal(N.formula(4, "alkane"), "C4H10");
  assert.equal(N.formula(4, "alkene"), "C4H8");
  assert.equal(N.formula(2, "alkyne"), "C2H2");
  assert.equal(N.formula(2, "alcohol"), "C2H6O");
  assert.equal(N.formula(3, "ketone"), "C3H6O");
  assert.equal(N.formula(2, "carboxylic acid"), "C2H4O2");
  assert.equal(N.formula(2, "amine"), "C2H7N");
  assert.equal(N.formula(1, "alkane"), "CH4", "methane, with no 1 written in");
  assert.equal(N.formula(2, "aldehyde"), "C2H4O", "and a single oxygen carries no number either");
});

test("the molar mass from the formula", () => {
  close(N.molarMass(4, "alkane"), 58, 1e-9, "butane");
  close(N.molarMass(2, "alcohol"), 46, 1e-9, "ethanol");
  close(N.molarMass(2, "carboxylic acid"), 60, 1e-9, "ethanoic acid");
  close(N.molarMass(1, "alkane"), 16, 1e-9, "methane");
  close(N.molarMass(2, "amine"), 45, 1e-9, "ethylamine");
});

test("the atoms behind the formula", () => {
  assert.deepEqual(N.atoms(3, "alkane"), { C: 3, H: 8 });
  assert.deepEqual(N.atoms(2, "aldehyde"), { C: 2, H: 4, O: 1 });
  assert.deepEqual(N.atoms(2, "amine"), { C: 2, H: 7, N: 1 });
  assert.equal(N.ROOTS.length, 10);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.OrganicNomenclature, "object", "the page calls this name");
  assert.equal(context.OrganicNomenclature.formula(2, "alcohol"), "C2H6O");
  assert.equal(context.OrganicNomenclature.iupacName(4, "alkene", 1), "but-1-ene");
});