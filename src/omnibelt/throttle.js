import _throttle from 'lodash/throttle.js';
import { compose, curryN } from 'ramda';
import { flip } from '../lodash/index.js';

/**
 * Creates a throttled function that only invokes `func` at most once per every
 * `wait` milliseconds. Curried FP wrapper around `lodash.throttle` with flipped
 * argument order: `(options, wait, func)`.
 *
 * @func
 * @memberof module:omnibelt
 * @name throttle
 * @signature Object -> Number -> Function -> Function
 *
 * @example
 *   const throttled = throttle({ leading: true, trailing: false }, 200, fn);
 */
const throttle = compose(curryN(3), flip)(_throttle);

export default throttle;
