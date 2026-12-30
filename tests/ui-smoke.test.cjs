// Lightweight DOM stub: verifies render paths and state transitions, not browser layout.
const {test}=require('node:test'), assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
test('all six tabs render and APU can be imported into a local budget',()=>{
 class El{
  constructor(tag){this.tag=tag;this.children=[];this.style={};this.classList={toggle(){}};this.value='';this.textContent=''}
  append(...xs){this.children.push(...xs)} replaceChildren(...xs){this.children=[...xs]} setAttribute(){} remove(){} click(){this.onclick?.()}
  querySelectorAll(tag){return this.children.flatMap(x=>x instanceof El?[...(x.tag===tag?[x]:[]),...x.querySelectorAll(tag)]:[])}
  querySelector(tag){return this.querySelectorAll(tag)[0]}
 }
 const els=Object.fromEntries(['title','intro','footer','repo','tabs','editor','output','language'].map(k=>[k,new El('div')]));
 const mem=new Map();
 const ctx=vm.createContext({Toolkit:require('../calc.js'),MaterialCatalog:require('../catalog.js'),Budget:require('../budget.js'),document:{body:new El('body'),documentElement:{},getElementById:k=>els[k],createElement:t=>new El(t)},localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},window:{confirm:()=>true,alert:()=>{}},console});
 const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1];
 vm.runInContext(source,ctx);
 assert.equal(els.tabs.children.length,6);
 assert.equal(els.editor.querySelectorAll('details').length,2);
 assert.ok(els.editor.querySelectorAll('details').every(x=>x.open===false));
 vm.runInContext("state.wall.openingRows=[{type:'door',width:.9,height:2.1,count:1}];calculate()",ctx);
 assert.ok(Math.abs(vm.runInContext('state.wall.openings',ctx)-1.89)<1e-9);
 vm.runInContext("state.wall.openingMode='manual';state.wall.manualOpeningArea=2.5;calculate()",ctx);
 assert.equal(vm.runInContext('state.wall.openings',ctx),2.5);
 for(let i=0;i<6;i++){els.tabs.children[i].click();assert.ok(els.output.children.length>0);}
 vm.runInContext("mode='apu';state.apu.name='Muro';state.apu.projectQty=3;state.apu.items=[{name:'Block',category:'material',unit:'pza',qty:2,price:50}];render();addApuToBudget(Toolkit.apu(state.apu.items,state.apu,state.apu.projectQty))",ctx);
 const saved=JSON.parse(mem.get('construction-toolkit-projects-v1'));
 assert.equal(saved.projects.length,1);assert.equal(saved.projects[0].lines[0].price,100);assert.equal(saved.projects[0].lines[0].qty,3);assert.equal(saved.projects[0].lines[0].apu.items.length,1);
});
