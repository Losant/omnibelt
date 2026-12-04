import { testHarness } from '../../test/utils.js';
import isNilOrEmpty from './is-nil-or-empty.js';

const cases = [
  ['', true],
  [null, true],
  [undefined, true],
  ['foo', false]
];

cases.forEach(([input, expected]) => {
  testHarness(isNilOrEmpty, [input], expected);
});
