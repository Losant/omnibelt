import _debounce from 'lodash/debounce.js';
import { compose, curryN } from 'ramda';
import { flip } from '../lodash/index.js';

/**
 * Creates a debounced function that delays invoking `func` until after `wait`
 * milliseconds have elapsed since the last time the debounced function was invoked.
 * Curried FP wrapper around `lodash.debounce` with flipped argument order: `(options, wait, func)`.
 *
 * @func
 * @memberof module:omnibelt
 * @name debounce
 * @signature Object -> Number -> Function -> Function
 *
 * @example
 *   const debounced = debounce({ leading: true, trailing: false }, 200, fn);
 */
const debounce = compose(curryN(3), flip)(_debounce);

export default debounce;
