#!/usr/bin/env node
/**
 * Unity UI Kit — template linter.  Run: npm test   (or: node scripts/lint.js [files...])
 *
 * Enforces the SKILL.md rules on templates/*.html:
 *   1. every unity-* class exists in unity-ui-kit.css
 *   2. no <style> blocks
 *   3. inline style="" only for the SKILL.md "ALLOWED INLINE STYLES" exceptions
 *   4. the required <head> setup is present (Public Sans, Material Symbols, kit CSS, kit JS)
 *
 * snippets.html (the gallery) is checked for rule 1 only — it has its own demo chrome.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'unity-ui-kit.css'), 'utf8');
const defined = new Set([...css.matchAll(/\.(unity-[\w-]+)/g)].map(m => m[1]));

const ALLOWED_STYLE = [
  /^width:\s*\d+(\.\d+)?%;?$/,                                   // progress bar value
  /^grid-template-columns:\s*repeat\(\d+,\s*1fr\);?$/,           // unity-form-grid columns
  /^width:\s*\d+px;?$/,                                          // fixed <th> width
  /^flex-direction:\s*row;?$/,                                   // sidebar page layout
  /^flex:\s*1;\s*display:\s*flex;\s*flex-direction:\s*column;?$/, // main column beside sidebar
  /^margin-top:\s*48px;?$/,                                      // secondary layout example
];

const REQUIRED_HEAD = [
  [/family=Public\+Sans/, 'Public Sans font link'],
  [/Material\+Symbols\+Outlined/, 'Material Symbols font link'],
  [/unity-ui-kit\.css/, 'unity-ui-kit.css stylesheet'],
  [/unity-ui-kit\.js/, 'unity-ui-kit.js script'],
];

const args = process.argv.slice(2);
const files = args.length
  ? args
  : ['snippets.html', ...fs.readdirSync(path.join(root, 'templates'))
      .filter(f => f.endsWith('.html'))
      .map(f => path.join('templates', f))];

let errors = 0;
function report(file, line, msg) { errors++; console.log(`${file}:${line}  ${msg}`); }

for (const rel of files) {
  const html = fs.readFileSync(path.resolve(root, rel), 'utf8');
  const isGallery = path.basename(rel) === 'snippets.html';
  const lineOf = idx => html.slice(0, idx).split('\n').length;

  for (const m of html.matchAll(/class="([^"]*)"/g)) {
    for (const c of m[1].split(/\s+/)) {
      if (c.startsWith('unity-') && !defined.has(c)) report(rel, lineOf(m.index), `unknown class "${c}"`);
    }
  }
  if (isGallery) continue;

  for (const m of html.matchAll(/<style\b/g)) report(rel, lineOf(m.index), '<style> block not allowed');
  for (const m of html.matchAll(/\sstyle="([^"]*)"/g)) {
    const s = m[1].trim();
    if (!ALLOWED_STYLE.some(r => r.test(s))) report(rel, lineOf(m.index), `inline style not allowed: style="${s}"`);
  }
  for (const [re, what] of REQUIRED_HEAD) {
    if (!re.test(html)) report(rel, 1, `missing required ${what}`);
  }
}

if (errors) {
  console.log(`\n${errors} problem(s) found.`);
  process.exit(1);
}
console.log(`OK — ${files.length} file(s) pass the SKILL.md rules.`);
