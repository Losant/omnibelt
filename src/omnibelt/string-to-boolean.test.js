import { testHarness } from '../../test/utils.js';
import stringToBoolean from './string-to-boolean.js';

const cases = [
  ['true', true],
  ['t', true],
  ['yes', true],
  ['y', true],
  ['True', true],
  ['TRUE', true],
  ['  true  ', true],
  ['false', false],
  ['f', false],
  ['no', false],
  ['n', false],
  ['lskdjfldskj', false],
  ['', false],
  ['sdlkfj_true_lsdkjf', false],
  [null, false],
  [undefined, false]
];

cases.forEach(([input, expected]) => {
  testHarness(stringToBoolean, [input], expected);
});
