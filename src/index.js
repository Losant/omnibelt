import * as lodash from './lodash/index.js';
import * as ramda from './ramda/index.js';
import * as omnibelt from './omnibelt/index.js';

export * from './lodash/index.js';
export * from './ramda/index.js';
export * from './omnibelt/index.js';

const O = {
  ...lodash,
  ...ramda,
  ...omnibelt
};

export default O;
