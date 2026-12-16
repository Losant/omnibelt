import { curry, compose, prop } from 'ramda';

import defaultToStrict from './default-to-strict.js';

/**
 * If the given object has a populated string at the specified key, returns that value;
 * otherwise returns the default value.
 *
 * @func
 * @memberof module:omnibelt
 * @name propOrStrict
 * @signature * a -> String -> Object -> a|*
 *
 * @example
 *   propOrStrict('default', 'name', { name: 'Alice' }); // => 'Alice'
 *   propOrStrict('default', 'name', { name: '' });      // => 'default'
 *   propOrStrict('default', 'name', {});                // => 'default'
 */
const propOrStrict = curry((def, key, data) =>
  compose(
    defaultToStrict(def),
    prop(key)
  )(data)
);

export default propOrStrict;
