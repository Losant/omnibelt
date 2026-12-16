import { testCases } from '../../test/utils.js';
import ensureEndsWith from './ensure-ends-with.js';

testCases(ensureEndsWith, [
  [['foo', 'bar-foo'], 'bar-foo'],
  [['foo', 'bar'], 'barfoo'],
  [[[1], [3, 2, 1]], [3, 2, 1]],
  [[[1], [2, 3]], [2, 3, 1]],
  [[[1, 2], [3]], [3, 1, 2]]
]);
