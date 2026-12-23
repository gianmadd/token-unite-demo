import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slug, toc } from '../src/toc.js';

test('slug follows GitHub anchors', () => {
  assert.equal(slug('Getting Started!'), 'getting-started');
  assert.equal(slug('API: v2 & more'), 'api-v2--more');
});

test('toc nests headings by depth', () => {
  assert.equal(toc('# Title\n\ntext\n\n## Install\n### From npm\n## Use'),
    '- [Title](#title)\n  - [Install](#install)\n    - [From npm](#from-npm)\n  - [Use](#use)');
});
