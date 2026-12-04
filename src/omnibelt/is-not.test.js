import { testHarness } from '../../test/utils.js';
import isNot from './is-not.js';

const caseSections = [
  [Object, [
    ['', true],
    [{}, false]
  ]],
  [Array, [
    ['', true],
    [[], false]
  ]],
  [String, [
    [null, true],
    ['', false]
  ]],
  [Number, [
    ['', true],
    [1, false]
  ]],
  [Boolean, [
    ['', true],
    [true, false]
  ]],
  [Function, [
    ['', true],
    [function() {}, false]
  ]],
  [Symbol, [
    ['', true],
    [Symbol('foo'), false]
  ]],
  [Date, [
    ['', true],
    [new Date(), false]
  ]]
];

caseSections.forEach((section) => {
  const [typeCtor, cases] = section;

  describe(`is not ${typeCtor.name}`, () => {
    cases.forEach(([input, expected]) => {
      testHarness(isNot(typeCtor), [input], expected);
    });
  });
});
