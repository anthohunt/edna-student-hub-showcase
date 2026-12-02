#!/usr/bin/env node
// Checks that the showcase stays consistent and free of private data.
// No dependencies: runs on plain Node.js 20+.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MAX_IMAGE_BYTES = 600 * 1024;
export const IMAGE_EXT = /\.(png|jpe?g|gif|webp|svg)$/i;

// Files that describe the review itself are allowed to quote what they found.
const PRIVATE_SCAN_EXCLUDE = [/^docs\/audit-/, /^docs\/revue-/, /^scripts\//, /^test\//];

export const PRIVATE_PATTERNS = [
  { name: 'e-mail address', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { name: 'local Unix path', re: /\/(home|Users)\/[A-Za-z0-9._-]+/ },
  { name: 'local Windows path', re: /[A-Za-z]:\\(Users|Documents and Settings)\\/ },
  { name: 'IPv4 address', re: /\b(?:\d{1,3}\.){3}\d{1,3}\b/ },
  { name: 'Google Drive link', re: /drive\.google\.com/i },
  { name: 'API key or token', re: /\b(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,})/ },
  { name: 'former employer name', re: /\bDell\b/ },
];

/** Markdown links and images: returns [{ image, alt, target, line }]. */
export function extractLinks(markdown) {
  const out = [];
  const re = /(!?)\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  markdown.split('\n').forEach((text, i) => {
    for (const m of text.matchAll(re)) {
      out.push({ image: m[1] === '!', alt: m[2], target: m[3], line: i + 1 });
    }
    for (const m of text.matchAll(/<img\s[^>]*src="([^"]+)"[^>]*>/g)) {
      const alt = /alt="([^"]*)"/.exec(m[0]);
      out.push({ image: true, alt: alt ? alt[1] : '', target: m[1], line: i + 1 });
    }
  });
  return out;
}

/** GitHub-style anchors of the headings of a Markdown file. */
export function headingAnchors(markdown) {
  return markdown
    .split('\n')
    .filter((l) => /^#{1,6}\s/.test(l))
    .map((l) =>
      l
        .replace(/^#+\s+/, '')
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .replace(/\s/g, '-'),
    );
}

export function sectionCount(markdown) {
  return markdown.split('\n').filter((l) => /^##\s/.test(l)).length;
}

/** URLs written as plain text instead of a Markdown link. */
export function bareUrls(markdown) {
  const found = [];
  markdown.split('\n').forEach((text, i) => {
    const stripped = text.replace(/\]\([^)]*\)/g, '](...)').replace(/<[^>]+>/g, '');
    if (/https?:\/\//.test(stripped)) found.push(i + 1);
  });
  return found;
}

export function findPrivateData(text) {
  const hits = [];
  text.split('\n').forEach((line, i) => {
    for (const { name, re } of PRIVATE_PATTERNS) {
      if (re.test(line)) hits.push({ name, line: i + 1 });
    }
  });
  return hits;
}

/** Checks one README and returns a list of problems. */
export function checkReadme(file, root, { exists = existsSync } = {}) {
  const problems = [];
  const md = readFileSync(join(root, file), 'utf8');
  const anchors = headingAnchors(md);
  for (const link of extractLinks(md)) {
    const where = `${file}:${link.line}`;
    if (link.image && !link.alt.trim()) problems.push(`${where} image without alt text: ${link.target}`);
    if (/^(https?:|mailto:)/.test(link.target)) continue;
    if (link.target.startsWith('#')) {
      if (!anchors.includes(link.target.slice(1))) problems.push(`${where} anchor not found: ${link.target}`);
      continue;
    }
    const path = link.target.split('#')[0];
    if (!exists(join(root, path))) problems.push(`${where} missing file: ${path}`);
  }
  for (const line of bareUrls(md)) problems.push(`${file}:${line} bare URL, use a Markdown link`);
  return problems;
}

function trackedFiles(root) {
  return execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
}

export function runAll(root) {
  const problems = [];
  const files = trackedFiles(root);

  for (const readme of ['README.md', 'README.fr.md']) {
    if (!files.includes(readme)) problems.push(`${readme} is missing`);
    else problems.push(...checkReadme(readme, root));
  }

  const en = readFileSync(join(root, 'README.md'), 'utf8');
  const fr = readFileSync(join(root, 'README.fr.md'), 'utf8');
  if (!en.includes('(README.fr.md)')) problems.push('README.md does not link to README.fr.md');
  if (!fr.includes('(README.md)')) problems.push('README.fr.md does not link to README.md');
  if (sectionCount(en) !== sectionCount(fr)) {
    problems.push(`README.md has ${sectionCount(en)} sections, README.fr.md has ${sectionCount(fr)}`);
  }

  if (!files.includes('LICENSE')) problems.push('LICENSE is missing');
  if (files.some((f) => f.startsWith('.claude/'))) problems.push('local agent settings (.claude/) are tracked');

  for (const f of files) {
    if (IMAGE_EXT.test(f) && statSync(join(root, f)).size > MAX_IMAGE_BYTES) {
      problems.push(`${f} is larger than ${MAX_IMAGE_BYTES / 1024} KB`);
    }
    if (PRIVATE_SCAN_EXCLUDE.some((re) => re.test(f))) continue;
    if (/\.(png|jpe?g|gif|webp)$/i.test(f)) continue;
    for (const hit of findPrivateData(readFileSync(join(root, f), 'utf8'))) {
      problems.push(`${f}:${hit.line} looks like private data (${hit.name})`);
    }
  }
  return problems;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const problems = runAll(root);
  if (problems.length) {
    console.error(problems.map((p) => `- ${p}`).join('\n'));
    console.error(`\n${problems.length} problem(s) found.`);
    process.exit(1);
  }
  console.log('Showcase checks passed.');
}
