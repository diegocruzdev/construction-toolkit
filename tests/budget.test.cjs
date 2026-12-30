const {test}=require('node:test');const assert=require('node:assert/strict');
const B=require('../budget.js'),C=require('../calc.js');
const p=()=>({id:'1',name:'Obra',currency:'MXN',lines:[{chapter:'A',name:'Muro',unit:'m²',qty:2,price:50},{chapter:'A',name:'Acabado',unit:'m²',qty:3,price:20},{chapter:'B',name:'Concreto',unit:'m³',qty:2,price:100}]});
test('budget groups and total',()=>{let r=B.summarize(p());assert.equal(r.total,360);assert.deepEqual(r.groups,[{chapter:'A',amount:160},{chapter:'B',amount:200}]);});
test('invalid negative amounts rejected',()=>{const x=p();x.lines[0].qty=-2;assert.throws(()=>B.summarize(x));});
test('APU snapshot uses full unit price and project quantity',()=>{const a={name:'Muro',unit:'m²',projectQty:5,indirect:10,profit:10,tax:0,items:[{name:'Block',category:'material',unit:'pza',qty:2,price:50}]},r=C.apu(a.items,a,a.projectQty);let line=B.fromApu(a,r,'MXN','Mampostería');assert.equal(line.price,121);assert.equal(line.qty,5);assert.equal(line.apu.items.length,1);assert.equal(B.summarize({currency:'MXN',lines:[line]}).total,605);});
test('backup validation and duplicate IDs',()=>{const x={selected:'1',projects:[p()]};assert.deepEqual(B.load(JSON.stringify(x)),x);assert.throws(()=>B.load(JSON.stringify({...x,projects:[p(),p()]})));});
test('CSV is Excel compatible and neutralizes formula injection',()=>{const x=p();x.lines[0].name='=1+2';let s=B.csv(x,'es');assert.ok(s.startsWith('\uFEFF'));assert.ok(s.includes('"\'=1+2"'));assert.ok(s.includes('"TOTAL";"";"";"";"";"360"'));});
