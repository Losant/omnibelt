import { testHarness } from '../../test/utils.js';
import ensureStartsWith from './ensure-starts-with.js';

const cases = [
  ['foo', 'foo-bar', 'foo-bar'],
  ['foo', 'bar', 'foobar'],
  [[1], [1, 2, 3], [1, 2, 3]],
  [[1], [2, 3], [1, 2, 3]],
  [[1, 2], [3], [1, 2, 3]]
];

cases.forEach(([prefix, val, expected]) => {
  testHarness(ensureStartsWith, [prefix, val], expected);
});
