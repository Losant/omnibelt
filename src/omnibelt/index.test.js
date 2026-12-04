import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'fs-extra';
import { camelCase } from '../lodash/index.js';
import {
  filter, allPass, endsWith, complement, equals, slice, map, pipe, keys,
  all, is
} from 'ramda';

import * as index from './index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const getExportedMethods = async () => {
  return fs.readdir(__dirname)
    // Filter down to just the function definition files
    .then(
      filter(allPass([
        endsWith('.js'),
        complement(endsWith('test.js')),
        complement(equals('index.js'))
      ]))
    );
};

it('exports all utilities', async () => {
  // Format them as they will be defined on export
  const funcs = await getExportedMethods().then(
    map(pipe(
      slice(0, -3),
      camelCase
    ))
  );
  expect(keys(index).sort()).toEqual(funcs.sort());
});

it('exports only functions', async () => {
  const files = await getExportedMethods();
  const funcs = await Promise.all(
    files.map(async (file) => (await import(`./${file}`)).default)
  );

  const results = map(is(Function), funcs);
  const areAllExportsFunctions = all(equals(true), results);

  expect(areAllExportsFunctions).toEqual(true);
});
