import { testHarness } from '../../test/utils.js';
import isNotNil from './is-not-nil.js';

const cases = [
  [null, false],
  [undefined, false],
  [0, true],
  [true, true],
  [false, true],
  ['', true],
  ['foo', true]
];

cases.forEach(([input, expected]) => {
  testHarness(isNotNil, [input], expected);
});
