import { curry, reduce } from 'ramda';

/**
 * Maps an array by the given transform, but only the transformed values that pass the given
 * predicate are included in the resulting array.
 *
 * @func
 * @memberof module:omnibelt
 * @name mapFilter
 * @signature Predicate -> xf -> [*] -> [*]
 *
 * @example
 *   const isGtTen = (n) => n > 10;
 *   const double = (n) => n * 2;
 *   mapFilter(isGtTen, double, [3, 6, 2]); // => [12]
 */
const mapFilter = curry((predicate, transform, data) => {
  return reduce((accumulator, value) => {
    value = transform(value);
    if (predicate(value)) { accumulator.push(value); }
    return accumulator;
  }, [], data);
});

export default mapFilter;
