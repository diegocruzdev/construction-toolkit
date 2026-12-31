const {test}=require('node:test');
const assert=require('node:assert/strict');
const catalog=require('../catalog.js');
test('unique IDs and complete price references',()=>{
 assert.equal(new Set(catalog.entries.map(x=>x.id)).size,catalog.entries.length);
 assert.match(catalog.consulted,/^\d{4}-\d{2}-\d{2}$/);
 for(const x of catalog.entries){assert.ok(x.es && x.en && x.unitEs && x.unitEn && x.source);assert.ok(Number.isFinite(x.price) && x.price>0);assert.equal(x.currency,'MXN');assert.ok(x.vatIncluded===true || x.vatIncluded===null);assert.ok(['cdmx','coapa','online'].includes(x.scope));assert.equal(new URL(x.url).protocol,'https:');}
});
test('masonry price references preserve expected unit of sale',()=>{
 for(const x of catalog.entries.filter(i=>i.masonry)){assert.equal(x.unitEs,'pza');assert.equal(x.masonry,true);assert.equal(x.wall,undefined);}
});
test('mortar bag is never labeled as wet mortar volume',()=>assert.equal(catalog.entries.find(x=>x.id==='mortar').unitEs,'saco 50 kg'));

test('steel price references remain in metric tonnes',()=>{for(const x of catalog.entries.filter(x=>x.piecesPerTon)){assert.equal(x.unitEs,'tonelada');assert.ok(x.piecesPerTon>0);}});

test('masonry presets have distinct ids, positive editable dimensions and verifiable references',()=>{
 assert.equal(catalog.pieces.length,29);
 assert.equal(new Set(catalog.pieces.map(x=>x.id)).size,catalog.pieces.length);
 for(const p of catalog.pieces){for(const x of [p.pieceLength,p.pieceHeight,p.thickness,p.joint])assert.ok(x>0);assert.equal(new URL(p.url).protocol,'https:');if(p.priceRef)assert.equal(catalog.entries.find(x=>x.id===p.priceRef).unitEs,'pza');}
 assert.equal(catalog.pieces.find(p=>p.id==='hd702791').basis,'module');
 assert.equal(catalog.pieces.find(p=>p.id==='hd301004').joint,.2);
});

test('complete reviewed Home Depot panel category and additional listings',()=>{
 const p=catalog.drywallPanels;
 const category=['103065','173945','400783','808745','808739','746780','433718','128910','119072','119073','808742','808736','103067'];
 assert.equal(p.length,17);
 assert.equal(new Set(p.map(x=>x.sku)).size,17);
 for(const sku of category)assert.ok(p.some(x=>x.sku===sku),'missing category SKU '+sku);
 for(const x of p){assert.ok(x.width>0&&x.height>0&&x.thicknessMm>0);assert.ok(x.url.endsWith(x.sku)||x.url.includes(x.sku+'?'));assert.ok(x.es&&x.en);const ref=catalog.entries.find(e=>e.id===x.id);if(x.price===null){assert.equal(x.scope,'unavailable');assert.equal(ref,undefined)}else assert.equal(ref.price,x.price)}
 assert.equal(p.filter(x=>x.system==='eps').length,2);
 assert.equal(p.filter(x=>x.price===null).length,3);
});
