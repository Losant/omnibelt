import createError from './create-error.js';

/**
 * Creates an error constructor function for a specific error type and default options.
 * The returned constructor creates an error via `createError` and merges any default properties
 * and invocation options. If a `message` function is provided (in defaults or options),
 * it is called with the resulting error object to generate the error message.
 *
 * @func
 * @memberof module:omnibelt
 * @name createTypedError
 * @param {Object} [defaults={}] - Default configuration for the error type.
 * @param {String} defaults.type - The error type.
 * @param {String|Function} [defaults.message] - Default message string or function returning a message.
 * @param {Object} [defaults.rest] - Additional default properties to attach to created errors.
 * @return {Function} A constructor function that accepts an options object and returns an Error instance.
 * @summary Object -> (Object -> Error)
 *
 * @example
 *   const invalidPayload = createTypedError({
 *     type: 'InvalidPayload',
 *     message: ({ path = '' }) => `Invalid payload path: ${path}`,
 *     statusCode: 400
 *   });
 *   const err = invalidPayload({ path: 'a.b.c' });
 *   err.name; // => 'InvalidPayloadError'
 *   err.type; // => 'InvalidPayload'
 *   err.fullType; // => 'InvalidPayload'
 *   err.message; // => 'Invalid payload path: a.b.c'
 *   err.statusCode; // => 400
 */
const createTypedError = (defaults = {}) => {
  const { type: errorType, message: defaultMessage, ...restDefaults } = defaults;
  return function(opts = {}) {
    const result = createError(errorType);
    result.fullType = opts.fullType || opts.type || errorType;
    Object.assign(result, restDefaults, opts);
    if (!result.fullType) {
      result.fullType = result.type;
    }
    const messageToUse = opts.message || defaultMessage;
    if (typeof messageToUse === 'function') {
      result.message = messageToUse(result);
    } else if (messageToUse) {
      result.message = messageToUse;
    }
    return result;
  };
};

export default createTypedError;
