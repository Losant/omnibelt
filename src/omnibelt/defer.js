/**
 * Returns a deferred object containing a promise along with its resolve and reject callbacks.
 *
 * @func
 * @memberof module:omnibelt
 * @name defer
 * @signature () -> { promise: Promise, resolve: Function, reject: Function }
 *
 * @example
 *   const { promise, resolve, reject } = defer();
 *   setTimeout(() => resolve('done'), 100);
 *   const result = await promise; // => 'done'
 */
const defer = () => {
  let resolve, reject;
  const promise = new Promise((f, r) => {
    resolve = f;
    reject = r;
  });
  return { resolve, reject, promise };
};

export default defer;
