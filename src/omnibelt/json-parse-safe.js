import { pipe } from 'ramda';

import list from './list.js';
import tryCatchSafe from './try-catch-safe.js';

/**
 * A safe version of `JSON.parse` that returns an [error, result] tuple instead
 * of throwing an error.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name jsonParseSafe
 * @signature * -> Array<?SyntaxError, *>
 *
 * @example
 *   const [error1, result1] = jsonParseSafe('{ "foo": "bar" }'); // => [null, { foo: 'bar' }]
 *   const [error2, result2] = jsonParseSafe('{'); // => [SyntaxError, null]
 */
const jsonParseSafe = pipe(
  list,
  tryCatchSafe(JSON.parse)
);

export default jsonParseSafe;
