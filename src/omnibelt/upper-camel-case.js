import { compose } from 'ramda';
import { camelCase, upperFirst } from '../lodash/index.js';

/**
 * Upper-first-camelcase-ify
 *
 *
 * @func
 * @memberof module:omnibelt
 * @name upperCamelCase
 * @signature String -> String
 *
 * @example
 *   upperCamelCase('foo-bar-baz') // => 'FooBarBaz'
 *   upperCamelCase('foo_bar_baz') // => 'FooBarBaz'
 */
const upperCamelCase = compose(upperFirst, camelCase);

export default upperCamelCase;
