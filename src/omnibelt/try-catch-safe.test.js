import tryCatchSafe from './try-catch-safe.js';

describe('tryCatchSafe', () => {
  it('returns [null, result] when the function executes successfully', () => {
    const add = (a, b) => a + b;
    const result = tryCatchSafe(add, [2, 3]);

    expect(result).toEqual([null, 5]);
  });

  it('returns [error, null] when the function throws an error', () => {
    const throwsError = () => {
      throw new Error('Explosion');
    };
    const [error, result] = tryCatchSafe(throwsError, []);

    expect(result).toBeNull();
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe('Explosion');
  });

  it('supports currying', () => {
    const parse = tryCatchSafe(JSON.parse);

    expect(parse(['{"key": "value"}'])).toEqual([null, { key: 'value' }]);

    const [error, result] = parse(['invalid json']);
    expect(result).toBeNull();
    expect(error).toBeInstanceOf(SyntaxError);
  });

  it('passes multiple arguments correctly', () => {
    const joinWithHyphen = (a, b, c) => `${a}-${b}-${c}`;
    const result = tryCatchSafe(joinWithHyphen, ['a', 'b', 'c']);

    expect(result).toEqual([null, 'a-b-c']);
  });

  it('handles functions returning falsy values correctly', () => {
    expect(tryCatchSafe(() => 0, [])).toEqual([null, 0]);
    expect(tryCatchSafe(() => false, [])).toEqual([null, false]);
    expect(tryCatchSafe(() => '', [])).toEqual([null, '']);
    expect(tryCatchSafe(() => null, [])).toEqual([null, null]);
  });
});
