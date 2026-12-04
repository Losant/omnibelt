import testHarness from './test-harness.js';

describe('testHarness', () => {
  const add = (a, b) => a + b;

  testHarness(expect, add, [1, 2], 3);
  testHarness(expect, add, [0, 0], 0);

  it('supports currying', () => {
    const harnessWithExpect = testHarness(expect);
    const harnessWithFn = harnessWithExpect(add);
    const harnessWithArgs = harnessWithFn([5, 5]);
    expect(typeof harnessWithArgs).toBe('function');
  });
});
