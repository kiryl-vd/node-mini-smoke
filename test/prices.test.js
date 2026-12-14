import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice, sumPrices } from '../src/prices.js';

test('formatPrice shows the euros and the cents', () => {
  assert.equal(formatPrice(1250), '12.50');
});

test('sumPrices sums valid prices', () => {
  assert.equal(sumPrices([1250, 750]), 2000);
});

test('sumPrices returns 0 for the empty list', () => {
  assert.equal(sumPrices([]), 0);
});

test('sumPrices sums a list containing 0', () => {
  assert.equal(sumPrices([0, 5, 100]), 105);
});

test('sumPrices throws a RangeError for a negative price', () => {
  assert.throws(() => sumPrices([-1]), RangeError);
});

test('sumPrices throws a RangeError for a non-whole price', () => {
  assert.throws(() => sumPrices([1.5]), RangeError);
});

test('sumPrices throws a TypeError for a non-array argument', () => {
  assert.throws(() => sumPrices(null), TypeError);
  assert.throws(() => sumPrices(undefined), TypeError);
  assert.throws(() => sumPrices(5), TypeError);
});
