import { curry, converge, mergeRight, identity, applySpec } from 'ramda';

/**
 * Merges the input data object with the result of evaluating an object of
 * spec functions against that data. Spec properties override existing data properties.
 *
 * @func
 * @memberof module:omnibelt
 * @name mergeSpec
 * @signature Object a -> Object b -> Object a b
 *
 * @example
 *   const spec = {
 *     fullName: (data) => `${data.first} ${data.last}`,
 *     nextAge: (data) => data.age + 1
 *   };
 *   mergeSpec(spec, { first: 'Jane', last: 'Doe', age: 30 });
 *   // => { first: 'Jane', last: 'Doe', age: 30, fullName: 'Jane Doe', nextAge: 31 }
 */
const mergeSpec = curry((spec, data) =>
  converge(mergeRight, [identity, applySpec(spec)])(data)
);

export default mergeSpec;
