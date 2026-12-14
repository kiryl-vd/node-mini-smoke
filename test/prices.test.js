import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyDiscount, formatPrice } from '../src/prices.js';

test('formatPrice shows the euros and the cents', () => {
  assert.equal(formatPrice(1250), '12.50');
});

test('applyDiscount lowers a price by ten percent', () => {
  assert.equal(applyDiscount(1250, 10), 1125);
});

test('applyDiscount rounds the result down to whole cents', () => {
  assert.equal(applyDiscount(199, 10), 179);
  assert.equal(applyDiscount(99, 33), 66);
});

test('applyDiscount returns the price unchanged when the percent is 0', () => {
  assert.equal(applyDiscount(1250, 0), 1250);
});

test('applyDiscount returns 0 when the percent is 100', () => {
  assert.equal(applyDiscount(1250, 100), 0);
});

test('applyDiscount throws a RangeError when the percent is below 0', () => {
  assert.throws(() => applyDiscount(1000, -1), RangeError);
});

test('applyDiscount throws a RangeError when the percent is above 100', () => {
  assert.throws(() => applyDiscount(1000, 101), RangeError);
});

test('applyDiscount throws a RangeError when the percent is not a whole number', () => {
  assert.throws(() => applyDiscount(1000, 12.5), RangeError);
  assert.throws(() => applyDiscount(1000, NaN), RangeError);
  assert.throws(() => applyDiscount(1000, Infinity), RangeError);
  assert.throws(() => applyDiscount(1000, '50'), RangeError);
});

test('applyDiscount throws a RangeError when the cents are below 0', () => {
  assert.throws(() => applyDiscount(-500, 10), RangeError);
});

test('applyDiscount throws a RangeError when the cents are not a whole number', () => {
  assert.throws(() => applyDiscount(199.5, 10), RangeError);
  assert.throws(() => applyDiscount(NaN, 10), RangeError);
});
