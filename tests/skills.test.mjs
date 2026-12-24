import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('poster and reader use the five distinct original liquid levels',()=>{
 const page=readFileSync('dist/index.html','utf8');
 const levels=[...page.matchAll(/data-depth="(\d+)"/g)].map(m=>Number(m[1]));
 const expected=[246,211,149,135,94];
 assert.deepEqual(levels,[...expected,...expected]);
});
