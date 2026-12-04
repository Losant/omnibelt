import testHarnessUnary from './test-harness-unary.js';

describe('testHarnessUnary', () => {
  const double = (x) => x * 2;

  testHarnessUnary(expect, double, 5, 10);
  testHarnessUnary(expect, double, -3, -6);

  it('supports currying', () => {
    const harnessWithExpect = testHarnessUnary(expect);
    const harnessWithFn = harnessWithExpect(double);
    expect(typeof harnessWithFn).toBe('function');
  });
});
