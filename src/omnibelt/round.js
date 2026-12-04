import _round from 'lodash/round.js';
import { compose, curryN, flip } from 'ramda';

/**
 * Curried FP version of `lodash.round` with precision as the first argument.
 *
 * @func
 * @memberof module:omnibelt
 * @name round
 * @signature Number -> Number -> Number
 * @see lodash.round
 *
 * @example
 *   round(2, 4.006);   // => 4.01
 *   round(2)(4.006);   // => 4.01
 *   round(0, 4.006);   // => 4
 */
const round = compose(flip, curryN(2))(_round);

export default round;
