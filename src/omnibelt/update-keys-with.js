import { curry, prop, propOr, reduce, keys } from 'ramda';

/**
 * Updates the keys for an object using the provided function and a map of
 * { oldKey: newKey }. The type of newKey will depend on which function is
 * passed as the first argument (i.e. if you use `assoc` it will expect a
 * string, if you use `assocPath` it will expect an array, etc.)
 *
 * @func
 * @memberof module:omnibelt
 * @name updateKeysWith
 * @signature (String | [String], *, { a: * } -> { b: * }) -> { a: String | [String] } -> { b: * }
 *
 * @example
 *   updateKeysWith(assoc, { old: 'new' }, { old: 1 });
 *   // => { new: 1 }
 *   updateKeysWith(assocPath, { old: ['a', 'b'] }, { old: 1 });
 *   // => { a: { b: 1 } }
 */
const updateKeysWith = curry((fn, evolveKeysMap, obj) => {
  const reducer = (acc, key) => {
    const newKey = propOr(key, key, evolveKeysMap);
    const newValue = prop(key, obj);

    return fn(newKey, newValue, acc);
  };

  return reduce(reducer, {}, keys(obj));
});

export default updateKeysWith;
