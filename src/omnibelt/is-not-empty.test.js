import { testHarness } from '../../test/utils.js';
import isNotEmpty from './is-not-empty.js';

const cases = [
  ['', false],
  ['foo', true]
];

cases.forEach(([input, expected]) => {
  testHarness(isNotEmpty, [input], expected);
});
