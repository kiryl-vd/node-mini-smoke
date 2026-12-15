import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyDiscount } from '../src/discount.js';

test('applyDiscount discounts 10 percent of 1250 cents', () => {
  assert.equal(applyDiscount(1250, 10), 1125);
});

test('applyDiscount rounds the result down to whole cents', () => {
  assert.equal(applyDiscount(199, 10), 179);
});

test('applyDiscount handles the range boundaries', () => {
  assert.equal(applyDiscount(0, 0), 0);
  assert.equal(applyDiscount(1000, 0), 1000);
  assert.equal(applyDiscount(1000, 100), 0);
});

test('applyDiscount rejects invalid cents', () => {
  assert.throws(() => applyDiscount(-1, 10), RangeError);
  assert.throws(() => applyDiscount(10.5, 10), RangeError);
});

test('applyDiscount rejects invalid percent', () => {
  assert.throws(() => applyDiscount(1000, -1), RangeError);
  assert.throws(() => applyDiscount(1000, 101), RangeError);
  assert.throws(() => applyDiscount(1000, 10.5), RangeError);
});