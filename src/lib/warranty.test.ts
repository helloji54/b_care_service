import test from "node:test";
import assert from "node:assert/strict";
import { warrantyLabel } from "../data/parts.ts";

test("warrantyLabel: empty when no warranty", () => {
  assert.equal(warrantyLabel(undefined), "");
  assert.equal(warrantyLabel({ value: 0, unit: "month" }), "");
});
test("warrantyLabel: months and years, singular/plural", () => {
  assert.equal(warrantyLabel({ value: 6, unit: "month" }), "6 months");
  assert.equal(warrantyLabel({ value: 1, unit: "year" }), "1 year");
  assert.equal(warrantyLabel({ value: 2, unit: "year" }), "2 years");
});
