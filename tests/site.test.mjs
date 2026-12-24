import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const base = process.env.PAGES_URL ? new URL(process.env.PAGES_URL).pathname.replace(/\/*$/, '/') : '/';
const html = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');

test('homepage has a real intro, featured work and working relative navigation', () => {
  const page = html('index.html');
  assert.match(page, /Farzan Shiati Balasbaneh/);
  assert.match(page, /Graphic Designer/);
  assert.match(page, /A visual introduction/);
  assert.ok(page.includes(`href="${base}work/"`));
  assert.ok(page.includes(`href="${base}cv/Faarzan-CV-1405.pdf"`));
  assert.ok(page.includes(`src="${base}resume/portrait.webp"`));
});

test('selected work and about routes exist as static Pages output', () => {
  assert.match(html('work/index.html'), /A visual introduction/);
  assert.match(html('about/index.html'), /Govacho/);
  assert.ok(statSync(new URL('../dist/cv/Faarzan-CV-1405.pdf', import.meta.url)).size > 1_000_000);
});
