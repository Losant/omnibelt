// TODO: Write tests for this?
// TODO: Write README entry for this?
// TODO: https://github.com/Losant/omnibelt/issues/40
// NOTE: See `string-to-boolean` tests for example usage.

import { curry, compose, evolve, map } from 'ramda';

import format from './format.js';
import stringify from './stringify.js';

const testCaseToString = compose(
  format('({args}) => {expected}'),
  evolve({
    args: map(stringify),
    expected: stringify
  })
);

// testHarness :: Expect -> Function -> [*] -> *
/**
 * Test harness that executes a Jest assertion against a function with given arguments and expected result.
 *
 * @func
 * @memberof module:omnibelt
 * @name testHarness
 * @signature Expect -> Function -> [*] -> * -> void
 *
 * @example
 *   describe('multiply', () => {
 *     testHarness(expect, multiply, [2, 3], 6);
 *   });
 */
const testHarness = curry((expect, fn, args, expected) => {
  it(
    testCaseToString({ args, expected }),
    () => expect(fn(...args)).toEqual(expected)
  );
});

export default testHarness;
