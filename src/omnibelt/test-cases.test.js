import testCases from './test-cases.js';

describe('testCases', () => {
  const multiply = (a, b) => a * b;

  testCases(expect, multiply, [
    [[2, 3], 6],
    [[4, 5], 20]
  ]);

  it('supports currying', () => {
    const casesWithExpect = testCases(expect);
    const casesWithFn = casesWithExpect(multiply);
    expect(typeof casesWithFn).toBe('function');
  });
});
