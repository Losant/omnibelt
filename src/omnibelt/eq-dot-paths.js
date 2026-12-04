import { pipe, curry, map, apply, equals } from 'ramda';

import dotPath from './dot-path.js';

/**
 * Compares two objects to see if the value at a dot-separated path is equal between
 * them using deep equality.
 *
 * @func
 * @memberof module:omnibelt
 * @name eqDotPaths
 * @signature String -> Object -> Object -> Boolean
 *
 * @example
 *   eqDotPaths('foo', { foo: 1 }, { foo: 1 }); // => true
 *   eqDotPaths('foo', { foo: 1 }, { foo: 2 }); // => false
 *   eqDotPaths('a.b', { a: { b: 1 } }, { a: { b: 1 } }); // => true
 *   eqDotPaths('a.b', { a: { b: 1 } }, { a: { b: 2 } }); // => false
 */
const eqDotPaths = curry((stringPath, a, b) =>
  pipe(
    map(dotPath(stringPath)),
    apply(equals)
  )([a, b])
);

export default eqDotPaths;
