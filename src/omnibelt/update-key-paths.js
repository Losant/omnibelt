import { pipe, assocPath, adjust, apply } from 'ramda';

import list from './list.js';
import ensureArray from './ensure-array.js';
import updateKeysWith from './update-keys-with.js';

/**
 * Updates the key paths for a given object according to the provided map of
 * { oldKey: newKey } where `newKey` is an array. Any keys that aren't included
 * in the map will be passed through unchanged.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name updateKeyPaths
 * @signature { a: [String] } -> { a: * } -> { b: * }
 *
 * @example
 *   updateKeyPaths({ foo: ['params', 'bar'] }, { foo: 1 }); // => { params: { bar: 1 } }
 */
const updateKeyPaths = updateKeysWith(pipe(
  list,
  adjust(0, ensureArray),
  apply(assocPath)
));

export default updateKeyPaths;
