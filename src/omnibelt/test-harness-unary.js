// TODO: REMOVE THIS! This has been deprecated!
//       See `test-harness` for its successor (and `test-cases`)
//       The upgrade path is to incrementally update tests that use this
// TODO: https://github.com/Losant/omnibelt/issues/39
// TODO: https://github.com/Losant/omnibelt/issues/40

import { curry, map, pipe } from 'ramda';
import format from './format.js';
import stringify from './stringify.js';

/**
 * Unary test harness that executes an assertion against a function with a single argument.
 * (Deprecated: use `testHarness` instead).
 *
 * @func
 * @memberof module:omnibelt
 * @name testHarnessUnary
 * @signature Expect -> Function -> * -> * -> void
 *
 * @example
 *   describe('toUpper', () => {
 *     testHarnessUnary(expect, toUpper, 'hello', 'HELLO');
 *   });
 */
const testHarnessUnary = curry((expect, func, subj, expected) => {
  it(
    pipe(
      map(stringify),
      format('{subj} ==> {expected}')
    )({ subj, expected }),
    () => expect(func(subj)).toEqual(expected)
  );
});

export default testHarnessUnary;
