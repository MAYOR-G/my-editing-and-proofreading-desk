import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  calculatePrice,
  getValidTurnaroundOptions,
  validateAutomaticPricing,
} from "../lib/pricing.ts";

for (const [words, days, subtotal] of [
  [1000, 1, 34],
  [1000, 28, 22],
  [3500, 14, 80.5],
  [3500, 28, 77],
  [10000, 7, 250],
  [10000, 14, 240],
  [50000, 28, 1700],
]) {
  const price = calculatePrice(words, "Editing", days);
  assert.equal(price.subtotal, subtotal, `${words} words at ${days} days`);
  assert.equal(price.serviceChargeAmount, Number((subtotal * 0.05).toFixed(2)));
  assert.equal(price.finalTotal, Number((subtotal + price.serviceChargeAmount).toFixed(2)));
  assert.equal(validateAutomaticPricing(words, days).allowed, true);
}

assert.equal(calculatePrice(1, "Editing", 28).subtotal, 10);
assert.equal(calculatePrice(1, "Editing", 28).finalTotal, 10.5);
assert.equal(validateAutomaticPricing(50001, 28).customReviewRequired, true);
assert.equal(validateAutomaticPricing(50000, 28).allowed, true);
assert.equal(validateAutomaticPricing(10000, 1).allowed, false);
assert.equal(getValidTurnaroundOptions(50000).length, 1);
assert.equal(getValidTurnaroundOptions(50001).length, 0);
for (const [service, words, days, subtotal, total] of [
  ["Formatting", 1000, 1, 45.33, 47.6],
  ["Formatting", 3500, 14, 107.34, 112.71],
  ["Translation", 1000, 1, 62.33, 65.45],
  ["Translation", 3500, 14, 147.59, 154.97],
]) {
  const price = calculatePrice(words, service, days);
  assert.equal(price.subtotal, subtotal);
  assert.equal(price.finalTotal, total);
}
const pricingDocument = readFileSync(new URL("../public/pricing.md", import.meta.url), "utf8");
assert.match(pricingDocument, /Automatic Calculator Cap: 50,000 words/);
assert.match(pricingDocument, /10,000-word Master's dissertation chapter[\s\S]*?Editorial subtotal: \$250\.00[\s\S]*?Final verified total: \$262\.50/);
assert.match(pricingDocument, /More than 50,000-word PhD thesis/);
console.log("Pricing regression checks passed.");
