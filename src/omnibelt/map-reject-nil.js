import isNotNil from './is-not-nil.js';
import mapFilter from './map-filter.js';

/**
 * Maps an array by the given transform, but only the transformed values that are not nil
 * are included in the resulting array.
 *
 * @func
 * @memberof module:omnibelt
 * @name mapRejectNil
 * @signature xf -> [*] -> [*]
 *
 * @example
 *   const getRole = (user) => user.role;
 *   mapRejectNil(getRole, [{ role: 'admin' }, { role: null }, { role: 'user' }]);
 *   // => ['admin', 'user']
 */
const mapRejectNil = mapFilter(isNotNil);

export default mapRejectNil;
