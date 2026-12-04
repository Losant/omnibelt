import { map, apply } from 'ramda';

import { testHarnessUnary } from '../../test/utils.js';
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

map(
  apply(testHarnessUnary(isPopulatedString))
)(cases);
