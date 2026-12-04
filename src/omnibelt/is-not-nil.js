import { complement, isNil } from 'ramda';

/**
 * Takes a value and returns true if the value is neither null nor undefined;
 * returns false if not.
 *
 * @func
 * @memberof module:omnibelt
 * @name isNotNil
 * @signature * -> Boolean
 *
 * @example
 *   isNotNil(null);      // => false
 *   isNotNil(undefined); // => false
 *   isNotNil(0);         // => true
 *   isNotNil('');        // => true
 *   isNotNil(false);     // => true
 */
const isNotNil = complement(isNil);

export default isNotNil;
