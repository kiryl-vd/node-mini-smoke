/**
 * Formats a price in cents as text, for example 1250 gives "12.50".
 * The input must be an integer number of cents; otherwise the function throws a RangeError.
 * @param {number} cents an integer price in cents
 * @returns {string} the price with a decimal point
 * @throws {RangeError} if cents is not an integer number of cents
 */
export function formatPrice(cents) {
  if (!Number.isInteger(cents)) {
    throw new RangeError(`formatPrice needs a whole number of cents, received ${cents}`);
  }
  return `${Math.floor(cents / 100)}.${cents % 100}`;
}
