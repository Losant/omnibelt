import { __, curry, gt, lt, both } from 'ramda';

/**
 * Predicate that checks whether a numeric value falls strictly between `start` and `end`
 * (exclusive: `start < value < end`).
 *
 * @func
 * @memberof module:omnibelt
 * @name within
 * @signature Number -> Number -> Number -> Boolean
 *
 * @example
 *   within(5, 15, 10);   // => true
 *   within(5, 15, 14.5); // => true
 *   within(5, 15, 5);    // => false
 *   within(5, 15, 15);   // => false
 */
const within = curry(
  (start, end, value) =>
    both(
      gt(__, start),
      lt(__, end)
    )(value)
);

export default within;
