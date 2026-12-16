import mergeWith from 'lodash/fp/mergeWith.js';
import { concat, is } from 'ramda';

/**
 * A merge that also handles arrays.
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name mergeWithArrays
 * @signature Object -> Object -> Object
 *
 * @example
 *   mergeWithArrays({
 *     foo: [1, 2, 3],
 *     bar: 'first',
 *     baz: true,
 *   }, {
 *     foo: [4, 5],
 *     bar: 'second',
 *   });
 *   // {
 *   //   foo: [1, 2, 3, 4, 5],
 *   //   bar: 'second',
 *   //   baz: true,
 *   // }
 */
const mergeWithArrays =
  mergeWith(
    (x, y) => {
      if (is(Array, x)) { return concat(x, y); }
      // return `undefined` so `mergeWith` does default
    }
  );

export default mergeWithArrays;
