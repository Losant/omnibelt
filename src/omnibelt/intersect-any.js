import { __, filter, gt, compose, unnest, keys, map, unless, equals } from 'ramda';

import count from './count.js';

const gt1 = gt(__, 1);

// :: String -> String | Number
const parseIntIfPossible =
  unless(
    compose(equals(NaN), parseInt),
    parseInt
  );

/**
 * Finds all values that appear in more than one list across any number of lists (any intersections).
 *
 * @func
 * @memberof module:omnibelt
 * @name intersectAny
 * @signature [[String | Number a]] -> [a]
 *
 * @example
 *   intersectAny([[1, 2, 3], [5, 6, 9], [3, 9]])            // => [3, 9]
 *   intersectAny([['foo', 'bar'], ['baz'], ['bar', 'qux']]) // => ['bar']
 */
const intersectAny =
  compose(
    map(parseIntIfPossible),
    keys,
    filter(gt1),
    count,
    unnest
  );

export default intersectAny;
