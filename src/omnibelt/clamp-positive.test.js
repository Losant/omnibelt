import { testHarness } from '../../test/utils.js';
import clampPositive from './clamp-positive.js';

const cases = [
  [-1, 0],
  [0, 0],
  [20, 20],
  [-Infinity, 0],
  [Infinity, Infinity],
  [NaN, NaN],
  ['1', '1'],
  ['-1', 0],
  ['foo', 'foo']
];

cases.forEach(([input, expected]) => {
  testHarness(clampPositive, [input], expected);
});
