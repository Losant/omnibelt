import mergeSpec from './merge-spec.js';

describe('mergeSpec', () => {
  it('merges evaluated spec results into the input data', () => {
    const spec = {
      fullName: (data) => `${data.first} ${data.last}`,
      nextAge: (data) => data.age + 1
    };
    const data = {
      first: 'Jane',
      last: 'Doe',
      age: 30,
      city: 'Columbus'
    };

    expect(mergeSpec(spec, data)).toEqual({
      first: 'Jane',
      last: 'Doe',
      age: 30,
      city: 'Columbus',
      fullName: 'Jane Doe',
      nextAge: 31
    });
  });

  it('spec properties override conflicting input properties', () => {
    const spec = {
      count: (data) => data.count * 2
    };
    const data = { count: 5, label: 'items' };

    expect(mergeSpec(spec, data)).toEqual({
      count: 10,
      label: 'items'
    });
  });

  it('handles empty spec', () => {
    const data = { a: 1, b: 2 };
    expect(mergeSpec({}, data)).toEqual({ a: 1, b: 2 });
  });

  it('handles empty data', () => {
    const spec = { a: () => 1 };
    expect(mergeSpec(spec, {})).toEqual({ a: 1 });
  });

  it('is curried', () => {
    const enrich = mergeSpec({ doubled: (d) => d.val * 2 });
    expect(enrich({ val: 4 })).toEqual({ val: 4, doubled: 8 });
  });
});
