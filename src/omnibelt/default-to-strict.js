import { curry, when, either, isNil, complement, always } from 'ramda';

import isPopulatedString from './is-populated-string.js';

/**
 * Returns the provided value if it is a populated (non-empty) string;
 * otherwise returns the default value.
 *
 * @func
 * @memberof module:omnibelt
 * @name defaultToStrict
 * @signature * a -> * b -> a|b
 *
 * @example
 *   defaultToStrict('default', 'hello'); // => 'hello'
 *   defaultToStrict('default', '');      // => 'default'
 *   defaultToStrict('default', null);    // => 'default'
 *   defaultToStrict('default', 123);     // => 'default'
 */
const defaultToStrict = curry((def, val) =>
  when(
    either(isNil, complement(isPopulatedString)),
    always(def)
  )(val)
);

export default defaultToStrict;
