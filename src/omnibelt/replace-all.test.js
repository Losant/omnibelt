import replaceAll from './replace-all.js';

// TODO: Moar tests. If you're reading this, you should add another test (or three).

it('replaces all occurrences', () => {
  expect(replaceAll('\\n', '\n', 'foo\\nbar\\nbaz\\n'))
    .toEqual('foo\nbar\nbaz\n');
});
