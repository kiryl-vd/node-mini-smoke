import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice } from '../src/prices.js';

test('formatPrice shows the euros and the cents', () => {
  assert.equal(formatPrice(1250), '12.50');
});

test('formatPrice throws a RangeError for a value that is not whole cents', () => {
  assert.throws(() => formatPrice(12.5), RangeError);
});

test('formatPrice names the bad value in the RangeError message', () => {
  assert.throws(() => formatPrice(12.5), { message: /12\.5/ });
});

test('formatPrice throws a RangeError for NaN', () => {
  assert.throws(() => formatPrice(NaN), RangeError);
});

test('formatPrice throws a RangeError for Infinity and -Infinity', () => {
  assert.throws(() => formatPrice(Infinity), RangeError);
  assert.throws(() => formatPrice(-Infinity), RangeError);
});

test('formatPrice returns 12.5 for 1205 cents without zero-padding', () => {
  assert.equal(formatPrice(1205), '12.5');
});

test('formatPrice throws a RangeError for non-number values', () => {
  assert.throws(() => formatPrice(null), RangeError);
  assert.throws(() => formatPrice('12.5'), RangeError);
});
