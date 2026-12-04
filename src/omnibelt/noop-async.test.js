import noopAsync from './noop-async.js';

it('should return a promise of undefined', async () => {
  const result = noopAsync();
  expect(result).toBeInstanceOf(Promise);
  expect(await result).toBeUndefined();
});
