import { test } from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppUrl } from "./whatsapp.ts";
import { formatInr } from "./format.ts";
import { getStockStatus } from "./stock.ts";

test("WhatsApp URL uses the country-code number and encodes the message", () => {
  const url = buildWhatsAppUrl("918910400530", "Hi, part: iPhone 14 Pro & more\nPrice: \u20B912,320");
  assert.ok(url.startsWith("https://wa.me/918910400530?text="));
  assert.ok(!url.includes(" "), "spaces must be encoded");
  assert.equal(decodeURIComponent(url.split("?text=")[1]), "Hi, part: iPhone 14 Pro & more\nPrice: \u20B912,320");
});

test("WhatsApp URL strips + and spaces from the number", () => {
  assert.ok(buildWhatsAppUrl("+91 89104 00530", "x").startsWith("https://wa.me/918910400530?"));
});

test("INR formatting uses Indian grouping", () => {
  assert.equal(formatInr(12320), "\u20B912,320");
  assert.equal(formatInr(3230), "\u20B93,230");
  assert.equal(formatInr(1234567), "\u20B912,34,567");
});

test("stock status rules", () => {
  assert.equal(getStockStatus(0, 3), "Out of stock");
  assert.equal(getStockStatus(2, 3), "Low stock");
  assert.equal(getStockStatus(3, 3), "Low stock");
  assert.equal(getStockStatus(4, 3), "In stock");
  assert.throws(() => getStockStatus(-1, 3), RangeError);
});
