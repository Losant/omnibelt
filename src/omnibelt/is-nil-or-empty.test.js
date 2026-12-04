import { map, apply } from 'ramda';

import { testHarnessUnary } from '../../test/utils.js';
import isNilOrEmpty from './is-nil-or-empty.js';

const cases = [
  ['', true],
  [null, true],
  [undefined, true],
  ['foo', false]
];

map(
  apply(testHarnessUnary(isNilOrEmpty))
)(cases);
