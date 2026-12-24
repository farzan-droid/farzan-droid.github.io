import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
test('Résumé home preserves the poster, original portfolio destination and readable Persian content',()=>{
 const html=readFileSync('dist/index.html','utf8');
 for(const value of ['resume/poster.webp','dir="rtl"','گروه بازرگانی نیک آیین','Show Portfolio','https://drive.google.com/file/d/1mC3PEK64U-0WmiBWmmCVU_oWTC50jxNJ/view?usp=sharing','href="tel:', 'resume/portrait.webp']) assert.ok(html.includes(value),value);
 for(const [,file] of html.matchAll(/(resume\/[a-z]+\.webp)/g)) assert.ok(existsSync('dist/'+file),file);
 assert.ok(!html.includes('home-grid'));
});
