import allEqual from './all-equal.js';

describe('allEqual', () => {
  it('returns true when all elements are identical primitive values', () => {
    expect(allEqual([1, 1, 1])).toBe(true);
    expect(allEqual(['a', 'a', 'a'])).toBe(true);
    expect(allEqual([true, true])).toBe(true);
  });

  it('returns false when elements differ', () => {
    expect(allEqual([1, 2, 1])).toBe(false);
    expect(allEqual(['a', 'b'])).toBe(false);
    expect(allEqual([true, false])).toBe(false);
  });

  it('returns false for an empty array', () => {
    expect(allEqual([])).toBe(false);
  });

  it('returns true for a single-element array', () => {
    expect(allEqual([1])).toBe(true);
    expect(allEqual(['foo'])).toBe(true);
  });

  it('handles value equality for objects and arrays', () => {
    expect(allEqual([{ a: 1 }, { a: 1 }])).toBe(true);
    expect(allEqual([{ a: 1 }, { a: 2 }])).toBe(false);
    expect(allEqual([[1, 2], [1, 2]])).toBe(true);
    expect(allEqual([[1, 2], [1, 3]])).toBe(false);
  });

  it('handles null, undefined, and NaN', () => {
    expect(allEqual([null, null])).toBe(true);
    expect(allEqual([undefined, undefined])).toBe(true);
    expect(allEqual([null, undefined])).toBe(false);
    expect(allEqual([NaN, NaN])).toBe(true);
  });
});
