import { noop } from '../lodash/index.js';
import { testCases } from '../../test/utils.js';
import stringify from './stringify.js';

testCases(stringify, [
  [[''], '\'\''],
  [[null], 'null'],
  [[undefined], 'undefined'],
  [['foo'], '\'foo\''],
  [[1], '1'],
  [[[1, 2, 3]], '[1, 2, 3]'],
  [[{ foo: 'bar' }], '{foo: \'bar\'}'],
  [[Symbol('foo')], 'Symbol(\'foo\')'],
  [[noop], '<fn>'],
  [[[[noop], 5, null]], '[[<fn>], 5, null]']
]);
