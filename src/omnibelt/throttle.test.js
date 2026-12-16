import { jest } from '@jest/globals';
import throttle from './throttle.js';

describe('throttle', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('throttles function execution to at most once per wait interval', () => {
    const fn = jest.fn();
    const throttled = throttle({}, 100, fn);

    throttled();
    throttled();
    throttled();

    expect(fn).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('supports currying', () => {
    const fn = jest.fn();
    const withOptions = throttle({ leading: true, trailing: false });
    const withWait = withOptions(100);
    const throttled = withWait(fn);

    throttled();
    expect(fn).toHaveBeenCalledTimes(1);

    throttled();
    expect(fn).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(100);
    throttled();
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('passes arguments to the throttled function', () => {
    const fn = jest.fn();
    const throttled = throttle({}, 100, fn);

    throttled('hello');
    expect(fn).toHaveBeenCalledWith('hello');
  });
});
