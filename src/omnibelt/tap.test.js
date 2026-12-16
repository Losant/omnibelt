import { compose } from 'ramda';

import { testCases } from '../../test/utils.js';
import tap from './tap.js';

testCases(tap, [
  [[() => 'bar', 'foo'], 'foo']
]);

it('Side effects happen', () => {
  let sideEffected = 'not foo';
  const desiredEffect = 'foo';
  const unaffected = 'whatever';

  const actual = compose(
    tap(() => { sideEffected = desiredEffect; })
  )(unaffected);

  expect(actual).toEqual(unaffected);
  expect(sideEffected).toEqual(desiredEffect);
});
