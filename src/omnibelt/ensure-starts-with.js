import { curry, unless, startsWith, concat } from 'ramda';

/**
 * Ensures a string / array value starts with the specified prefix. If not, the
 * prefix is prepended to the value.
 *
 * @func
 * @memberof module:omnibelt
 * @name ensureStartsWith
 * @signature String|Array -> String|Array -> String|Array
 *
 * @example
 *   ensureStartsWith('/', 'path/to');    // => '/path/to'
 *   ensureStartsWith('/', '/path/to');   // => '/path/to'
 *   ensureStartsWith(['a'], ['b', 'c']); // => ['a', 'b', 'c']
 */
const ensureStartsWith = curry((prefix, currentValue) =>
  unless(
    startsWith(prefix),
    concat(prefix)
  )(currentValue)
);

export default ensureStartsWith;
