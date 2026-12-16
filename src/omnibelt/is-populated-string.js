import { is, allPass } from 'ramda';

import isNotEmpty from './is-not-empty.js';

/**
 * Checks if a value is both a string and non-empty.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name isPopulatedString
 * @signature * -> Boolean
 *
 * @example
 *   isPopulatedString('foo');   // true
 *   isPopulatedString('   ');   // true
 *   isPopulatedString('');      // false
 *   isPopulatedString(5);       // false
 *   isPopulatedString(true);    // false
 */
const isPopulatedString = allPass([
  is(String),
  isNotEmpty
]);

export default isPopulatedString;
