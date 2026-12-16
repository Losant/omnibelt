import {
  pipe, unary, prop, always, tryCatch
} from 'ramda';

import { testHarness } from '../../test/utils.js';
import keyByWith from './key-by-with.js';

const cases = [
  {
    list: [{ key: 'foo', value: 'bar' }, { key: 'a', value: 1 }],
    keyFn: prop('key'),
    valueFn: prop('value'),
    expectedResult: { foo: 'bar', a: 1 }
  },
  {
    list: [{ key: 'foo', json: '"bar"' }, { key: 'a', json: 1 }],
    keyFn: prop('key'),
    valueFn: pipe(
      prop('json'),
      tryCatch(unary(JSON.parse), always(null))
    ),
    expectedResult: { foo: 'bar', a: 1 }
  }
];

cases.forEach(({ list, keyFn, valueFn, expectedResult }) => {
  testHarness(keyByWith, [keyFn, valueFn, list], expectedResult);
});
