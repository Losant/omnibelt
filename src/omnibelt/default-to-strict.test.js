import defaultToStrict from './default-to-strict.js';

describe('defaultToStrict', () => {
  it('returns value when value is a populated string', () => {
    expect(defaultToStrict('default', 'hello')).toBe('hello');
    expect(defaultToStrict('default', '   ')).toBe('   ');
  });

  it('returns default when value is null or undefined', () => {
    expect(defaultToStrict('default', null)).toBe('default');
    expect(defaultToStrict('default', undefined)).toBe('default');
  });

  it('returns default when value is an empty string', () => {
    expect(defaultToStrict('default', '')).toBe('default');
  });

  it('returns default when value is not a string', () => {
    expect(defaultToStrict('default', 0)).toBe('default');
    expect(defaultToStrict('default', 42)).toBe('default');
    expect(defaultToStrict('default', NaN)).toBe('default');
    expect(defaultToStrict('default', false)).toBe('default');
    expect(defaultToStrict('default', true)).toBe('default');
    expect(defaultToStrict('default', {})).toBe('default');
    expect(defaultToStrict('default', [])).toBe('default');
  });

  it('is curried', () => {
    const withDefault = defaultToStrict('fallback');
    expect(withDefault('present')).toBe('present');
    expect(withDefault('')).toBe('fallback');
  });
});
