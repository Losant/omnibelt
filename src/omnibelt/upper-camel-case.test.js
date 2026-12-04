import { map, apply } from 'ramda';
import { testHarnessUnary } from '../../test/utils.js';
import upperCamelCase from './upper-camel-case.js';

const cases = [
  ['foo', 'Foo'],
  ['foo-bar-baz', 'FooBarBaz'],
  ['foo_bar_baz', 'FooBarBaz'],
  ['foo bar baz', 'FooBarBaz']
];

map(
  apply(testHarnessUnary(upperCamelCase))
)(cases);
