import { map, apply } from 'ramda';

import { testHarnessUnary } from '../../test/utils.js';
import isNotEmpty from './is-not-empty.js';

const cases = [
  ['', false],
  ['foo', true]
];

map(
  apply(testHarnessUnary(isNotEmpty))
)(cases);
