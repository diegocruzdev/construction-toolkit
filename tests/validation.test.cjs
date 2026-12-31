const {test}=require('node:test');
const assert=require('node:assert/strict');
const C=require('../calc.js'), B=require('../budget.js');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
// Fixed, independently hand-computed expected values; see VALIDATION.md.
test('reference wall: 9 m × 2.6 m, modular area 0.08 m², 5% extra',()=>{
 const r=C.masonry({length:9,height:2.6,pieceLength:39,pieceHeight:19,thickness:12,joint:1,waste:5,mortarWaste:10,contact:100,openings:0,columns:0,beams:0,piecePrice:15,mortarPrice:0});
 close(r.net,23.4);close(r.basePieces,292.5);assert.equal(r.pieces,308);close(r.cost,4620);close(r.mortar,.227799);
});
test('reference concrete: four 1 × 1 × 0.3 m footings, 5% extra',()=>{
 const r=C.workTakeoff({shape:'volume',length:1,width:1,depth:.3,count:4,waste:5,price:2500});
 close(r.net,1.2);close(r.qty,1.26);close(r.cost,3150);
 const a=C.concrete({length:1,width:1,depth:30,count:4,waste:5,price:2500});
 close(a.qty,1.26);close(a.cost,3150);
});
test('reference finishes: 20 m², 2 m² exclusions, 10% extra, 1.5 m² per box',()=>{
 const v={length:5,width:4,excluded:2,count:1,waste:10,coverage:1.5,price:350};
 const r=C.workTakeoff({...v,shape:'box'});close(r.net,18);assert.equal(r.qty,14);close(r.cost,4900);
 const s=C.surface({length:5,width:4,openings:2,waste:10,price:200});close(s.qty,19.8);close(s.cost,3960);
});
test('reference pipe: 12 m run, stock length 3 m, 10% extra',()=>{
 const r=C.workTakeoff({shape:'stock',length:12,count:1,waste:10,stockLength:3,price:100});
 assert.equal(r.qty,5);close(r.cost,500);
});
test('reference drywall: 4 m × 2.4 m, two faces, boards 1.2 × 2.4 m',()=>{
 const r=C.drywall({length:4,height:2.4,faces:2,panelWidth:1.2,panelHeight:2.4,openings:0,waste:10,studLength:3,trackLength:3,studSpacing:61,extraStuds:0,extraTrack:0});
 close(r.area,19.2);assert.equal(r.panels,8);assert.equal(r.studs,9);assert.equal(r.tracks,3);assert.equal(r.panelScrews,254);assert.equal(r.frameScrews,106);close(r.tape,22.176);close(r.compound,19.008);
});
test('reference APU and budget: 100 direct cost, 10% overhead, 10% profit, 16% tax',()=>{
 const r=C.apu([{name:'Material',category:'material',qty:2,price:50}],{indirect:10,profit:10,tax:16},5);
 close(r.direct,100);close(r.indirect,10);close(r.profit,11);close(r.subtotal,121);close(r.tax,19.36);close(r.unit,140.36);close(r.total,701.8);
 const p=B.newProject('Example','MXN');p.lines=[{chapter:'A',name:'Material',unit:'m²',qty:5,price:140.36},{chapter:'B',name:'Other',unit:'m',qty:2,price:50}];close(B.summarize(p).total,801.8);
});
test('calculation procedures are rendered in both languages and trust section is accessible',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
 class El{
  constructor(tag){this.tag=tag;this.children=[];this.style={};this.classList={toggle(){}};this.value='';this.textContent=''}
  append(...x){this.children.push(...x)} replaceChildren(...x){this.children=x} setAttribute(){} remove(){}
  querySelectorAll(tag){return this.children.flatMap(x=>x instanceof El?[...(x.tag===tag?[x]:[]),...x.querySelectorAll(tag)]:[])}
  querySelector(tag){return this.querySelectorAll(tag)[0]}
 }
 const els=Object.fromEntries(['title','intro','footer','repo','tabs','editor','output','language','mobile-result','trust'].map(k=>[k,new El('div')]));
 const ctx=vm.createContext({Toolkit:C,MaterialCatalog:require('../catalog.js'),Budget:B,document:{body:new El('body'),documentElement:{},getElementById:k=>els[k]||els.editor.querySelectorAll('button').find(x=>x.id===k),createElement:t=>new El(t)},localStorage:{getItem:()=>null,setItem(){}},window:{confirm:()=>true,alert:()=>{}},console});
 const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1];vm.runInContext(source,ctx);
 const text=el=>[el.textContent,...el.children.map(x=>x instanceof El?text(x):x)].join(' ');
 vm.runInContext('mode="wall";render();Object.assign(state.wall,{length:9,height:2.6,pieceLength:39,pieceHeight:19,thickness:12});calculate()',ctx);
 assert.match(text(els.output),/Ver procedimiento de cálculo/);assert.match(text(els.output),/307?\.125|308/);assert.match(text(els.trust),/Reportar un error/);
 vm.runInContext("lang='en';render()",ctx);assert.match(text(els.output),/View calculation steps/);assert.match(text(els.trust),/Report a bug/);
 vm.runInContext("mode='foundation';render();Object.assign(state.foundation.rows[0],{length:1,width:1,depth:.3,count:4,waste:5,price:2500});calculate()",ctx);
 assert.match(text(els.output),/View calculation steps/);assert.match(text(els.output),/1\.26/);
});
