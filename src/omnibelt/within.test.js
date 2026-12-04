import { testHarness } from '../../test/utils.js';
import within from './within.js';

const withinRange = within(5, 15);

const cases = [
  [10, true],
  [14.5, true],
  [5, false],
  [15, false]
];

cases.forEach(([input, expected]) => {
  testHarness(withinRange, [input], expected);
});
