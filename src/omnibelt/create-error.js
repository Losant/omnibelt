/**
 * Creates an Error instance with the given type. The error's `name` is set to
 * `${errorType}Error` and a configurable, writable, enumerable `type` property is defined.
 *
 * @func
 * @memberof module:omnibelt
 * @name createError
 * @param {String} errorType - The error type string.
 * @return {Error} A new Error instance with `name` and `type` configured.
 * @summary String -> Error
 *
 * @example
 *   const err = createError('NotFound');
 *   err.name; // => 'NotFoundError'
 *   err.type; // => 'NotFound'
 *   err instanceof Error; // => true
 */
const createError = (errorType) => {
  const result = new Error();
  result.name = `${errorType}Error`;

  Object.defineProperty(result, 'type', {
    value: errorType,
    enumerable: true,
    writable: true,
    configurable: true
  });

  return result;
};

export default createError;
