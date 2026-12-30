const {test}=require('node:test');
const assert=require('node:assert/strict');
const catalog=require('../catalog.js');
test('unique IDs and complete price references',()=>{
 assert.equal(new Set(catalog.entries.map(x=>x.id)).size,catalog.entries.length);
 assert.match(catalog.consulted,/^\d{4}-\d{2}-\d{2}$/);
 for(const x of catalog.entries){assert.ok(x.es && x.en && x.unitEs && x.unitEn && x.source);assert.ok(Number.isFinite(x.price) && x.price>0);assert.equal(x.currency,'MXN');assert.ok(x.vatIncluded===true || x.vatIncluded===null);assert.ok(['cdmx','coapa','online'].includes(x.scope));assert.equal(new URL(x.url).protocol,'https:');}
});
test('masonry price references preserve expected unit of sale',()=>{
 for(const x of catalog.entries.filter(i=>i.wall)){assert.equal(x.unitEs,'pza');assert.ok(x.wall.length>0 && x.wall.height>0 && x.wall.thickness>0);}
});
test('mortar bag is never labeled as wet mortar volume',()=>assert.equal(catalog.entries.find(x=>x.id==='mortar').unitEs,'saco 50 kg'));

test('steel price references remain in metric tonnes',()=>{for(const x of catalog.entries.filter(x=>x.piecesPerTon)){assert.equal(x.unitEs,'tonelada');assert.ok(x.piecesPerTon>0);}});
