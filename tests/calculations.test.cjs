const {test}=require('node:test');
const assert=require('node:assert/strict');
const {masonry,concrete,surface,apu}=require('../calc.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
const wall={length:9,height:2.6,openings:0,columns:0,beams:0,pieceLength:39,pieceHeight:19,thickness:12,joint:1,waste:5,mortarWaste:10,contact:100,piecePrice:15,mortarPrice:1200};
test('wall modular count and geometric joint volume',()=>{let r=masonry(wall);assert.equal(r.pieces,308);near(r.net,23.4);near(r.mortarBase,23.4*.12*(1-.39*.19/.08));});
test('disjoint openings and structural deductions',()=>{let r=masonry({...wall,openings:2,columns:1,beams:.4});near(r.net,20);assert.equal(r.pieces,263);});
test('zero joint produces zero mortar',()=>near(masonry({...wall,joint:0}).mortar,0));
test('contact fraction scales mortar',()=>near(masonry({...wall,contact:50}).mortar,masonry(wall).mortar/2));
test('reject invalid mortar contact, net area and dimensions',()=>{for(const x of [{contact:101},{openings:24},{pieceLength:0},{waste:-1}])assert.throws(()=>masonry({...wall,...x}));});
test('concrete volume and cost',()=>{let r=concrete({length:5,width:3,depth:10,count:2,waste:5,price:2000});near(r.net,3);near(r.qty,3.15);near(r.cost,6300);});
test('concrete count must be integral',()=>assert.throws(()=>concrete({length:1,width:1,depth:10,count:1.5,waste:0,price:0})));
test('surface quantity and area deduction',()=>{let r=surface({length:4,width:3,openings:2,waste:10,price:100});near(r.qty,11);near(r.cost,1100);});
test('APU sequential percentages and project quantity',()=>{let r=apu([{qty:2,price:50},{qty:1,price:40}],{indirect:10,profit:10,tax:0},3);near(r.direct,140);near(r.indirect,14);near(r.profit,15.4);near(r.unit,169.4);near(r.total,508.2);});
test('APU rejects negative and nonfinite inputs',()=>{assert.throws(()=>apu([{qty:-1,price:2}],{indirect:0,profit:0,tax:0},1));assert.throws(()=>apu([{qty:Infinity,price:2}],{indirect:0,profit:0,tax:0},1));});
test('guided door and window deductions from dimensions',()=>{
 const {openingsArea}=require('../calc.js');near(openingsArea([{width:.9,height:2.1,count:1},{width:1.2,height:1,count:2}]),4.29);
 near(openingsArea([]),0);assert.throws(()=>openingsArea([{width:0,height:1,count:1}]));assert.throws(()=>openingsArea([{width:1,height:1,count:1.5}]));
});

test('accumulate independent walls, grouping sizes and currencies without merging costs',()=>{
 const a={...wall,length:12.4},b={...wall,length:8.98,openingRows:[],openings:1.2};
 const {summarizeWalls}=require('../calc.js');
 const total=summarizeWalls([{currency:'MXN',wall:a},{currency:'MXN',wall:b}]);
 assert.equal(total.pieces,masonry(a).pieces+masonry(b).pieces);near(total.net,masonry(a).net+masonry(b).net);near(total.mortar,masonry(a).mortar+masonry(b).mortar);near(total.costs[0].amount,masonry(a).cost+masonry(b).cost);
 const split=summarizeWalls([{currency:'MXN',wall:a},{currency:'USD',wall:{...b,thickness:15,piecePrice:0}}]);
 assert.equal(split.groups.length,2);assert.equal(split.costs.length,2);assert.equal(split.costs[1].partial,true);
});

const {drywall}=require('../calc.js');
const partition={length:4,height:2.5,faces:2,panelWidth:1.22,panelHeight:2.44,studSpacing:61,studLength:3.05,trackLength:3.05,openings:0,waste:5,extraStuds:0,extraTrack:0};
test('drywall purchase quantities and consumables for a 4 × 2.5 m partition',()=>{
 const r=drywall(partition);
 assert.equal(r.area,20);assert.equal(r.panels,8);assert.equal(r.studs,9);assert.equal(r.tracks,3);
 assert.equal(r.panelScrews,252);assert.equal(r.frameScrews,105);near(r.tape,22.05);near(r.compound,18.9);
});
test('drywall one face keeps full frame; deductions only affect board coverage',()=>{
 const r=drywall(partition),one=drywall({...partition,faces:1}),door=drywall({...partition,openings:2,extraStuds:2,extraTrack:1});
 assert.equal(one.panels,4);assert.equal(one.studs,r.studs);assert.equal(one.tracks,r.tracks);
 assert.equal(door.area,16);assert.equal(door.panels,6);assert.ok(door.studs>r.studs);assert.equal(door.trackMeters,9);
 assert.ok(drywall({...partition,studSpacing:40.6}).studs>r.studs);
});
test('drywall rejects invalid openings, layers, spacing and short studs',()=>{
 for(const x of [{openings:10},{faces:3},{studSpacing:0},{studSpacing:62},{studLength:2.44},{extraStuds:1.5},{panelHeight:0},{waste:-1}])assert.throws(()=>drywall({...partition,...x}));
});

test('specialty panel takeoff uses real area without interior framing assumptions',()=>{
 const {panelTakeoff}=require('../calc.js');
 const r=panelTakeoff({length:4,height:2.5,faces:1,panelWidth:1.15,panelHeight:2.44,waste:5,openings:0});
 assert.equal(r.panels,4);assert.equal(r.area,10);assert.equal(r.studs,undefined);assert.equal(r.compound,undefined);
 assert.throws(()=>panelTakeoff({length:4,height:2.5,faces:1,panelWidth:1.15,panelHeight:2.44,waste:5,openings:10}));
});

const {workTakeoff}=require('../calc.js');
const work={count:1,waste:0,price:0,excluded:0};
test('work quantities for foundations and circular elements',()=>{
 near(workTakeoff({...work,shape:'volume',length:1.2,width:1.2,depth:.3,count:4}).qty,1.728);
 near(workTakeoff({...work,shape:'cylinder',length:2,diameter:.5}).qty,Math.PI*.125);
 near(workTakeoff({...work,shape:'weight',length:12,massPerM:.56,count:2}).qty,13.44);
});
test('work quantities for installation stock, flooring and opening counts',()=>{
 assert.equal(workTakeoff({...work,shape:'stock',length:11,stockLength:3}).qty,4);
 assert.equal(workTakeoff({...work,shape:'box',length:4,width:3,coverage:1.44,waste:10}).qty,10);
 assert.equal(workTakeoff({...work,shape:'tile',length:4,width:3,tileLength:60,tileWidth:60}).qty,34);
 const opening=workTakeoff({...work,shape:'opening',length:2.1,width:.9,count:3});
 assert.equal(opening.qty,3);near(opening.area,5.67);
 assert.equal(workTakeoff({...work,shape:'paint',length:4,width:3,coverage:10,coats:2}).qty,3);
});
test('work quantities reject invalid fields, exclusions and nonintegral counts',()=>{
 for(const patch of [{count:1.5},{waste:-1},{coverage:0},{excluded:12},{width:0}])assert.throws(()=>workTakeoff({...work,shape:'box',length:4,width:3,coverage:1.44,...patch}));
});
