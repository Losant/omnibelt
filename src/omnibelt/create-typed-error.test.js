import createTypedError from './create-typed-error.js';

describe('createTypedError', () => {
  it('creates an error constructor with default string message', () => {
    const customError = createTypedError({
      type: 'Custom',
      message: 'Default custom message'
    });

    const err = customError();
    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe('CustomError');
    expect(err.type).toBe('Custom');
    expect(err.fullType).toBe('Custom');
    expect(err.message).toBe('Default custom message');
  });

  it('supports message as a function receiving the error object', () => {
    const invalidType = createTypedError({
      type: 'InvalidType',
      message: ({ title = '', expectedType = '', actualType = '' }) =>
        `Type of ${title} is invalid (expected ${expectedType} but got ${actualType})`
    });

    const err = invalidType({
      title: 'myField',
      expectedType: 'String',
      actualType: 'Number'
    });

    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe('InvalidTypeError');
    expect(err.type).toBe('InvalidType');
    expect(err.fullType).toBe('InvalidType');
    expect(err.title).toBe('myField');
    expect(err.expectedType).toBe('String');
    expect(err.actualType).toBe('Number');
    expect(err.message).toBe('Type of myField is invalid (expected String but got Number)');
  });

  it('allows overriding message via options with a string', () => {
    const validationError = createTypedError({
      type: 'Validation',
      message: 'Default validation error'
    });

    const err = validationError({ message: 'Custom message' });
    expect(err.message).toBe('Custom message');
  });

  it('allows overriding message via options with a function', () => {
    const notFound = createTypedError({
      type: 'NotFound',
      message: 'Item not found'
    });

    const err = notFound({
      resource: 'User',
      message: ({ resource }) => `${resource} was not found`
    });
    expect(err.message).toBe('User was not found');
  });

  it('merges rest defaults and options', () => {
    const badRequest = createTypedError({
      type: 'BadRequest',
      message: 'Request was malformed',
      statusCode: 400,
      code: 'ERR_BAD_REQUEST'
    });

    const err = badRequest({
      details: { field: 'email' },
      statusCode: 422
    });

    expect(err.statusCode).toBe(422);
    expect(err.code).toBe('ERR_BAD_REQUEST');
    expect(err.details).toEqual({ field: 'email' });
  });

  it('handles fullType resolution correctly', () => {
    const baseError = createTypedError({
      type: 'Database'
    });

    // Default: fullType equals errorType
    const err1 = baseError();
    expect(err1.fullType).toBe('Database');

    // Overridden by opts.type
    const err2 = baseError({ type: 'Postgres' });
    expect(err2.fullType).toBe('Postgres');
    expect(err2.type).toBe('Postgres');

    // Overridden by opts.fullType
    const err3 = baseError({ fullType: 'Database.ConnectionTimeout' });
    expect(err3.fullType).toBe('Database.ConnectionTimeout');
    expect(err3.type).toBe('Database');

    // Fallback to result.type if fullType resolved to falsy
    const noTypeError = createTypedError({});
    const err4 = noTypeError({ type: 'Fallback' });
    expect(err4.fullType).toBe('Fallback');
  });

  it('works when invoked with the new keyword', () => {
    const invalidTemplate = createTypedError({
      type: 'InvalidTemplate',
      message: 'Invalid template'
    });

    const err = new invalidTemplate({ message: 'Bad syntax', line: 42 });
    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe('InvalidTemplateError');
    expect(err.type).toBe('InvalidTemplate');
    expect(err.message).toBe('Bad syntax');
    expect(err.line).toBe(42);
  });

  it('handles empty defaults and options gracefully', () => {
    const anonymousError = createTypedError();
    const err = anonymousError();

    expect(err).toBeInstanceOf(Error);
    expect(err.message).toBe('');
  });
});
