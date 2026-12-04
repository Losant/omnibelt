import throttle from './throttle.js';

/**
 * Creates a throttled function which is called on the leading edge of the wait timeout.
 * Disables execution on the trailing edge.
 *
 * @func
 * @memberof module:omnibelt
 * @name throttleLeading
 * @signature Number -> Function -> Function
 *
 * @example
 *   throttleLeading(200, () => {});
 */
const throttleLeading = throttle({ trailing: false });

export default throttleLeading;
