import { pipe, curry, path, map, apply, equals } from 'ramda';

/**
 * Takes a path to check and two objects and checks if the value at that path
 * is equal for both objects.
 *
 * @func
 * @memberof module:omnibelt
 * @name eqPaths
 * @signature Array<String> -> Object -> Object -> Boolean
 *
 * @example
 *   const obj1 = { a: { b: 1 } };
 *   const obj2 = { a: { b: 1 } };
 *   const obj3 = { a: { b: 2 } };
 *   eqPaths(['a', 'b'], obj1, obj2); // => true
 *   eqPaths(['a', 'b'], obj1, obj3); // => false
 */
const eqPaths = curry((pathToCheck, a, b) =>
  pipe(
    map(path(pathToCheck)),
    apply(equals)
  )([a, b])
);

export default eqPaths;
