import { jest } from '@jest/globals';
import debounceTrailing from './debounce-trailing.js';

describe('debounceTrailing', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('delays invoking until wait milliseconds have elapsed since the last call', () => {
    const fn = jest.fn();
    const debounced = debounceTrailing(100, fn);

    debounced();
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(50);
    debounced();
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(50);
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('passes the arguments from the last invocation', () => {
    const fn = jest.fn();
    const debounced = debounceTrailing(100, fn);

    debounced('first');
    debounced('second');

    jest.advanceTimersByTime(100);

    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('second');
  });

  it('supports currying', () => {
    const fn = jest.fn();
    const debounced = debounceTrailing(100)(fn);

    debounced();
    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
