import { testHarness } from '../../test/utils.js';
import isPopulatedString from './is-populated-string.js';

const cases = [
  ['foo', true],
  ['   ', true],
  ['', false],
  [5, false],
  [false, false],
  [{ foo: 'foo' }, false],
  [[ 'foo' ], false]
];

cases.forEach(([input, expected]) => {
  testHarness(isPopulatedString, [input], expected);
});
