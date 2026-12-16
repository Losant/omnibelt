import { flip, includes } from 'ramda';

/**
 * Predicate that checks to see if a value exists in an array.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name equalsAny
 * @signature Array<* a> -> a -> Boolean
 *
 * @example
 * equalsAny([1, 2, 3], 2); // => true
 * equalsAny(['a', 'b', 'c'], 2); // => false
 */
const equalsAny = flip(includes);

export default equalsAny;
