import fpThrow from './fp-throw.js';

describe('fpThrow', () => {
  it('throws the provided Error instance directly', () => {
    const customError = new TypeError('Custom type error');
    expect(() => fpThrow(customError)).toThrow(customError);
  });

  it('creates and throws a new Error when passed a string message', () => {
    expect(() => fpThrow('Something went wrong')).toThrow(new Error('Something went wrong'));
    expect(() => fpThrow('Something went wrong')).toThrow(Error);
  });

  it('creates and throws a new Error when passed other primitives or objects', () => {
    expect(() => fpThrow(404)).toThrow(new Error('404'));
  });

  it('can be used in functional compositions or error handlers', () => {
    const handleResult = (val) => {
      if (!val) {
        fpThrow('Value is required');
      }
      return val * 2;
    };

    expect(handleResult(5)).toBe(10);
    expect(() => handleResult(null)).toThrow('Value is required');
  });
});
