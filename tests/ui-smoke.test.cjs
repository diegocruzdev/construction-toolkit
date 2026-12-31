// Lightweight DOM stub: verifies render paths and state transitions, not browser layout.
const {test}=require('node:test'), assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
test('all seven tabs render and APU can be imported into a local budget',()=>{
 class El{
  constructor(tag){this.tag=tag;this.children=[];this.style={};this.classList={toggle(){}};this.value='';this.textContent=''}
  append(...xs){this.children.push(...xs)} replaceChildren(...xs){this.children=[...xs]} setAttribute(){} remove(){} click(){this.onclick?.()}
  querySelectorAll(tag){return this.children.flatMap(x=>x instanceof El?[...(x.tag===tag?[x]:[]),...x.querySelectorAll(tag)]:[])}
  querySelector(tag){return this.querySelectorAll(tag)[0]}
 }
 const els=Object.fromEntries(['title','intro','footer','repo','tabs','editor','output','language','mobile-result'].map(k=>[k,new El('div')]));
 const mem=new Map();
 const ctx=vm.createContext({Toolkit:require('../calc.js'),MaterialCatalog:require('../catalog.js'),Budget:require('../budget.js'),document:{body:new El('body'),documentElement:{},getElementById:k=>els[k]||els.editor.querySelectorAll('button').find(x=>x.id===k),createElement:t=>new El(t)},localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},window:{confirm:()=>true,alert:()=>{}},console});
 const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1];
 vm.runInContext(source,ctx);
 assert.equal(els.tabs.children.length,7);
 assert.equal(els.editor.querySelectorAll('details').length,2);
 assert.ok(els.editor.querySelectorAll('details').every(x=>x.open===false));
 assert.ok(vm.runInContext("['length','height','pieceLength','pieceHeight','thickness'].every(k=>Number.isNaN(state.wall[k]))",ctx));
 assert.equal(els.editor.querySelectorAll('input').filter(x=>x.value==='').length,5);
 assert.ok(!('preset' in vm.runInContext('state.wall',ctx)));
 assert.equal(els.output.children[1].textContent,'Introduce las medidas para calcular.');
 vm.runInContext("choosePiece('hd702791')",ctx);
 assert.deepEqual(Array.from(vm.runInContext('[state.wall.pieceLength,state.wall.pieceHeight,state.wall.thickness,state.wall.joint,state.wall.piecePrice]',ctx)),[39,19,12,1,15]);
 vm.runInContext("choosePiece('hd301004')",ctx);
 assert.deepEqual(Array.from(vm.runInContext('[state.wall.pieceLength,state.wall.pieceHeight,state.wall.thickness,state.wall.joint,state.wall.piecePrice]',ctx)),[61,20,15,.2,0]);
 vm.runInContext("choosePiece('custom');state.wall.joint=1",ctx);
 vm.runInContext("Object.assign(state.wall,{length:9,height:2.6,pieceLength:39,pieceHeight:19,thickness:12});calculate()",ctx);
 assert.equal(vm.runInContext('Toolkit.masonry(state.wall).pieces',ctx),308);
 assert.equal(els['mobile-result'].hidden,false);
 assert.equal(els['mobile-result'].children[0].textContent,'308 piezas');
 els.tabs.children[4].click();
 const filter=els.editor.querySelectorAll('select')[0];
 filter.value='steel';filter.onchange();
 assert.equal(els.editor.querySelectorAll('article').length,7);
 const search=els.editor.querySelector('input');search.value='alambron';search.oninput({target:search});
 assert.equal(els.editor.querySelectorAll('article').length,1);
 search.value='';filter.value='masonry';filter.onchange();
 assert.equal(els.editor.querySelectorAll('article').length,19);
 els.editor.querySelectorAll('button').find(b=>b.textContent==='Usar precio en muros').click();
 assert.equal(vm.runInContext('state.wall.piecePrice',ctx),15);
 assert.deepEqual(Array.from(vm.runInContext('[state.wall.length,state.wall.height,state.wall.pieceLength,state.wall.pieceHeight,state.wall.thickness]',ctx)),[9,2.6,39,19,12]);
 vm.runInContext("state.wall.openingRows=[{type:'door',width:.9,height:2.1,count:1}];calculate()",ctx);
 assert.ok(Math.abs(vm.runInContext('state.wall.openings',ctx)-1.89)<1e-9);
 vm.runInContext("state.wall.openingMode='manual';state.wall.manualOpeningArea=2.5;calculate()",ctx);
 assert.equal(vm.runInContext('state.wall.openings',ctx),2.5);
 els.editor.querySelectorAll('button').find(b=>b.textContent==='Limpiar').click();
 assert.ok(vm.runInContext('Number.isNaN(state.wall.length)',ctx));
 assert.equal(els['mobile-result'].hidden,true);
 vm.runInContext("Object.assign(state.wall,{length:12.4,height:2.6,pieceLength:39,pieceHeight:19,thickness:12});calculate()",ctx);
 els.editor.querySelectorAll('button').find(b=>b.textContent==='Sumar muro y calcular otro').click();
 assert.equal(vm.runInContext('wallList.length',ctx),1);
 assert.ok(vm.runInContext('Number.isNaN(state.wall.length)',ctx));
 assert.equal(vm.runInContext('state.wall.pieceLength',ctx),39);
 vm.runInContext("Object.assign(state.wall,{length:8.98,height:2.6});calculate()",ctx);
 els.editor.querySelectorAll('button').find(b=>b.textContent==='Sumar muro y calcular otro').click();
 assert.equal(vm.runInContext('Toolkit.summarizeWalls(wallList).pieces',ctx),731);
 assert.equal(JSON.parse(mem.get('construction-toolkit-walls-v1')).length,2);
 els.output.querySelectorAll('button').find(b=>b.textContent==='Editar').click();
 vm.runInContext("state.wall.length=10;calculate()",ctx);
 els.editor.querySelectorAll('button').find(b=>b.textContent==='Guardar cambios del muro').click();
 assert.equal(vm.runInContext('wallList.length',ctx),2);
 assert.equal(vm.runInContext('wallList[0].wall.length',ctx),10);
 els.output.querySelectorAll('button').find(b=>b.textContent==='Quitar muro').click();
 assert.equal(vm.runInContext('wallList.length',ctx),1);
 for(let i=0;i<7;i++){els.tabs.children[i].click();assert.ok(els.output.children.length>0);}
 els.tabs.children[6].click();
 assert.equal(els.output.children[1].textContent,'Introduce las medidas para calcular.');
 vm.runInContext("Object.assign(state.drywall,{length:4,height:2.5});calculate()",ctx);
 assert.equal(els['mobile-result'].children[0].textContent,'8 piezas');
 assert.equal(vm.runInContext('Toolkit.drywall(state.drywall).studs',ctx),9);
 els.output.querySelectorAll('button').find(b=>b.textContent==='Enviar cantidades a APU').click();
 assert.equal(vm.runInContext('state.apu.items.length',ctx),7);
 assert.equal(vm.runInContext('state.apu.projectQty',ctx),10);
 assert.equal(vm.runInContext('state.apu.items[0].price',ctx),217);
 els.tabs.children[6].click();
 const presets=els.editor.querySelectorAll('select')[0];
 assert.equal(presets.children.length,19);
 presets.value='dryCovintec2';presets.onchange();
 assert.equal(vm.runInContext('state.drywall.faces',ctx),1);
 assert.equal(vm.runInContext('state.drywall.panelWidth',ctx),1.15);
 assert.equal(els['mobile-result'].children[0].textContent,'4 piezas');
 assert.ok(!els.output.querySelectorAll('strong').some(x=>x.textContent==='Postes metálicos'));
 els.output.querySelectorAll('button').find(b=>b.textContent==='Enviar cantidades a APU').click();
 assert.equal(vm.runInContext('state.apu.items.length',ctx),1);
 assert.equal(vm.runInContext('state.apu.items[0].price',ctx),945);
 els.tabs.children[6].click();
 const unavailable=els.editor.querySelectorAll('select')[0];unavailable.value='dryTypeX12';unavailable.onchange();
 assert.ok(els.editor.querySelectorAll('p').some(p=>p.textContent.includes('Sin precio verificado')));
 els.output.querySelectorAll('button').find(b=>b.textContent==='Enviar cantidades a APU').click();
 assert.equal(vm.runInContext('state.apu.items[0].price',ctx),0);
 els.tabs.children[6].click();
 const custom=els.editor.querySelectorAll('select')[0];custom.value='custom';custom.onchange();
 assert.ok(vm.runInContext('Number.isNaN(state.drywall.panelWidth)',ctx));
 assert.equal(els['mobile-result'].hidden,true);

 els.tabs.children[1].click();
 const ref=els.editor.querySelectorAll('select')[1];ref.value='concrete25';ref.onchange();
 const entries=els.editor.querySelectorAll('input');entries[1].value='12';entries[1].oninput();
 assert.equal(vm.runInContext('state.concrete.price',ctx),12000);
 els.tabs.children[3].click();
 const catalogSelector=els.editor.querySelectorAll('select')[1];catalogSelector.value='rebar3';catalogSelector.onchange();
 els.editor.querySelectorAll('button').find(b=>b.textContent==='Agregar material seleccionado').click();
 assert.equal(vm.runInContext('state.apu.items.at(-1).unit',ctx),'tonelada');
 vm.runInContext("mode='apu';state.apu.name='Muro';state.apu.projectQty=3;state.apu.items=[{name:'Block',category:'material',unit:'pza',qty:2,price:50}];render();addApuToBudget(Toolkit.apu(state.apu.items,state.apu,state.apu.projectQty))",ctx);
 const saved=JSON.parse(mem.get('construction-toolkit-projects-v1'));
 assert.equal(saved.projects.length,1);assert.equal(saved.projects[0].lines[0].price,100);assert.equal(saved.projects[0].lines[0].qty,3);assert.equal(saved.projects[0].lines[0].apu.items.length,1);
});
