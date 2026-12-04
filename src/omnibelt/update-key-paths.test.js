import { map, apply } from 'ramda';

import { testHarnessUnary } from '../../test/utils.js';
import updateKeyPaths from './update-key-paths.js';

const updateFooKeyPath = updateKeyPaths({ foo: ['params', 'bar'] });

const cases = [
  [{ foo: 1 }, { params: { bar: 1 } }]
];

map(
  apply(testHarnessUnary(updateFooKeyPath))
)(cases);
