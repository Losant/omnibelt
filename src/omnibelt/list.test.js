import list from './list.js';

describe('list', () => {
  it('converts arguments into an array', () => {
    expect(list(1, 2, 3)).toEqual([1, 2, 3]);
  });

  it('handles a single argument', () => {
    expect(list('foo')).toEqual(['foo']);
  });

  it('handles zero arguments', () => {
    expect(list()).toEqual([]);
  });

  it('preserves null and undefined values', () => {
    expect(list(null, undefined)).toEqual([null, undefined]);
  });

  it('preserves objects and arrays as elements', () => {
    const obj = { a: 1 };
    const arr = [2, 3];
    expect(list(obj, arr)).toEqual([{ a: 1 }, [2, 3]]);
  });
});
