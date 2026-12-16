import { jest } from '@jest/globals';
import throttleTrailing from './throttle-trailing.js';

describe('throttleTrailing', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('disables execution on the leading edge and invokes on trailing edge', () => {
    const fn = jest.fn();
    const throttled = throttleTrailing(100, fn);

    throttled();
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('passes arguments to the throttled function on the trailing edge', () => {
    const fn = jest.fn();
    const throttled = throttleTrailing(100, fn);

    throttled('first');
    throttled('second');

    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('second');
  });

  it('supports currying', () => {
    const fn = jest.fn();
    const throttled = throttleTrailing(100)(fn);

    throttled();
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
