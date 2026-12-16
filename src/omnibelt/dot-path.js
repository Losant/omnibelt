import { useWith, identity, path, split } from 'ramda';

/**
 * Gets a prop value using a dot-separated path composed of any combination of prop names
 * and/or array indices.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name dotPath
 * @signature String -> Object -> *
 *
 * @example
 *   dotPath('a.b', { a: { b: 1 } }); // => 1
 *   dotPath('foo', { foo: 'bar' }); // => 'bar'
 *   dotPath('a.0', { a: [1, 2, 3] }); // => 1
 *   dotPath('0', ['foo', 'bar']); // => 'foo'
 *   dotPath('0.0', [[1, 2, 3]]); // => 1
 */
const dotPath = useWith(path, [split('.'), identity]);

export default dotPath;
