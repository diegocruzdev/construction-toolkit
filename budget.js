(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Budget=api;})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const num=n=>Number.isFinite(n)&&n>=0;
const str=x=>typeof x==='string';
const code=x=>str(x)&&/^[A-Z]{3}$/.test(x);
function validSnapshot(a){return a&&code(a.currency)&&Array.isArray(a.items)&&a.items.every(i=>i&&str(i.name)&&str(i.unit)&&str(i.category)&&num(i.qty)&&num(i.price)&&num(i.amount))&&[a.indirect,a.profit,a.tax,a.direct,a.unit].every(num);}
function validLine(x){return x&&str(x.chapter)&&str(x.name)&&str(x.unit)&&num(x.qty)&&num(x.price)&&(x.apu===undefined||validSnapshot(x.apu));}
function newProject(name,currency){if(!code(currency))throw Error('currency');return {id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),name,currency,lines:[]};}
function summarize(project){
 if(!project||!code(project.currency)||!Array.isArray(project.lines))throw Error('project');
 const groups=new Map();let total=0;
 const lines=project.lines.map(x=>{if(!validLine(x)||x.apu&&x.apu.currency!==project.currency)throw Error('invalid');const amount=x.qty*x.price;if(!num(amount))throw Error('range');const chapter=x.chapter.trim();groups.set(chapter,(groups.get(chapter)||0)+amount);total+=amount;return {...x,amount}});
 if(!num(total))throw Error('range');
 return {lines,groups:[...groups].map(([chapter,amount])=>({chapter,amount})),total};
}
function fromApu(apu,calc,currency,chapter){
 if(!code(currency)||!validLine({chapter,name:apu.name,unit:apu.unit,qty:apu.projectQty,price:calc.unit}))throw Error('invalid');
 return {chapter,name:apu.name,unit:apu.unit,qty:apu.projectQty,price:calc.unit,apu:{currency,items:calc.lines.map(i=>({name:i.name,category:i.category,unit:i.unit,qty:i.qty,price:i.price,amount:i.amount,catalogPrice:i.catalogPrice||false})),indirect:apu.indirect,profit:apu.profit,tax:apu.tax,direct:calc.direct,unit:calc.unit}};
}
function load(raw){
 let p=JSON.parse(raw);
 if(!p||!Array.isArray(p.projects)||typeof p.selected!=='string')throw Error('backup');
 const ids=new Set();
 for(const x of p.projects){if(!x||!str(x.id)||!str(x.name)||ids.has(x.id))throw Error('backup');ids.add(x.id);summarize(x);}
 if(p.projects.length&&!ids.has(p.selected))throw Error('backup');return p;
}
function safeText(v){const s=String(v??'');return /^[\s\u0000-\u001f]*[=+\-@]/.test(s)?"'"+s:s}
function csv(project,lang){
 const r=summarize(project),es=lang==='es';
 const esc=value=>'"'+String(value).replace(/"/g,'""')+'"';
 const row=values=>values.map(esc).join(';');
 const number=x=>new Intl.NumberFormat(es?'es-MX':'en-US',{useGrouping:false,maximumFractionDigits:12}).format(x);
 let rows=[row([es?'Proyecto':'Project',safeText(project.name),project.currency]),row(es?['Partida','Concepto','Unidad','Cantidad','Precio unitario','Importe']:['Chapter','Work item','Unit','Quantity','Unit price','Amount'])];
 for(const i of r.lines)rows.push(row([safeText(i.chapter),safeText(i.name),safeText(i.unit),number(i.qty),number(i.price),number(i.amount)]));
 for(const g of r.groups)rows.push(row([es?'Subtotal':'Subtotal',safeText(g.chapter),'','','',number(g.amount)]));
 rows.push(row(['TOTAL','','','','',number(r.total)]));
 return '\uFEFF'+rows.join('\r\n');
}
return {newProject,summarize,fromApu,load,csv};
});
