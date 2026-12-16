import filterMap from './filter-map.js';
import isNotNil from './is-not-nil.js';

/**
 * Maps an array by the given transform, but only values that are not nil
 * are transformed and included in the resulting array.
 *
 * @func
 * @memberof module:omnibelt
 * @name rejectNilMap
 * @signature xf -> [*] -> [*]
 *
 * @example
 *   const double = (n) => n * 2;
 *   rejectNilMap(double, [1, null, 2, undefined]);
 *   // => [2, 4]
 */
const rejectNilMap = filterMap(isNotNil);

export default rejectNilMap;
