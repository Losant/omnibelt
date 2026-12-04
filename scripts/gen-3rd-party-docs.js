#!/usr/bin/env node

import { curryN, __, compose, objOf, keys } from 'ramda';
import fs from 'fs-extra';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Handlebars from 'handlebars';

import * as omnibeltR from '../src/ramda/index.js';
import * as omnibelt_ from '../src/lodash/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const readFileSync = curryN(2, fs.readFileSync)(__, 'utf8');
const writeFile = curryN(2, fs.writeFileSync);
const resolve = curryN(2, path.resolve)(__dirname);
const compileFile = compose(Handlebars.compile, readFileSync, resolve);

const renderRamda = compose(compileFile('ramda.hbs'), objOf('names'));
const writeRamda = compose(writeFile, resolve)('../src/ramda/index-docs.js');
const generateRamda = () => compose(writeRamda, renderRamda, keys)(omnibeltR);

// TODO: Use the following Gist (or some other FP docs) instead of normal lodash docs
//       https://gist.github.com/jfmengels/6b973b69c491375117dc
const renderLodash = compose(compileFile('lodash.hbs'), objOf('names'));
const writeLodash = compose(writeFile, resolve)('../src/lodash/index-docs.js');
const generateLodash = () => compose(writeLodash, renderLodash, keys)(omnibelt_);

generateRamda();
generateLodash();
