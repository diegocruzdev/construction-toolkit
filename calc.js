(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Toolkit = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const positive = x => Number.isFinite(x) && x > 0;
  const nonnegative = x => Number.isFinite(x) && x >= 0;
  function requireAll(values, predicate, code) {
    if (!values.every(predicate)) throw new Error(code);
  }
  function checked(values) {
    requireAll(values, nonnegative, 'range');
  }
  function openingsArea(rows) {
    if (!Array.isArray(rows)) throw new Error('openingsInput');
    let total=0;
    for (const row of rows) {
      if (!row || !positive(row.width) || !positive(row.height) || !Number.isInteger(row.count) || row.count<1) throw new Error('openingsInput');
      total+=row.width*row.height*row.count;
    }
    checked([total]);return total;
  }
  function masonry(v) {
    requireAll([v.length, v.height, v.pieceLength, v.pieceHeight, v.thickness], positive, 'dimensions');
    checked([v.openings, v.columns, v.beams, v.joint, v.waste, v.mortarWaste, v.contact, v.piecePrice, v.mortarPrice]);
    if(v.contact > 100) throw new Error('contact');
    const gross = v.length * v.height;
    const net = gross - v.openings - v.columns - v.beams;
    if (!(net > 0)) throw new Error('net');
    const l = v.pieceLength / 100, h = v.pieceHeight / 100, j = v.joint / 100, t = v.thickness / 100;
    const modularArea = (l+j)*(h+j);
    const basePieces = net / modularArea;
    const pieces = Math.ceil(basePieces * (1+v.waste/100)-1e-9);
    // Approximation: full-depth geometric joints scaled by the user-entered effective contact fraction.
    const mortarBase = Math.max(0, net*t*(1-l*h/modularArea)) * v.contact/100;
    const mortar = mortarBase*(1+v.mortarWaste/100);
    const cost = pieces*v.piecePrice + mortar*v.mortarPrice;
    checked([gross,net,basePieces,pieces,mortarBase,mortar,cost]);
    return {gross,net,basePieces,pieces,mortarBase,mortar,cost};
  }
  // Sheet quantities by area only, useful for specialty panels without assuming their assembly.
  function panelTakeoff(v) {
    requireAll([v.length,v.height,v.panelWidth,v.panelHeight],positive,'dimensions');
    checked([v.openings,v.waste]);
    if(![1,2].includes(v.faces)) throw new Error('drywallRange');
    const gross=v.length*v.height, net=gross-v.openings;
    if(!(net>0)) throw new Error('net');
    const area=net*v.faces, panels=Math.ceil(area*(1+v.waste/100)/(v.panelWidth*v.panelHeight)-1e-9);
    checked([gross,net,area,panels]);return {gross,net,area,panels};
  }
  // Preliminary takeoff for a straight, non-loadbearing interior partition, one layer per face.
  function drywall(v) {
    requireAll([v.length,v.height,v.panelWidth,v.panelHeight,v.studLength,v.trackLength,v.studSpacing],positive,'dimensions');
    checked([v.openings,v.waste,v.extraStuds,v.extraTrack]);
    if (![1,2].includes(v.faces) || !Number.isSafeInteger(v.extraStuds) || v.studSpacing>61) throw new Error('drywallRange');
    if(v.studLength<v.height) throw new Error('studLengthError');
    const gross=v.length*v.height, net=gross-v.openings;
    if(!(net>0)) throw new Error('net');
    const area=net*v.faces, factor=1+v.waste/100;
    const round=x=>Math.ceil(x-1e-9);
    const panels=round(area*factor/(v.panelWidth*v.panelHeight));
    const studs=round((round(v.length/(v.studSpacing/100))+1+v.extraStuds)*factor);
    const trackMeters=2*v.length+v.extraTrack, tracks=round(trackMeters*factor/v.trackLength);
    const spacingFactor=61/v.studSpacing;
    // Approximate USG manual consumption at 61 cm, scaled for covered faces and closer studs.
    const panelScrews=round(area*12*spacingFactor*factor);
    const frameScrews=round(gross*10*spacingFactor*factor);
    const tape=area*1.05*factor, compound=area*.9*factor;
    checked([gross,net,area,panels,studs,trackMeters,tracks,panelScrews,frameScrews,tape,compound]);
    return {gross,net,area,panels,studs,trackMeters,tracks,panelScrews,frameScrews,tape,compound};
  }
  // Geometry and purchase quantities only. All dimensions and specification inputs are supplied by the user.
  function workTakeoff(v) {
    requireAll([v.count],positive,'dimensions');
    if(!Number.isSafeInteger(v.count))throw new Error('count');
    checked([v.waste,v.price]);
    const pos=(...x)=>requireAll(x,positive,'dimensions');
    const f=1+v.waste/100, ceil=x=>Math.ceil(x-1e-9);
    let net,qty,unit,area;
    switch(v.shape){
      case 'volume':pos(v.length,v.width,v.depth);net=v.length*v.width*v.depth*v.count;qty=net*f;unit='m³';break;
      case 'cylinder':pos(v.length,v.diameter);net=Math.PI*(v.diameter/2)**2*v.length*v.count;qty=net*f;unit='m³';break;
      case 'area':case 'box':case 'tile':case 'paint':
        pos(v.length,v.width);checked([v.excluded]);net=v.length*v.width*v.count-v.excluded;if(!(net>0))throw new Error('net');
        if(v.shape==='area'){qty=net*f;unit='m²'}
        if(v.shape==='box'){pos(v.coverage);qty=ceil(net*f/v.coverage);unit='box'}
        if(v.shape==='tile'){pos(v.tileLength,v.tileWidth);qty=ceil(net*f/(v.tileLength*v.tileWidth/10000));unit='pieces'}
        if(v.shape==='paint'){pos(v.coverage,v.coats);if(!Number.isSafeInteger(v.coats))throw new Error('count');qty=ceil(net*v.coats*f/v.coverage);unit='package'}
        break;
      case 'linear':case 'stock':case 'weight':
        pos(v.length);net=v.length*v.count;
        if(v.shape==='linear'){qty=net*f;unit='m'}
        if(v.shape==='stock'){pos(v.stockLength);qty=ceil(net*f/v.stockLength);unit='pieces'}
        if(v.shape==='weight'){pos(v.massPerM);qty=net*v.massPerM*f;unit='kg'}
        break;
      case 'opening':pos(v.length,v.width);area=v.length*v.width*v.count;net=v.count;qty=ceil(net*f);unit='pieces';break;
      case 'unit':net=v.count;qty=ceil(net*f);unit='pieces';break;
      default:throw new Error('invalid');
    }
    const cost=qty*v.price;
    checked([net,qty,cost]);if(area!==undefined)checked([area]);
    return {net,qty,unit,cost,area};
  }
  function concrete(v) {
    requireAll([v.length,v.width,v.depth,v.count],positive,'dimensions');
    if (!Number.isInteger(v.count)) throw new Error('count');
    checked([v.waste,v.price]);
    const net=v.length*v.width*v.depth/100*v.count;
    const qty=net*(1+v.waste/100),cost=qty*v.price;
    checked([net,qty,cost]); return {net,qty,cost};
  }
  function surface(v) {
    requireAll([v.length,v.width],positive,'dimensions'); checked([v.openings,v.waste,v.price]);
    const net=v.length*v.width-v.openings;
    if (!(net>0)) throw new Error('net');
    const qty=net*(1+v.waste/100),cost=qty*v.price;
    checked([net,qty,cost]); return {net,qty,cost};
  }
  function apu(items,rates,projectQty) {
    checked([rates.indirect,rates.profit,rates.tax,projectQty]);
    const lines=items.map(x=>{checked([x.qty,x.price]);const amount=x.qty*x.price;checked([amount]);return {...x,amount};});
    const direct=lines.reduce((s,x)=>s+x.amount,0), indirect=direct*rates.indirect/100;
    const profit=(direct+indirect)*rates.profit/100, subtotal=direct+indirect+profit;
    const tax=subtotal*rates.tax/100, unit=subtotal+tax, total=unit*projectQty;
    checked([direct,indirect,profit,subtotal,tax,unit,total]);
    return {lines,direct,indirect,profit,subtotal,tax,unit,total};
  }
  function summarizeWalls(entries) {
    const result={count:entries.length,pieces:0,net:0,mortar:0,groups:[],costs:[]};
    const groups=new Map(),costs=new Map();
    for(const entry of entries){
      const v=entry.wall,r=masonry(v);
      const key=[v.pieceType||'custom',v.pieceLength,v.pieceHeight,v.thickness].join('×');
      if(!groups.has(key))groups.set(key,{pieceType:v.pieceType||'custom',length:v.pieceLength,height:v.pieceHeight,thickness:v.thickness,pieces:0});
      groups.get(key).pieces+=r.pieces;
      if(!costs.has(entry.currency))costs.set(entry.currency,{currency:entry.currency,amount:0,partial:false,priced:false});
      const c=costs.get(entry.currency);c.amount+=r.cost;c.priced||=v.piecePrice>0||v.mortarPrice>0;c.partial||=v.piecePrice===0||(r.mortar>0&&v.mortarPrice===0);
      result.pieces+=r.pieces;result.net+=r.net;result.mortar+=r.mortar;
    }
    result.groups=[...groups.values()];result.costs=[...costs.values()];checked([result.pieces,result.net,result.mortar,...result.costs.map(c=>c.amount)]);return result;
  }
  return {openingsArea,masonry,panelTakeoff,drywall,workTakeoff,concrete,surface,apu,summarizeWalls};
});
