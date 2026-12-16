import createError from './create-error.js';

describe('createError', () => {
  it('creates an Error instance with name and type', () => {
    const err = createError('Validation');

    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe('ValidationError');
    expect(err.type).toBe('Validation');
  });

  it('defines type as enumerable, writable, and configurable', () => {
    const err = createError('NotFound');
    const descriptor = Object.getOwnPropertyDescriptor(err, 'type');

    expect(descriptor).toEqual({
      value: 'NotFound',
      enumerable: true,
      writable: true,
      configurable: true
    });
    expect(Object.keys(err)).toContain('type');

    // writable
    err.type = 'CustomNotFound';
    expect(err.type).toBe('CustomNotFound');

    // configurable
    delete err.type;
    expect(err.type).toBeUndefined();
  });

  it('includes a stack trace', () => {
    const err = createError('Timeout');
    expect(typeof err.stack).toBe('string');
    expect(err.stack).toContain('TimeoutError');
  });

  it('handles empty or missing type argument', () => {
    const err = createError();
    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe('undefinedError');
    expect(err.type).toBeUndefined();
  });
});
