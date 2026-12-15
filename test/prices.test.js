import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice } from '../src/prices.js';

test('formatPrice shows the euros and the cents', () => {
  assert.equal(formatPrice(1250), '12.50');
});

test('formatPrice pads the cents below 10 with a zero', () => {
  assert.equal(formatPrice(1205), '12.05');
});

test('formatPrice shows two zeros for no cents', () => {
  assert.equal(formatPrice(1200), '12.00');
});
