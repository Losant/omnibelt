import { assoc } from 'ramda';

import updateKeysWith from './update-keys-with.js';

/**
 * Updates the key names for a given object according to the provided map of
 * { oldKey: newKey } where `newKey` is a string. Any keys that aren't included
 * in the map will be passed through unchanged.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name updateKeys
 * @signature { a: String } -> { a: * } -> { b: * }
 *
 * @example
 *   updateKeys({ foo: 'bar' }, { foo: 1 }); // => { bar: 1 }
 */
const updateKeys = updateKeysWith(assoc);

export default updateKeys;
