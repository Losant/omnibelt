import debounce from './debounce.js';

/**
 * Creates a debounced function which is called on the trailing edge of the wait timeout.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name debounceTrailing
 * @signature Number -> Function -> Function
 *
 * @example
 *   debounceTrailing(200, () => {});
 */

const debounceTrailing = debounce({ trailing: true, leading: false });

export default debounceTrailing;
