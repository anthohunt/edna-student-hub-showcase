import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  bareUrls,
  checkReadme,
  extractLinks,
  findPrivateData,
  headingAnchors,
  runAll,
  sectionCount,
} from '../scripts/check-showcase.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('the repository passes every showcase check', () => {
  assert.deepEqual(runAll(root), []);
});

test('extractLinks finds links, images and their alt text', () => {
  const links = extractLinks('See [demo](https://x.test/) and ![A globe](docs/a.webp)\n<img src="b.png" alt="">');
  assert.deepEqual(
    links.map((l) => [l.image, l.alt, l.target, l.line]),
    [
      [false, 'demo', 'https://x.test/', 1],
      [true, 'A globe', 'docs/a.webp', 1],
      [true, '', 'b.png', 2],
    ],
  );
});

test('headingAnchors follows GitHub rules, accents included', () => {
  assert.deepEqual(headingAnchors('# eDNA Hub\n## My role\n## État et limites'), [
    'edna-hub',
    'my-role',
    'état-et-limites',
  ]);
});

test('sectionCount counts level-2 headings only', () => {
  assert.equal(sectionCount('# A\n## B\n### C\n## D'), 2);
});

test('bareUrls flags plain URLs but not Markdown links', () => {
  assert.deepEqual(bareUrls('[ok](https://a.test/)\nsee https://b.test/ .'), [2]);
});

test('findPrivateData catches e-mails, paths, IPs, keys and Drive links', () => {
  const sample = [
    'contact someone@example.org',
    'saved in /home/alice/project',
    'server 192.168.1.20',
    'key sk-abcdefghijklmnopqrstuvwxyz',
    'https://drive.google.com/file/d/xyz',
    'C:\\Users\\bob\\Desktop',
    'nothing to see here, version 1.0',
  ].join('\n');
  assert.deepEqual(
    findPrivateData(sample).map((h) => h.line),
    [1, 2, 3, 4, 5, 6],
  );
});

test('checkReadme reports missing files, broken anchors, missing alt and bare URLs', () => {
  const dir = mkdtempSync(join(tmpdir(), 'showcase-'));
  writeFileSync(
    join(dir, 'README.md'),
    '# Title\n[ok](#title) [bad](#nowhere)\n![](docs/missing.png)\nhttps://bare.test/\n',
  );
  const problems = checkReadme('README.md', dir);
  assert.equal(problems.length, 4);
  assert.match(problems.join('\n'), /anchor not found: #nowhere/);
  assert.match(problems.join('\n'), /image without alt text/);
  assert.match(problems.join('\n'), /missing file: docs\/missing.png/);
  assert.match(problems.join('\n'), /bare URL/);
});
