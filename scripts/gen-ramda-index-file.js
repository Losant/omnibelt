import * as r from 'ramda';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ramdaFuncsNames = Object.keys(r.omit([
  'count',
  'flip',
  'forEach',
  'indexBy',
  'split',
  'tap',
  'toLower',
  'toString',
  'toUpper',
  'trim',
  'isNotNil',
  'mapKeys',
  'isNotEmpty'
], r));

const indexText = `/**
 * @module ramda
 */

export {
  ${ramdaFuncsNames.join(',\n  ')}
} from 'ramda';
`;
fs.writeFileSync(path.resolve(__dirname, '../src/ramda/index.js'), indexText);
