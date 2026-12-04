import { testHarness } from '../../test/utils.js';
import updateKeys from './update-keys.js';

const updateFooKey = updateKeys({ foo: 'bar' });

const cases = [
  [{ foo: 1 }, { bar: 1 }]
];

cases.forEach(([input, expected]) => {
  testHarness(updateFooKey, [input], expected);
});
