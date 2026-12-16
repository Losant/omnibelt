import { isNil } from 'ramda';

import { testHarness } from '../../test/utils.js';
import mapRejectNil from './map-reject-nil.js';

const allCases = [
  {
    label: 'map reject nil',
    cases: [
      [
        (a) => {
          if (a === 1) { return null; }
          if (a === 4) { return undefined; }
          if (isNil(a)) { return -1; }
          return `a${a}`;
        },
        [null, 1, 2, undefined, 1, 4, 0, '', false],
        [-1, 'a2', -1, 'a0', 'a', 'afalse']
      ]
    ]
  }
];

allCases.forEach(({ label, cases }) => {
  describe(label, () => {
    cases.forEach(([transform, input, expected]) => {
      testHarness(mapRejectNil, [transform, input], expected);
    });
  });
});
