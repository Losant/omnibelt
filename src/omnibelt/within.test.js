import { map, apply } from 'ramda';

import { testHarnessUnary } from '../../test/utils.js';
import within from './within.js';

const withinRange = within(5, 15);

const cases = [
  [10, true],
  [14.5, true],
  [5, false],
  [15, false]
];

map(
  apply(testHarnessUnary(withinRange))
)(cases);
