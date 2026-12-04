import { testCases } from '../../test/utils.js';
import mapIndexed from './map-indexed.js';

testCases(mapIndexed, [
  [
    [(value, index) => `${value}-${index}`, ['a', 'b']],
    ['a-0', 'b-1']
  ],
  // Used to demonstrate that this doesn't do what you might expect for objects.
  // See: `R.mapObjIndexed`.
  [
    [(value, index) => `${value}-${index}`, { foo: 'a', bar: 'b' }],
    { foo: 'a-0', bar: 'b-1' }
  ]
]);
