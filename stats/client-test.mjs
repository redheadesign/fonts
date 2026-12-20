import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for(const file of ['index.html','collections.js','sw.js','mcp/index.html']){
 const code=readFileSync(new URL('../'+file,import.meta.url),'utf8');
 assert.doesNotMatch(code,/workers\.dev|fonts\.perasperadastra\.ru|perasperadastranew|counts\.js|sendBeacon/);
 if(file==='index.html')assert.ok(code.includes('https://raw.githubusercontent.com/redheadesign/fonts/files/'));
}
