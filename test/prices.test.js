import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice } from '../src/prices.js';

test('formatPrice shows the euros and the cents', () => {
  assert.equal(formatPrice(1250), '12.50');
});

test('formatPrice shows a negative price with a single minus sign', () => {
  assert.equal(formatPrice(-1250), '-12.50');
});
