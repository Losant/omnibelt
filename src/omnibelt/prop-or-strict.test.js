import propOrStrict from './prop-or-strict.js';

describe('propOrStrict', () => {
  it('returns prop value when it is a populated string', () => {
    expect(propOrStrict('default', 'name', { name: 'Alice' })).toBe('Alice');
    expect(propOrStrict('default', 'name', { name: '   ' })).toBe('   ');
  });

  it('returns default when prop is an empty string', () => {
    expect(propOrStrict('default', 'name', { name: '' })).toBe('default');
  });

  it('returns default when prop is null or undefined', () => {
    expect(propOrStrict('default', 'name', { name: null })).toBe('default');
    expect(propOrStrict('default', 'name', { name: undefined })).toBe('default');
  });

  it('returns default when prop is missing', () => {
    expect(propOrStrict('default', 'name', {})).toBe('default');
  });

  it('returns default when prop value is not a string', () => {
    expect(propOrStrict('default', 'age', { age: 0 })).toBe('default');
    expect(propOrStrict('default', 'age', { age: 25 })).toBe('default');
    expect(propOrStrict('default', 'active', { active: false })).toBe('default');
    expect(propOrStrict('default', 'active', { active: true })).toBe('default');
    expect(propOrStrict('default', 'meta', { meta: {} })).toBe('default');
    expect(propOrStrict('default', 'tags', { tags: [] })).toBe('default');
  });

  it('returns default when data object is nil', () => {
    expect(propOrStrict('default', 'name', null)).toBe('default');
    expect(propOrStrict('default', 'name', undefined)).toBe('default');
  });

  it('is curried', () => {
    const getName = propOrStrict('fallback', 'name');
    expect(getName({ name: 'Bob' })).toBe('Bob');
    expect(getName({ name: '' })).toBe('fallback');
    expect(getName({})).toBe('fallback');
  });
});
