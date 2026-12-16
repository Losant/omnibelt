import { testHarness } from '../../test/utils.js';
import eqPaths from './eq-paths.js';

const allCases = [
  {
    label: 'a.b === 1',
    cases: [
      [
        ['a', 'b'],
        { a: { b: 1 } },
        { a: { b: 1 } },
        true
      ],
      [
        ['a', 'b'],
        { a: { b: 1 } },
        { a: { b: 2 } },
        false
      ]
    ]
  }
];

allCases.forEach(({ label, cases }) => {
  describe(label, () => {
    cases.forEach(([pathToCheck, obj1, obj2, expected]) => {
      testHarness(eqPaths, [pathToCheck, obj1, obj2], expected);
    });
  });
});
