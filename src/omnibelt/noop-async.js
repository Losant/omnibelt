/**
 * An asynchronous no-op function that returns a promise resolving to undefined.
 *
 * @func
 * @memberof module:omnibelt
 * @name noopAsync
 * @signature () -> Promise<undefined>
 *
 * @example
 *   await noopAsync(); // => undefined
 */
const noopAsync = () => { return Promise.resolve(undefined); };

export default noopAsync;
