import { equals, is } from 'ramda';

import { testHarness } from '../../test/utils.js';
import nonePass from './none-pass.js';

const isFoo = equals('foo');
const isBar = equals('bar');

const allCases = [
  {
    label: 'is not "foo" or "bar"',
    cases: [
      [[isFoo, isBar], 'foo', false],
      [[isFoo, isBar], 'bar', false],
      [[isFoo, isBar], 'baz', true]
    ]
  },
  {
    label: 'is not Number or String',
    cases: [
      [[is(Number), is(String)], 1, false],
      [[is(Number), is(String)], 'foo', false],
      [[is(Number), is(String)], { foo: 'bar' }, true]
    ]
  }
];

allCases.forEach(({ label, cases }) => {
  describe(label, () => {
    cases.forEach(([predicates, value, expected]) => {
      testHarness(nonePass(predicates), [value], expected);
    });
  });
});
