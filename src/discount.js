/**
 * Discounts a price in whole cents by a whole percent, rounded down.
 * Example: applyDiscount(1250, 10) returns 1125.
 * @param {number} cents the price in whole cents, a whole number >= 0
 * @param {number} percent the discount in whole percent, a whole number from 0 to 100
 * @returns {number} the discounted price in whole cents, rounded down
 * @throws {RangeError} if cents is not a whole number >= 0 or percent is not a whole number from 0 to 100
 */
export function applyDiscount(cents, percent) {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new RangeError('cents must be a whole number of cents >= 0');
  }
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) {
    throw new RangeError('percent must be a whole number from 0 to 100');
  }
  return Math.floor((cents * (100 - percent)) / 100);
}