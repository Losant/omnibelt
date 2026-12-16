import {
  compose, subtract, __, curry
} from 'ramda';
import present from 'present';
import round from './round.js';
import within from './within.js';
import sleep from './sleep.js';

// duration :: Number -> Number -> Number
const duration = curry(
  (start, end) =>
    compose(
      round(0),
      subtract(__, start)
    )(end)
);

const VARIANCE = 10;

const harness = async (timeToSleep) => {
  const withinVariance = within(timeToSleep - VARIANCE, timeToSleep + VARIANCE);

  const start = present();
  await sleep(timeToSleep);
  const end = present();
  const runtime = duration(start, end);

  expect(withinVariance(runtime)).toBe(true);
};

// TODO: test this better
it('sleeps', async () => {
  await harness(750);
  await harness(1000);
});
