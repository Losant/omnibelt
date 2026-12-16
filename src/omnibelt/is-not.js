import { complement, is } from 'ramda';

/**
 * Checks if a value is not of a certain type (i.e. the opposite of `is`).
 *
 * @func
 * @memberof module:omnibelt
 * @name isNot
 * @signature * type -> * value -> Boolean
 *
 * @example
 *   isNot(String, 123);      // => true
 *   isNot(String, 'hello');  // => false
 *   isNot(Array, { a: 1 });  // => true
 */
const isNot = complement(is);

export default isNot;
