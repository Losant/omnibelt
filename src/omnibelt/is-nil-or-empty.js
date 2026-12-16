import { either, isNil, isEmpty } from 'ramda';

/**
 * Checks if a value is null, undefined, an empty string, an empty object, an empty array.
 *
 * @func
 * @memberof module:omnibelt
 * @name isNilOrEmpty
 * @see R.isNil
 * @see R.isEmpty
 *
 * @signature * -> Boolean
 *
 * @example
 *   isNilOrEmpty(null);      // => true
 *   isNilOrEmpty(undefined); // => true
 *   isNilOrEmpty('');        // => true
 *   isNilOrEmpty([]);        // => true
 *   isNilOrEmpty({});        // => true
 *   isNilOrEmpty('hello');   // => false
 *   isNilOrEmpty([1, 2]);    // => false
 */
const isNilOrEmpty = either(isNil, isEmpty);

export default isNilOrEmpty;
