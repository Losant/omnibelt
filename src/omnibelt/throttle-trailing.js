import throttle from './throttle.js';

/**
 * Creates a throttled function which is called on the trailing edge of the wait timeout.
 * Disables execution on the leading edge.
 *
 * @func
 * @memberof module:omnibelt
 * @name throttleTrailing
 * @signature Number -> Function -> Function
 *
 * @example
 *   throttleTrailing(200, () => {});
 */
const throttleTrailing = throttle({ leading: false });

export default throttleTrailing;
