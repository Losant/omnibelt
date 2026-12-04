import { isNil } from 'ramda';

import { testHarness } from '../../test/utils.js';
import rejectNilMap from './reject-nil-map.js';

const allCases = [
  {
    label: 'reject nil map',
    cases: [
      [
        (a) => {
          if (a === 1) { return undefined; }
          if (a === 4) { return null; }
          if (isNil(a)) { return -1; }
          return `a${a}`;
        },
        [null, 1, 2, undefined, 1, 4, 0, '', false],
        [undefined, 'a2', undefined, null, 'a0', 'a', 'afalse']
      ]
    ]
  }
];

allCases.forEach(({ label, cases }) => {
  describe(label, () => {
    cases.forEach(([transform, input, expected]) => {
      testHarness(rejectNilMap, [transform, input], expected);
    });
  });
});
