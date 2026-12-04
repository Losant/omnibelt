import { unapply, identity } from 'ramda';

/**
 * Converts any number of arguments into an array.
 *
 * @func
 * @memberof module:omnibelt
 * @name list
 * @signature *... -> Array<*>
 *
 * @example
 *   list(1, 2, 3); // => [1, 2, 3]
 *   list('foo');   // => ['foo']
 *   list();        // => []
 */
const list = unapply(identity);

export default list;
