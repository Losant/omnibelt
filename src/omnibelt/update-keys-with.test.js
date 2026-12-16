import { assoc, assocPath } from 'ramda';
import updateKeysWith from './update-keys-with.js';

describe('updateKeysWith', () => {
  it('updates keys using assoc and an evolve mapping', () => {
    const evolveMap = { oldKey: 'newKey', keep: 'keep' };
    const input = { oldKey: 1, keep: 2 };
    const result = updateKeysWith(assoc, evolveMap, input);

    expect(result).toEqual({ newKey: 1, keep: 2 });
  });

  it('keeps keys not present in the evolve map unchanged', () => {
    const evolveMap = { a: 'z' };
    const input = { a: 1, b: 2, c: 3 };
    const result = updateKeysWith(assoc, evolveMap, input);

    expect(result).toEqual({ z: 1, b: 2, c: 3 });
  });

  it('supports path mapping using assocPath', () => {
    const evolveMap = { oldKey: ['nested', 'key'], regular: ['regular'] };
    const input = { oldKey: 42, regular: 'value' };
    const result = updateKeysWith(assocPath, evolveMap, input);

    expect(result).toEqual({
      nested: { key: 42 },
      regular: 'value'
    });
  });

  it('is curried', () => {
    const renameWithAssoc = updateKeysWith(assoc);
    const renamer = renameWithAssoc({ firstName: 'first_name', lastName: 'last_name' });

    expect(renamer({ firstName: 'Jane', lastName: 'Doe', age: 30 })).toEqual({
      first_name: 'Jane',
      last_name: 'Doe',
      age: 30
    });
  });

  it('handles empty objects and empty mapping', () => {
    expect(updateKeysWith(assoc, {}, { a: 1 })).toEqual({ a: 1 });
    expect(updateKeysWith(assoc, { a: 'b' }, {})).toEqual({});
  });
});
