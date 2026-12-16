/**
 * An async helper function that returns a promise resolving after the specified number of milliseconds.
 *
 * @func
 * @memberof module:omnibelt
 * @name sleep
 * @signature Number -> Promise<void>
 *
 * @example
 *   await sleep(100); // resolves after 100ms
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default sleep;
