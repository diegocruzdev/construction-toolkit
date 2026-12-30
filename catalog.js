// Point-in-time public list-price references, not a market average or a live quotation.
(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.MaterialCatalog=data;})(typeof globalThis==='object'?globalThis:this,function(){
const base='https://preciosdematerialesdeconstruccion.com.mx/';
const entry=(id,es,en,unitEs,unitEn,price,path,wall=null)=>({id,es,en,unitEs,unitEn,price,currency:'MXN',vatIncluded:true,scope:'cdmx',source:'Precios de Materiales de Construcción',url:base+path,wall});
const hd=(id,es,en,unitEs,unitEn,price,path,scope='online',piecesPerTon=null)=>({id,es,en,unitEs,unitEn,price,currency:'MXN',vatIncluded:null,scope,source:'The Home Depot México',url:'https://www.homedepot.com.mx/'+path,piecesPerTon});
return {region:'Ciudad de México',consulted:'2026-12-30',entries:[
entry('block12','Block hueco 12 × 20 × 40 cm','Hollow concrete block 12 × 20 × 40 cm','pza','unit',17.42,'blocks/2140-block-hueco-de-concreto-12-x-20-x-40-pza.html',{thickness:12,length:39,height:19}),
entry('block15','Block hueco 15 × 20 × 40 cm','Hollow concrete block 15 × 20 × 40 cm','pza','unit',18.42,'blocks/2141-block-hueco-de-concreto-15-x-20-x-40-pza.html',{thickness:15,length:39,height:19}),
entry('block20','Block hueco 20 × 20 × 40 cm','Hollow concrete block 20 × 20 × 40 cm','pza','unit',26.05,'blocks/2142-block-hueco-de-concreto-20-x-20-x-40-pza.html',{thickness:20,length:39,height:19}),
entry('brick','Tabique rojo recocido 6 × 12 × 24 cm','Fired red clay brick 6 × 12 × 24 cm','pza','unit',5.61,'blocks/2671-tabique-de-barro-rojo-6x12x24-pza.html',{thickness:12,length:24,height:6}),
entry('cement','Cemento gris Tolteca 50 kg','Tolteca grey cement 50 kg','saco 50 kg','50 kg bag',298,'cemento/504-cemento-gris-tolteca-saco-de-50kg.html'),
entry('mortar','Mortero Tolteca 50 kg','Tolteca mortar 50 kg','saco 50 kg','50 kg bag',233,'mortero/561-mortero-tolteca-saco-de-50-kg.html'),
entry('sand','Arena a granel','Bulk sand','m³','m³',832,'granel/5-arena-por-1-m3-granel.html'),
entry('gravel','Grava ½ y ¾ a granel','Bulk ½ and ¾ gravel','m³','m³',1092,'granel/2950-grava-de-1-2-y-3-4-x-1-m3-granel.html'),
hd('rebar3','Varilla corrugada R-42 3/8″ (12 m)','R-42 rebar 3/8″ (12 m)','tonelada','metric tonne',20532,'p/varilla-corrugada-recta-r-42-3-8-12-metros-1-tonelada-cumplimiento-nom-251-r42-177788','online',149),
hd('rebar4','Varilla corrugada R-42 1/2″ (12 m)','R-42 rebar 1/2″ (12 m)','tonelada','metric tonne',20532,'p/varilla-corrugada-recta-r-42-1-2-12-metros-1-tonelada-cumplimiento-nom-251-r42-178907','online',84),
hd('rebar5','Varilla corrugada R-42 5/8″ (12 m)','R-42 rebar 5/8″ (12 m)','tonelada','metric tonne',19140,'p/varilla-corrugada-recta-r-42-5-8-12-metros-1-tonelada-r42-179194?storeId=10351','online',53),
hd('rebar6','Varilla corrugada R-42 3/4″ (6/8″), 12 m','R-42 rebar 3/4″ (6/8″), 12 m','tonelada','metric tonne',20532,'p/varilla-corrugada-recta-r-42-3-4-12-metros-1-tonelada-cumplimiento-nom-251-r42-480919','online',37),
hd('rebar8','Varilla corrugada R-42 1″ (12 m)','R-42 rebar 1″ (12 m)','tonelada','metric tonne',20532,'es-es/p/varilla-corrugada-recta-r-42-1-12-metros-1-tonelada-cumplimiento-nom-251-r42-482588','online',21),
hd('wireRod','Alambrón de acero 1/4″ (6.35 mm)','Steel wire rod 1/4″ (6.35 mm)','kg','kg',23,'p/alambron-de-acero-1-4-o-635-mm-025o-venta-por-kilo-01-abr-749917'),
hd('tieWire','Alambre recocido calibre 16','Annealed tie wire gauge 16','kg','kg',28,'p/alambre-recocido-cal16-1-kg-calibre-16-462843?storeId=10351'),
hd('cement25','Cemento Extra gris Cemex 25 kg','Cemex Extra grey cement 25 kg','saco 25 kg','25 kg bag',142,'b/materiales-de-construccion/basicos-de-construccion/cemento','coapa'),
hd('mortar25','Mortero Óptimo Cemex 25 kg','Cemex Óptimo mortar 25 kg','saco 25 kg','25 kg bag',130,'p/cemex-mortero-optimo-cemex-25kg-534833'),
hd('concrete25','Concreto seco premezclado Cemex 25 kg','Cemex dry premixed concrete 25 kg','saco 25 kg','25 kg bag',144,'p/cemex-cemento-gris-premezclado-para-concreto-listo-para-uso-saco-25-kg-seco-131123'),
hd('sand6','Carga de arena 6 m³','Bulk sand truckload 6 m³','carga 6 m³','6 m³ load',4386,'p/carga-completa-de-arena-6m3-202860','coapa'),
hd('gravel6','Carga de grava 6 m³','Bulk gravel truckload 6 m³','carga 6 m³','6 m³ load',4534,'p/carga-completa-de-grava-6m3-202879'),
hd('paint19','Pintura Berelinte vinil acrílica blanca mate 19 L','Berelinte white matte vinyl acrylic paint 19 L','cubeta 19 L','19 L pail',2595,'p/berelinte-pintura-vinil-acrilica-berel-base-pastel-blanco-19-l-berelinte-7-103911'),
hd('paint19premium','Pintura Berelex One Hand blanca mate 19 L','Berelex One Hand white matte paint 19 L','cubeta 19 L','19 L pail',3985,'p/berelex-one-hand-pintura-berel-berelex-one-hand-vinil-acrilica-interior-exterior-19l-color-blanco-mate-berelex-one-hand-117095?storeId=10351'),
hd('waterproof5','Impermeabilizante acrílico IMPAC 5000 blanco 5 años 19 L','IMPAC 5000 white acrylic waterproofing 5 years 19 L','cubeta 19 L','19 L pail',1515,'p/impac-impermeabilizante-acrilico-fibratado-impac-5000-5-anos-blanco-19-l-169004'),
hd('waterproof7','Impermeabilizante acrílico IMPAC Ultra terracota 7 años 19 L','IMPAC Ultra terracotta acrylic waterproofing 7 years 19 L','cubeta 19 L','19 L pail',1999,'p/impac-impermeabilizante-acrilico-fotosensible-impac-ultra-7-anos-terracota-19-l-130169'),
hd('seal19','Sellador acrílico IMPAC 19 L','IMPAC acrylic primer 19 L','cubeta 19 L','19 L pail',959,'s/impermeabilizante%20acr%C3%ADlico?pag=3')
]};});
