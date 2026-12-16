import { testHarness } from '../../test/utils.js';
import mapFilter from './map-filter.js';

const allCases = [
  {
    label: 'mapFilter - add 1, then filter even',
    cases: [
      [
        (a) => { return a % 2 === 0; },
        (a) => { return a + 1; },
        [0, 1, 2, 3, 4],
        [2, 4]
      ]
    ]
  }
];

allCases.forEach(({ label, cases }) => {
  describe(label, () => {
    cases.forEach(([predicate, transform, input, expected]) => {
      testHarness(mapFilter, [predicate, transform, input], expected);
    });
  });
});
