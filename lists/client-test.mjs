import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source=readFileSync(new URL('../collections.js',import.meta.url),'utf8');
const storage=new Map();
const FONTS=['golos-text','3270'].map(slug=>({7:slug}));
const api=runInNewContext(source.replace('return {journal,','return {encode,decode,keep,stored,site,journal,')+'\nsharedFonts',{
 location:new URL('https://redheadesign.github.io/fonts/?test=1#/collect'),
 URL,URLSearchParams,FONTS,lsGet:(key,fallback)=>storage.get(key)??fallback,
 lsSet:(key,value)=>storage.set(key,value)
});
assert.equal(api.site,'https://redheadesign.github.io/fonts/');
const hash=api.encode('Тест & #1',['golos-text','3270']);
const row=api.decode(new URL(api.site+hash).hash);
assert.equal(row.name,'Тест & #1');
assert.equal(row.fonts.length,2);
assert.equal(api.decode('#/collection?fonts=../bad'),null);
api.keep(row);
api.keep(row);
assert.equal(api.stored().length,1);
assert.equal(api.stored()[0].hash,hash);
