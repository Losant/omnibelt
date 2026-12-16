import { complement, isEmpty } from 'ramda';

/**
 * Returns true if value is non-empty.
 *
 * @func
 * @memberof module:omnibelt
 * @name isNotEmpty
 * @signature * -> Boolean
 *
 * @example
 *   isNotEmpty('');       // => false
 *   isNotEmpty([]);       // => false
 *   isNotEmpty({});       // => false
 *   isNotEmpty('hello');  // => true
 *   isNotEmpty([1]);      // => true
 *   isNotEmpty({ a: 1 }); // => true
 */
const isNotEmpty = complement(isEmpty);

export default isNotEmpty;
