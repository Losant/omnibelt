import { curry, unless, endsWith, concat, flip } from 'ramda';

/**
 * Ensures a string / array value ends with the specified suffix. If not, the
 * suffix is appended to the value.
 *
 * @func
 * @memberof module:omnibelt
 * @name ensureEndsWith
 * @signature String|Array -> String|Array -> String|Array
 *
 * @example
 *   ensureEndsWith('/', 'path/to');    // => 'path/to/'
 *   ensureEndsWith('/', 'path/to/');   // => 'path/to/'
 *   ensureEndsWith(['c'], ['a', 'b']); // => ['a', 'b', 'c']
 */
const ensureEndsWith = curry((suffix, currentValue) =>
  unless(
    endsWith(suffix),
    flip(concat)(suffix)
  )(currentValue)
);

export default ensureEndsWith;
