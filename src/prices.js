/**
 * Formats a price in cents as text, for example 1250 gives "12.50".
 * @param {number} cents the price in cents
 * @returns {string} the price with a decimal point
 */
export function formatPrice(cents) {
  return `${Math.floor(cents / 100)}.${cents % 100}`;
}

/**
 * Lowers a price in cents by a whole percent and returns the discounted price in whole cents.
 * @param {number} cents the price in cents, a whole number >= 0
 * @param {number} percent the discount percent, a whole number from 0 to 100
 * @returns {number} the discounted price in whole cents, rounded down
 * @throws {RangeError} if cents is not a whole number >= 0 or percent is not a whole number from 0 to 100
 */
export function applyDiscount(cents, percent) {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new RangeError('cents must be a whole number greater than or equal to 0');
  }
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) {
    throw new RangeError('percent must be a whole number from 0 to 100');
  }
  return Math.floor((cents * (100 - percent)) / 100);
}
