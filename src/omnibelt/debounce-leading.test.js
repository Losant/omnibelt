import { jest } from '@jest/globals';
import debounceLeading from './debounce-leading.js';

describe('debounceLeading', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('invokes the function immediately on the leading edge', () => {
    const fn = jest.fn();
    const debounced = debounceLeading(100, fn);

    debounced();
    expect(fn).toHaveBeenCalledTimes(1);

    debounced();
    debounced();
    expect(fn).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('can be invoked again on the leading edge after the wait period elapses', () => {
    const fn = jest.fn();
    const debounced = debounceLeading(100, fn);

    debounced('call1');
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenLastCalledWith('call1');

    jest.advanceTimersByTime(100);

    debounced('call2');
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith('call2');
  });

  it('supports currying', () => {
    const fn = jest.fn();
    const debounced = debounceLeading(100)(fn);

    debounced();
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
