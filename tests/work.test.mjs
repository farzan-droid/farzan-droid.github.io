import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const base = process.env.PAGES_URL ? new URL(process.env.PAGES_URL).pathname.replace(/\/*$/, '/') : '/';
const output = (path) => new URL(`../dist/${path}/index.html`, import.meta.url);
const html = (path) => readFileSync(output(path), 'utf8');

test('Govacho detail credits collaboration and gives visitors verified studio destinations', () => {
  assert.ok(existsSync(output('work/govacho')), 'Govacho needs a real detail route');
  const page = html('work/govacho');
  assert.match(page, /Co-founder &amp; graphic designer/);
  assert.match(page, /collaborative studio work, not individual authorship/i);
  assert.match(page, /Typographic study — not game artwork/);
  assert.ok(page.includes('href="https://govachocom.vercel.app/"'));
  assert.ok(page.includes('href="https://govachocom.vercel.app/games/"'));
  assert.ok(page.includes(`href="${base}work/"`));
  assert.ok(page.includes('aria-current="page">Work</a>'));
  assert.match(page, /<h1[^>]*>Govacho/);
  assert.match(page, /<h2[^>]*>My role/);
  assert.match(page, /<link rel="canonical" href="https:\/\/[^\"]+\/work\/govacho\/"/);
});

test('home and work index lead into a real studio note without raw Markdown or filler projects', () => {
  for (const route of ['', 'work']) {
    const page = route ? html(route) : readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
    assert.ok(page.includes(`href="${base}work/govacho/"`), `${route || 'home'} should open the studio note`);
    assert.match(page, /Collaborative/);
  }
  const work = html('work');
  assert.match(work, /Typographic study — not game artwork/);
  assert.match(work, /Open graphic CV/);
  assert.ok(work.includes(`href="${base}cv/Faarzan-CV-1405.pdf"`));
  assert.doesNotMatch(work, /## My role|\[Visit Govacho|The next<br/);
  assert.match(work, /Personal \/ graphic résumé/);
});
