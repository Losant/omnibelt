import { curry, reduce } from 'ramda';

/**
 * Maps an array by the given transform, but only values that pass the given predicate
 * are transformed and included in the resulting array.
 *
 * @func
 * @memberof module:omnibelt
 * @name filterMap
 * @signature Predicate -> xf -> [*] -> [*]
 *
 * @example
 *   const isEven = (n) => n % 2 === 0;
 *   const double = (n) => n * 2;
 *   filterMap(isEven, double, [1, 2, 3, 4]); // => [4, 8]
 */
const filterMap = curry((predicate, transform, data) => {
  return reduce((accumulator, value) => {
    if (predicate(value)) {
      accumulator.push(transform(value));
    }
    return accumulator;
  }, [], data);
});

export default filterMap;
