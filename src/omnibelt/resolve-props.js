import { map, keys } from 'ramda';
import allSettledP from './all-settled-p.js';

/**
 * Takes an object where the values may be promises and returns an object
 * where all those promises are resolved. If any individual promise is rejected,
 * resolveProps rejects.
 *
 * @func
 * @memberof module:omnibelt
 * @name resolveProps
 * @signature Object -> Promise<Object>
 *
 * @example
 *   const data = await resolveProps({
 *     user: Promise.resolve({ id: 1 }),
 *     token: Promise.resolve('abc')
 *   });
 *   // => { user: { id: 1 }, token: 'abc' }
 */
const resolveProps = async (obj) => {
  const result = {};
  const promises = map(async (key) => {
    result[key] = await obj[key];
  }, keys(obj));
  await Promise.all(promises)
    .catch(async (err) => {
      await allSettledP(promises);
      throw err;
    });
  return result;
};

export default resolveProps;
