// TODO: Write tests for this?
// TODO: Write README entry for this?
// TODO: https://github.com/Losant/omnibelt/issues/40
// NOTE: See `tap` or `count` tests for example usage.

import { curry, map, apply } from 'ramda';

import testHarness from './test-harness.js';

// testCases :: Expect -> Function -> [[[*], *]]
/**
 * Runs a function against an array of test cases using Jest's `expect` and `it`.
 *
 * @func
 * @memberof module:omnibelt
 * @name testCases
 * @signature Expect -> Function -> [[[*], *]] -> void
 *
 * @example
 *   describe('add', () => {
 *     testCases(expect, add, [
 *       [[1, 2], 3],
 *       [[0, 0], 0],
 *       [[-1, 1], 0]
 *     ]);
 *   });
 */
const testCases = curry((expect, fn, cases) => {
  map(
    apply(testHarness(expect, fn))
  )(cases);
});

export default testCases;
