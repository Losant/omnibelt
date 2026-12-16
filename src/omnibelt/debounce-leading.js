import debounce from './debounce.js';

/**
 * Creates a debounced function which is called on the leading edge of the wait timeout.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name debounceLeading
 * @signature Number -> Function -> Function
 *
 * @example
 *   debounceLeading(200, () => {});
 */

const debounceLeading = debounce({ trailing: false, leading: true });

export default debounceLeading;
