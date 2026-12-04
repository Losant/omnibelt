import { expect } from 'expect';
import createTestHarness from '../src/omnibelt/test-harness.js';
import createTestCases from '../src/omnibelt/test-cases.js';
import createTestHarnessUnary from '../src/omnibelt/test-harness-unary.js';

export const testHarness = createTestHarness(expect);
export const testCases = createTestCases(expect);
export const testHarnessUnary = createTestHarnessUnary(expect);

export default {
  testHarness,
  testCases,
  testHarnessUnary
};
