#!/usr/bin/env node

/**
 * Build CLI Command - src/cli/build.js
 * Runs the SSG build process
 */

import { build } from '../build.js';

build().catch(error => {
  console.error(error);
  process.exit(1);
});
