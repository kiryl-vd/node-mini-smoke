/**
 * Formats a price in cents as text, for example 1250 gives "12.50".
 * @param {number} cents the price in cents
 * @returns {string} the price with a decimal point
 */
export function formatPrice(cents) {
  return `${Math.floor(cents / 100)}.${cents % 100}`;
}

/**
 * Sums a list of whole non-negative prices in cents.
 * @param {number[]} list the prices in cents
 * @returns {number} the sum of the prices in cents
 */
export function sumPrices(list) {
  if (!Array.isArray(list)) {
    throw new TypeError('sumPrices: list must be an array');
  }
  let total = 0;
  for (const price of list) {
    if (!Number.isInteger(price) || price < 0) {
      throw new RangeError(`sumPrices: price must be a whole number >= 0, got ${price}`);
    }
    total += price;
  }
  return total;
}
