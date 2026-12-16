import * as _ from './lodash/index.js';
import * as R from './ramda/index.js';
import * as O from './omnibelt/index.js';
import omnibeltDefault, * as omnibeltNamespace from './index.js';

const { compose, map, keys } = R;
const { intersectAny } = O;

// TODO: Make this an exposed util?
// :: [{String a: * b}] -> [a]
const intersectAnyKeys =
  compose(intersectAny, map(keys));

it('sub utilities don\'t contain duplicates', () => {
  expect(
    intersectAnyKeys([_, R, O])
  ).toEqual([]);
});

it('exports default and named matching existing ESM patterns', () => {
  expect(typeof omnibeltDefault).toBe('object');
  expect(typeof omnibeltDefault.isPopulatedString).toBe('function');
  expect(typeof omnibeltDefault.camelCase).toBe('function');
  expect(typeof omnibeltDefault.map).toBe('function');
  expect(typeof omnibeltDefault.createError).toBe('function');
  expect(typeof omnibeltDefault.createTypedError).toBe('function');
  expect(typeof omnibeltNamespace.isPopulatedString).toBe('function');
  expect(typeof omnibeltNamespace.camelCase).toBe('function');
  expect(typeof omnibeltNamespace.map).toBe('function');
  expect(typeof omnibeltNamespace.createError).toBe('function');
  expect(typeof omnibeltNamespace.createTypedError).toBe('function');
  expect(omnibeltNamespace.default).toBe(omnibeltDefault);
});
