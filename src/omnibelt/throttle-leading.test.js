import { jest } from '@jest/globals';
import throttleLeading from './throttle-leading.js';

describe('throttleLeading', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('invokes the function immediately on the leading edge and ignores trailing invocations', () => {
    const fn = jest.fn();
    const throttled = throttleLeading(100, fn);

    throttled();
    expect(fn).toHaveBeenCalledTimes(1);

    throttled();
    throttled();
    expect(fn).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(100);
    // Trailing is false, so no trailing invocation
    expect(fn).toHaveBeenCalledTimes(1);

    // After wait has passed, another call invokes immediately
    throttled();
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('supports currying', () => {
    const fn = jest.fn();
    const throttled = throttleLeading(100)(fn);

    throttled();
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
