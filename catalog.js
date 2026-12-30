// Point-in-time public list-price references, not a market average or a live quotation.
(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.MaterialCatalog=data;})(typeof globalThis==='object'?globalThis:this,function(){
const base='https://preciosdematerialesdeconstruccion.com.mx/';
const entry=(id,es,en,unitEs,unitEn,price,path,wall=null)=>({id,es,en,unitEs,unitEn,price,currency:'MXN',vatIncluded:true,source:'Precios de Materiales de Construcción',url:base+path,wall});
return {region:'Ciudad de México',consulted:'2026-12-30',entries:[
entry('block12','Block hueco 12 × 20 × 40 cm','Hollow concrete block 12 × 20 × 40 cm','pza','unit',17.42,'blocks/2140-block-hueco-de-concreto-12-x-20-x-40-pza.html',{thickness:12,length:39,height:19}),
entry('block15','Block hueco 15 × 20 × 40 cm','Hollow concrete block 15 × 20 × 40 cm','pza','unit',18.42,'blocks/2141-block-hueco-de-concreto-15-x-20-x-40-pza.html',{thickness:15,length:39,height:19}),
entry('block20','Block hueco 20 × 20 × 40 cm','Hollow concrete block 20 × 20 × 40 cm','pza','unit',26.05,'blocks/2142-block-hueco-de-concreto-20-x-20-x-40-pza.html',{thickness:20,length:39,height:19}),
entry('brick','Tabique rojo recocido 6 × 12 × 24 cm','Fired red clay brick 6 × 12 × 24 cm','pza','unit',5.61,'blocks/2671-tabique-de-barro-rojo-6x12x24-pza.html',{thickness:12,length:24,height:6}),
entry('cement','Cemento gris Tolteca 50 kg','Tolteca grey cement 50 kg','saco 50 kg','50 kg bag',298,'cemento/504-cemento-gris-tolteca-saco-de-50kg.html'),
entry('mortar','Mortero Tolteca 50 kg','Tolteca mortar 50 kg','saco 50 kg','50 kg bag',233,'mortero/561-mortero-tolteca-saco-de-50-kg.html'),
entry('sand','Arena a granel','Bulk sand','m³','m³',832,'granel/5-arena-por-1-m3-granel.html'),
entry('gravel','Grava ½ y ¾ a granel','Bulk ½ and ¾ gravel','m³','m³',1092,'granel/2950-grava-de-1-2-y-3-4-x-1-m3-granel.html')
]};});
