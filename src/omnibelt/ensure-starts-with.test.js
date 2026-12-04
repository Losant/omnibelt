import { pipe, map, apply, adjust } from 'ramda';

import { testHarnessUnary } from '../../test/utils.js';
import ensureStartsWith from './ensure-starts-with.js';

const cases = [
  ['foo', 'foo-bar', 'foo-bar'],
  ['foo', 'bar', 'foobar'],
  [[1], [1, 2, 3], [1, 2, 3]],
  [[1], [2, 3], [1, 2, 3]],
  [[1, 2], [3], [1, 2, 3]]
];

const testHarnessAdapter = pipe(
  adjust(0, ensureStartsWith),
  apply(testHarnessUnary)
);

map(testHarnessAdapter)(cases);
