import { map, apply } from 'ramda';

import { testHarnessUnary } from '../../test/utils.js';
import updateKeys from './update-keys.js';

const updateFooKey = updateKeys({ foo: 'bar' });

const cases = [
  [{ foo: 1 }, { bar: 1 }]
];

map(
  apply(testHarnessUnary(updateFooKey))
)(cases);
