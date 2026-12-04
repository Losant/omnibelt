import { expect } from 'expect';
import createTestHarness from '../src/omnibelt/test-harness.js';
import createTestCases from '../src/omnibelt/test-cases.js';

export const testHarness = createTestHarness(expect);
export const testCases = createTestCases(expect);

export default {
  testHarness,
  testCases
};
