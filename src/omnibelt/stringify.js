import { __, curryN, map, always, compose, is, cond, T, join } from 'ramda';
import stringifyObjectFn from 'stringify-object';
import format from './format.js';

const stringifyObject = curryN(2, stringifyObjectFn)(
  __, { indent: '  ', inlineCharacterLimit: 50 }
);

/**
 * Converts a value into a formatted string representation, handling functions as `<fn>`,
 * recursively formatting arrays, and formatting objects.
 *
 * @func
 * @memberof module:omnibelt
 * @name stringify
 * @signature * -> String
 *
 * @example
 *   stringify(''); // => "''"
 *   stringify(true); // => "true"
 *   stringify(null); // => "null"
 *   stringify([1, 2, 3]); // => "[1, 2, 3]"
 *   stringify({ foo: 'bar' }); // => "{ foo: 'bar' }"
 *   stringify(Symbol('foo')); // => "Symbol(foo)"
 *   stringify(() => ''); // => "<fn>"
 */
const stringify = (x) =>
  cond([
    [is(Array), compose(
      format('[{}]'),
      join(', '),
      map(stringify)
    )],
    [is(Function), always('<fn>')],
    [T, stringifyObject]
  ])(x);

export default stringify;
