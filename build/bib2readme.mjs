#!/usr/bin/env node
/**
 * bib2readme.mjs — parses BIBLIOGRAPHY.bib and regenerates the
 * "## 📚 Bibliography & Resources" section in README.md in-place.
 *
 * Usage:  node scripts/bib2readme.mjs
 * Re-run any time BIBLIOGRAPHY.bib changes.
 */

import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const bibPath = join(root, 'BIBLIOGRAPHY.bib');
const readmePath = join(root, 'README.md');

// ─── Parse .bib entries ──────────────────────────────────────────────────────
const bib = readFileSync(bibPath, 'utf8');

// Match @type{key, ... } blocks
const entryRe = /@\w+\{([^,]+),([^@]+)/g;
// Match field = {value} allowing nested braces one level deep (for \url{...})
const fieldRe = /(\w+)\s*=\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g;


const entries = [];
for (const [, , body] of bib.matchAll(entryRe)) {
    const fields = {};
    for (const [, key, val] of body.matchAll(fieldRe)) {
        // Strip LaTeX \url{...} wrappers, outer {} org-name wrappers, and whitespace
        fields[key.trim()] = val
            .replace(/\\url\{([^}]+)\}/g, '$1')
            .replace(/^\{(.*)\}$/, '$1')
            .replace(/\s+/g, ' ')
            .trim();
    }
    if (fields.title) entries.push(fields);
}

// ─── Build the new section ───────────────────────────────────────────────────
const lines = [
    '## 📚 Bibliography & Resources',
    '',
    'The following sources directly inform the design constraints and solidarity mission of this project.',
    'Full machine-readable citations are in **[BIBLIOGRAPHY.bib](BIBLIOGRAPHY.bib)**.',
    '',
];

for (const e of entries) {
    const author = e.author ? `*${e.author}.*` : '';
    const url = e.howpublished || '';
    const note = e.note ? ` — _${e.note}_` : '';
    const urlMd = url ? `[${e.title}](${url})` : `**${e.title}**`;
    lines.push(`- ${urlMd}${author ? ' ' + author : ''}${note}`);
}

lines.push('');
lines.push('');

// ─── Splice into README between markers ──────────────────────────────────────
const readme = readFileSync(readmePath, 'utf8');

// Use the section heading as the start marker and the next `---` or end-of-file as the end
const START = /^## 📚 Bibliography.*$/m;
// End marker: next `---` separator OR next `## ` heading
const END = /\n---\n\n## 📜/m;

const startMatch = readme.match(START);
if (!startMatch) {
    console.error('Could not find "## 📚 Bibliography" section in README.md');
    process.exit(1);
}

const startIdx = startMatch.index;
const endMatch = readme.slice(startIdx).match(END);
const endIdx = endMatch
    ? startIdx + endMatch.index + 1  // keep the leading \n
    : readme.length;

const newSection = lines.join('\n');
const updated =
    readme.slice(0, startIdx) +
    newSection +
    readme.slice(endIdx);

writeFileSync(readmePath, updated, 'utf8');
console.log(`✅  Bibliography section updated — ${entries.length} entries written.`);
