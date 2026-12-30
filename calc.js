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
  return {openingsArea,masonry,concrete,surface,apu};
});
