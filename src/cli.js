#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { toc } from './toc.js';

const file = process.argv[2];
if (!file) {
  console.error('Usage: md-toc <file.md>');
  process.exit(1);
}
console.log(toc(readFileSync(file, 'utf8')));
