import { testHarness } from '../../test/utils.js';
import filterMap from './filter-map.js';

const allCases = [
  {
    label: 'filterMap - filter even, then add 1',
    cases: [
      [
        (a) => { return a % 2 === 0; },
        (a) => { return a + 1; },
        [0, 1, 2, 3, 4],
        [1, 3, 5]
      ]
    ]
  }
];

allCases.forEach(({ label, cases }) => {
  describe(label, () => {
    cases.forEach(([predicate, transform, input, expected]) => {
      testHarness(filterMap, [predicate, transform, input], expected);
    });
  });
});
