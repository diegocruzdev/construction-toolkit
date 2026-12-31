// Point-in-time public list-price references, not a market average or a live quotation.
(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.MaterialCatalog=data;})(typeof globalThis==='object'?globalThis:this,function(){
const base='https://preciosdematerialesdeconstruccion.com.mx/';
const entry=(id,es,en,unitEs,unitEn,price,path,masonry=false)=>({id,es,en,unitEs,unitEn,price,currency:'MXN',vatIncluded:true,scope:'cdmx',source:'Precios de Materiales de Construcción',url:base+path,masonry});
const hd=(id,es,en,unitEs,unitEn,price,path,scope='online',piecesPerTon=null)=>({id,es,en,unitEs,unitEn,price,currency:'MXN',vatIncluded:null,scope,source:'The Home Depot México',url:'https://www.homedepot.com.mx/'+path,piecesPerTon});

const retail='https://www.homedepot.com.mx/p/';
const proBlock='https://pro.homedepot.com.mx/pro/materiales-de-construccion/basicos-de-construccion/block/';
const proClay='https://pro.homedepot.com.mx/pro/materiales-de-construccion/basicos-de-construccion/ladrillo-y-productos-de-barro/';
// [thickness, height, length] in catalog titles; actual calculation dimensions are explicitly identified below.
const pieces=[];
const piece=(id,es,en,category,t,h,l,url,basis='listed',priceRef=null,joint=1)=>pieces.push({id,es,en,category,commercial:[t,h,l],thickness:t,pieceHeight:basis==='module'?h-1:h,pieceLength:basis==='module'?l-1:l,joint,basis,url,priceRef});
piece('hd702791','Block hueco 2 hoyos','Hollow block, 2 holes','concrete',12,20,40,retail+'block-12-x-20-x-40-5-pulgadas-2-hoyos-702791','module','hd702791');
piece('hd790547','Block hueco 2 hoyos','Hollow block, 2 holes','concrete',15,20,40,retail+'block-15-x-20-x-40-6-pulgadas-2-hoyos-790547','module','hd790547');
piece('hd798602','Block hueco 2 hoyos','Hollow block, 2 holes','concrete',20,20,40,retail+'block-20-x-20-x-40-8-pulgadas-2-hoyos-798602','module','hd798602');
piece('hd783712','Block hueco 3 hoyos','Hollow block, 3 holes','concrete',10,20,40,proBlock+'block-10x20x40-cm-783712','module');
piece('hd787497','Block hueco 3 hoyos','Hollow block, 3 holes','concrete',15,20,40,proBlock+'block-15x20x40-cm-787497','module');
piece('hd226869','Tabicón macizo Cemex','Solid concrete brick Cemex','concrete',12,7,24.5,'https://www.homedepot.com.mx/es-es/p/tabicon-pesado-226869-226869','listed','hd226869');
piece('hd126216','Block térmico Garca 3 hoyos','Garca thermal block, 3 holes','thermal',10,20,40,proBlock+'block-termico-4-3-hoyos-126216','module');
piece('hd126217','Block térmico Garca 2 hoyos','Garca thermal block, 2 holes','thermal',15,20,40,proBlock+'block-termico-6-2-hoyos-126217','module');
piece('hd126220','Block térmico Garca 3 hoyos','Garca thermal block, 3 holes','thermal',15,20,40,proBlock+'block-termico-6-3-hoyos-126220','module');
piece('hd126221','Block térmico Garca 2 hoyos','Garca thermal block, 2 holes','thermal',20,20,40,proBlock+'block-termico-8-2-hoyos-126221','module');
piece('hd301004','Hebel AAC4 concreto celular','Hebel AAC4 aerated concrete','aac',15,20,61,proBlock+'block-hebel-ac4-61x20x15cm-301004','listed',null,.2);
piece('hd301012','Hebel AAC4 concreto celular','Hebel AAC4 aerated concrete','aac',20,20,61,proBlock+'block-hebel-ac4-61-x-20-x-20-cm-301012','listed',null,.2);
piece('hd42348','Tabique Multex 6 Novaceramic','Novaceramic Multex 6 brick','clay',12,6,24,retail+'novaceramic-tabique-multex-6-6x12x24-42348','listed','hd42348');
piece('hd135111','Tabique Tabimax 12 Novaceramic','Novaceramic Tabimax 12 brick','clay',12,12,24,retail+'novaceramic-tabique-tabimax-12-12-x-12-x-24-cm-tabimax-12-135111','listed','hd135111');
piece('hd108203','Block Tabimax 15 Novaceramic','Novaceramic Tabimax 15 block','clay',15,12,24,retail+'novaceramic-block-tabimax-15-15-x-12-x-24-cm-tabimax-15-108203','listed','hd108203');
piece('hd135112','Tabicimbra 12 Novaceramic','Novaceramic Tabicimbra 12','clay',12,12,24,retail+'novaceramic-tabique-tabicimbra-12-12-x-12-x-24-cm-tabicimbra-12-135112','listed','hd135112');
piece('hd108204','Tabicimbra 15 Novaceramic','Novaceramic Tabicimbra 15','clay',15,12,24,retail+'novaceramic-tabique-tabicimbra-15-12-x-15-x-24-cm-tabicimbra-15-108204','listed','hd108204');
piece('hd433639','Novablock multiperforado 10','Novablock multi-perforated 10','clay',10,20,33,retail+'novaceramic-novablock-multiperforado-20-x-10-x-33-cm-10-nbm2010-433639','listed','hd433639');
piece('hd139118','Novablock multiperforado 12','Novablock multi-perforated 12','clay',12,20,33,retail+'novaceramic-novablock-multiperforado-12-20-x-12-x-33-cm-nbm2012-139118','listed','hd139118');
piece('hd433655','Ladrillo hueco Novaceramic 10','Novaceramic hollow brick 10','clay',10,20,33,retail+'novaceramic-ladrillo-10-20-x-10-cm-hueco-nbh2010-433655','listed','hd433655');
piece('hd139119','Novablock hueco 12','Novablock hollow 12','clay',12,20,33,retail+'novaceramic-novablock-hueco-12-20-x-12-x-33-hueco-nbh2012-139119','listed','hd139119');
piece('hd230912','Multex (tarima de 224 piezas)','Multex (224-unit pallet)','clay',12,12,24,retail+'tarima-224pz-multex-12x12x24-230912','listed',null);
piece('hd230913','Vintex (tarima de 224 piezas)','Vintex (224-unit pallet)','clay',12,12,24,retail+'tarima-224pz-vintex-12x12x24-230913','listed',null);
piece('hd686592','Barrotec Santa Clara','Santa Clara Barrotec','clay',10,20,30,proClay+'barroblock-rojo-10x30x20-cm-686592');
piece('hd195996','Barrotec Santa Clara','Santa Clara Barrotec','clay',10,30,30,proClay+'barroblock-10x30x30-cm-195996');
piece('hd204111','Barrotec Santa Clara','Santa Clara Barrotec','clay',15,20,30,proClay+'barroblock-15x30x20-cm-204111');
piece('hd686671','Barrotec Santa Clara','Santa Clara Barrotec','clay',20,20,30,proClay+'barroblock-rojo-20x30x20-cm-686671');
piece('hd120166','Ecomuro Ladrillera Mecanizada','Ladrillera Mecanizada Ecomuro','clay',15,20,40,proClay+'block-ecomuro-rojo-194-x-139-x-39-cm-120166','listed');
// Actual dimensions separately reported in Pro product specifications (cm).
for(const [id,t,h,l] of [['hd686592',10.1,20.1,30.1],['hd195996',10.1,30.1,30.1],['hd204111',14.9,20.1,30.1],['hd686671',19.8,20.1,30.1],['hd120166',13.9,19.4,39]]){Object.assign(pieces.find(p=>p.id===id),{thickness:t,pieceHeight:h,pieceLength:l})}
piece('localbrick','Tabique rojo recocido tradicional','Traditional fired red clay brick','clay',12,6,24,base+'blocks/2671-tabique-de-barro-rojo-6x12x24-pza.html','listed','brick');
const drywallPanels=[
  ["dryBoard", "103065", "Panel Rey Light Rey", "Panel Rey Light Rey", "1/2″", 12.7, 1.22, 2.44, "interior", 217, "p/panel-rey-panel-de-yeso-ligero-para-muros-y-cielos-interior-1-2-light-rey-103065"],
  ["dryStandard38", "433718", "Panel Rey estándar", "Panel Rey standard", "3/8″", 9.525, 1.22, 2.44, "interior", 221, "p/panel-rey-panel-de-yeso-estandar-para-muros-y-plafones-interior-122-x-244-m-3-8-800507-433718?storeId=10351"],
  ["dryUltra", "808745", "USG Tablaroca Ultralight", "USG Tablaroca Ultralight", "1/2″", 12.7, 1.22, 2.44, "interior", 248, "p/usg-panel-de-yeso-ultralight-para-muros-y-plafones-interior-122-x-244-cm-1-2-tbul13244-808745"],
  ["dryGuard", "746780", "Panel Rey Guard (humedad)", "Panel Rey Guard (moisture-resistant)", "1/2″", 12.7, 1.22, 2.44, "interior", 342, "p/panel-rey-panel-de-yeso-resistente-a-humedad-para-bano-y-cocina-interior-1-2-807609-746780"],
  ["dryMold", "808739", "USG Tablaroca Antimoho", "USG mold-resistant Tablaroca", "1/2″", 12.7, 1.22, 2.44, "interior", 429, "p/usg-panel-de-yeso-anti-moho-para-muros-y-plafones-interior-1-2-x-122-x-244-m-tbam13244-808739"],
  ["dryRF", "103067", "Panel Rey Fire Rey RF", "Panel Rey Fire Rey RF", "1/2″", 12.7, 1.22, 2.44, "interior", 286, "p/panel-rey-panel-de-yeso-rf-para-muros-interior-resistente-al-fuego-122-x-244-m-fire-rey-x-103067?storeId=10351"],
  ["dryTypeX", "932248", "USG Firecode tipo X", "USG Firecode type X", "5/8″", 15.9, 1.22, 2.44, "interior", 424, "p/usg-panel-de-yeso-para-muros-y-plafones-resistencia-al-fuego-tipo-x-122-x-244-m-tbfx15244-932248?storeId=10351"],
  ["dryFireMold", "808742", "USG Firecode Antimoho", "USG Firecode mold-resistant", "5/8″", 15.9, 1.22, 2.44, "interior", 534, "p/usg-panel-de-yeso-firecode-anti-moho-para-muros-y-plafones-interior-5-8-x-122-x-244-m-tbax15244-808742"],
  ["dryPerma", "173945", "Perma Base panel de cemento", "Perma Base cement board", "1/2″", 12.7, 1.22, 2.44, "cement", 815, "p/perma-base-panel-de-cemento-para-fachada-exterior-resistente-a-humedad-1-2-173945-173945"],
  ["dryDurock", "400783", "USG Durock Forte cemento", "USG Durock Forte cement board", "1/2″", 12.7, 1.22, 2.44, "cement", 1019, "p/tablero-de-cemento-usg-durock-forte-122-x-244-m-dkng13244-400783"],
  ["drySecurock", "128910", "USG Securock Glass-Mat exterior", "USG Securock Glass-Mat exterior", "1/2″", 12.7, 1.22, 2.44, "exterior", 1197, "p/usg-panel-de-yeso-con-fibra-de-vidrio-sheathing-para-exterior-resistente-a-humedad-1-2-128910"],
  ["dryGlass", "808736", "Panel Rey Glass Rey exterior", "Panel Rey Glass Rey exterior", "1/2″", 12.7, 1.22, 2.44, "exterior", 868, "p/panel-rey-panel-de-yeso-con-fibra-de-vidrio-para-exterior-resistente-a-humedad-1-2-x-122-x-244-m-803499-808736"],
  ["dryCovintec2", "119072", "Covintec ST 2″ poliestireno con malla", "Covintec ST 2″ EPS with mesh", "5 cm", 50, 1.15, 2.44, "eps", 945, "p/panel-para-muros-blanco-244-x-115-x-5-cm-covintec-st-2-x-115-x-244-m-119072"],
  ["dryCovintec3", "119073", "Covintec ST 3″ poliestireno con malla", "Covintec ST 3″ EPS with mesh", "7.5 cm", 75, 1.15, 2.44, "eps", 985, "p/panel-para-muros-blanco-244-x-115-x-75-cm-covintec-st-3-x-115-x-244-m-119073"],
  ["dryRegular12", "746650", "Panel Rey regular", "Panel Rey regular", "1/2″", 12.7, 1.22, 2.44, "interior", null, "https://pro.homedepot.com.mx/pro/materiales-de-construccion/sistema-ligero-de-construccion/panel-de-yeso-y-cemento/panel-de-yeso-estandar-1-2-746650"],
  ["dryGuard58", "103070", "Panel Rey Guard (humedad)", "Panel Rey Guard (moisture-resistant)", "5/8″", 15.9, 1.22, 2.44, "interior", null, "https://pro.homedepot.com.mx/pro/materiales-de-construccion/sistema-ligero-de-construccion/panel-de-yeso-y-cemento/panel-de-yeso-guard-panel-rey-azul-resistente-a-la-103070"],
  ["dryTypeX12", "933972", "USG Firecode tipo X", "USG Firecode type X", "1/2″", 12.7, 1.22, 2.44, "interior", null, "https://pro.homedepot.com.mx/pro/materiales-de-construccion/sistema-ligero-de-construccion/panel-de-yeso-y-cemento/tablero-de-yeso-tablarocafirecode-tipo-x-de-1-2-933972"]
]
.map(([id,sku,es,en,thickness,thicknessMm,width,height,system,price,path])=>({id,sku,es,en,thickness,thicknessMm,width,height,system,price,url:path.startsWith('https:')?path:'https://www.homedepot.com.mx/'+path,scope:price===null?'unavailable':sku==='932248'?'online':'coapa'}));
return {region:'Ciudad de México',consulted:'2026-12-30',pieces,drywallPanels,entries:[
{...hd('hd702791','Block hueco 12 × 20 × 40 cm (2 hoyos)','Hollow concrete block 12 × 20 × 40 cm (2 holes)','pza','unit',15,'p/block-12-x-20-x-40-5-pulgadas-2-hoyos-702791','coapa'),masonry:true},
{...hd('hd790547','Block hueco 15 × 20 × 40 cm (2 hoyos)','Hollow concrete block 15 × 20 × 40 cm (2 holes)','pza','unit',21.4,'p/block-15-x-20-x-40-6-pulgadas-2-hoyos-790547','coapa'),masonry:true},
{...hd('hd798602','Block hueco 20 × 20 × 40 cm (2 hoyos)','Hollow concrete block 20 × 20 × 40 cm (2 holes)','pza','unit',23.9,'p/block-20-x-20-x-40-8-pulgadas-2-hoyos-798602','coapa'),masonry:true},
entry('block12','Block hueco 12 × 20 × 40 cm','Hollow concrete block 12 × 20 × 40 cm','pza','unit',17.42,'blocks/2140-block-hueco-de-concreto-12-x-20-x-40-pza.html',true),
entry('block15','Block hueco 15 × 20 × 40 cm','Hollow concrete block 15 × 20 × 40 cm','pza','unit',18.42,'blocks/2141-block-hueco-de-concreto-15-x-20-x-40-pza.html',true),
entry('block20','Block hueco 20 × 20 × 40 cm','Hollow concrete block 20 × 20 × 40 cm','pza','unit',26.05,'blocks/2142-block-hueco-de-concreto-20-x-20-x-40-pza.html',true),
entry('brick','Tabique rojo recocido 6 × 12 × 24 cm','Fired red clay brick 6 × 12 × 24 cm','pza','unit',5.61,'blocks/2671-tabique-de-barro-rojo-6x12x24-pza.html',true),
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
hd('seal19','Sellador acrílico IMPAC 19 L','IMPAC acrylic primer 19 L','cubeta 19 L','19 L pail',959,'s/impermeabilizante%20acr%C3%ADlico?pag=3'),
{...hd("hd226869","Tabicón macizo Cemex 12 × 7 × 24.5 cm","Cemex solid concrete brick 12 × 7 × 24.5 cm","pza","unit",5,"p/tabicon-pesado-226869-226869","coapa"),masonry:true},
{...hd("hd42348","Tabique Multex 6 Novaceramic 12 × 6 × 24 cm","Novaceramic Multex 6 brick 12 × 6 × 24 cm","pza","unit",4.8,"p/novaceramic-tabique-multex-6-6x12x24-42348","coapa"),masonry:true},
{...hd("hd135111","Tabique Tabimax 12 Novaceramic 12 × 12 × 24 cm","Novaceramic Tabimax 12 brick 12 × 12 × 24 cm","pza","unit",8.4,"p/novaceramic-tabique-tabimax-12-12-x-12-x-24-cm-tabimax-12-135111","coapa"),masonry:true},
{...hd("hd108203","Block Tabimax 15 Novaceramic 15 × 12 × 24 cm","Novaceramic Tabimax 15 block 15 × 12 × 24 cm","pza","unit",10.7,"p/novaceramic-block-tabimax-15-15-x-12-x-24-cm-tabimax-15-108203","coapa"),masonry:true},
{...hd("hd135112","Tabicimbra 12 Novaceramic 12 × 12 × 24 cm","Novaceramic Tabicimbra 12 12 × 12 × 24 cm","pza","unit",7.6,"p/novaceramic-tabique-tabicimbra-12-12-x-12-x-24-cm-tabicimbra-12-135112","coapa"),masonry:true},
{...hd("hd108204","Tabicimbra 15 Novaceramic 15 × 12 × 24 cm","Novaceramic Tabicimbra 15 15 × 12 × 24 cm","pza","unit",8.8,"p/novaceramic-tabique-tabicimbra-15-12-x-15-x-24-cm-tabicimbra-15-108204","coapa"),masonry:true},
{...hd("hd433639","Novablock multiperforado 10 × 20 × 33 cm","Novablock multi-perforated 10 × 20 × 33 cm","pza","unit",14.3,"p/novaceramic-novablock-multiperforado-20-x-10-x-33-cm-10-nbm2010-433639","coapa"),masonry:true},
{...hd("hd139118","Novablock multiperforado 12 × 20 × 33 cm","Novablock multi-perforated 12 × 20 × 33 cm","pza","unit",16.2,"p/novaceramic-novablock-multiperforado-12-20-x-12-x-33-cm-nbm2012-139118","coapa"),masonry:true},
{...hd("hd433655","Ladrillo hueco Novaceramic 10 × 20 × 33 cm","Novaceramic hollow brick 10 × 20 × 33 cm","pza","unit",13.2,"p/novaceramic-ladrillo-10-20-x-10-cm-hueco-nbh2010-433655","coapa"),masonry:true},
{...hd("hd139119","Novablock hueco 12 × 20 × 33 cm","Novablock hollow 12 × 20 × 33 cm","pza","unit",15.4,"p/novaceramic-novablock-hueco-12-20-x-12-x-33-hueco-nbh2012-139119","coapa"),masonry:true},
hd("hd230912","Tarima Multex 224 pzas","Multex 224-unit pallet","tarima 224 pzas","224-unit pallet",2032,"p/tarima-224pz-multex-12x12x24-230912","coapa"),
hd("hd230913","Tarima Vintex 224 pzas","Vintex 224-unit pallet","tarima 224 pzas","224-unit pallet",2109,"p/tarima-224pz-vintex-12x12x24-230913","coapa"),
...drywallPanels.filter(p=>p.price!==null).map(p=>({id:p.id,es:p.es+' '+p.thickness+' · '+p.width+' × '+p.height+' m',en:p.en+' '+p.thickness+' · '+p.width+' × '+p.height+' m',unitEs:'pza',unitEn:'unit',price:p.price,currency:'MXN',vatIncluded:null,scope:p.scope,source:'The Home Depot México',url:p.url,sku:p.sku})),
hd('dryStud244','Poste Perfirey calibre 26, 6.35 cm × 2.44 m','Perfirey 26-ga stud 6.35 cm × 2.44 m','pza','unit',59,'p/poste-para-estructura-de-muros-interiores-lamina-galvanizada-635-cm-x-244-m-poste-metalico-perfirey-calibre-26-de-635-cm-x-2-376228?storeId=10351'),
hd('dryStud305','Poste Perfirey calibre 26, 6.35 cm × 3.05 m','Perfirey 26-ga stud 6.35 cm × 3.05 m','pza','unit',74,'p/poste-metalico-para-soporte-de-muros-interiores-lamina-galvanizada-635-cm-x-305-m-poste-metalico-perfirey-calibre-26-de-635-cm-x-3-704161?storeId=10351'),
hd('dryTrack','Canal de amarre ligero 6.35 × 2.38 cm × 3.05 m','Light gauge track 6.35 × 2.38 cm × 3.05 m','pza','unit',75,'es-es/p/perfil-canal-de-amarre-ligero-plata-635-x-238-x-305-cm-cng04-442983'),
hd('dryScrews','Tornillos Hillman para panel #6 × 1-1/8″','Hillman drywall screws #6 × 1-1/8″','caja 500 pzas','500-unit box',95,'p/hillman-tornillos-phillips-negro-6-x-1-1-8-tablaroca-paquete-de-500-piezas-48976-139502'),
hd('dryTape','Cinta de papel para juntas 5.08 cm × 76.25 m','Paper joint tape 5.08 cm × 76.25 m','rollo 76.25 m','76.25 m roll',109,'p/cinta-papel-para-juntas-de-yeso-refuerzo-de-uniones-508-cm-x-7625-m-343956-343956'),
hd('dryCompound','Compuesto USG para juntas, pasta premezclada','USG premixed joint compound','caja 21.8 kg','21.8 kg box',507,'p/usg-compuesto-para-juntas-panel-de-yeso-multiuso-blanco-caja-218-kg-adrm21800-122605?storeId=10351'),
{...hd('instPvc2','Amanco PVC sanitario 2″ × 3 m','Amanco sanitary PVC 2″ × 3 m','pza','unit',89,'p/amanco-wavin-tuberia-sanitaria-de-pvc-2-3m-942848-482172'),workKind:'sanitary',stockLength:3},
{...hd('instPvc6','Amanco PVC sanitario 5 cm × 6 m','Amanco sanitary PVC 5 cm × 6 m','pza','unit',165,'p/amanco-wavin-tubo-sanitario-5-x-600-cm-blanco-amanco-942720-386054','coapa'),workKind:'sanitary',stockLength:6},
{...hd('instDwv','Futura PVC DWV sanitario 2″ × 3 m','Futura sanitary DWV PVC 2″ × 3 m','pza','unit',125,'p/futura-tuberia-pvc-dwv-2x3-m-682479'),workKind:'sanitary',stockLength:3},
{...hd('instCpvc12','Amanco CPVC hidráulico 1/2″ × 3 m','Amanco CPVC water pipe 1/2″ × 3 m','pza','unit',39.10,'p/amanco-wavin-tuberia-hidraulica-cpvc-1-2-3m-para-agua-940002-286011'),workKind:'hydraulic',stockLength:3},
{...hd('instCpvc34','Amanco CPVC hidráulico 3/4″ × 3 m','Amanco CPVC water pipe 3/4″ × 3 m','pza','unit',62.10,'p/amanco-wavin-tuberia-hidraulica-cpvc-3-4-3m-para-agua-940005-286038'),workKind:'hydraulic',stockLength:3},
{...hd('instCpvc1','Amanco CPVC hidráulico 1″ × 3 m','Amanco CPVC water pipe 1″ × 3 m','pza','unit',102.35,'p/amanco-wavin-tubo-cpvc-1-x-3-mts-107338-107338'),workKind:'hydraulic',stockLength:3},
{...hd('instCopperL','Tubo cobre tipo L 1/2″ × 6.10 m','Type L copper tube 1/2″ × 6.10 m','pza','unit',871.53,'p/tubo-de-cobre-tipo-l-1-2-pulgada-x-610-m-803500-803500'),workKind:'gasPipe',stockLength:6.1},
{...hd('finishTurin','Daltile Turín porcelanato 60 × 60 cm','Daltile Turin porcelain tile 60 × 60 cm','caja 1.44 m²','1.44 m² box',329.76,'p/daltile-piso-porcelanato-turin-60-x-60-cm-beige-caja-con-144-m2-turin-142024'),workKind:'porcelain',coverage:1.44},
{...hd('finishMilan','Tendenzza Milán Nero porcelanato 60 × 60 cm','Tendenzza Milan Nero porcelain tile 60 × 60 cm','caja 1.44 m²','1.44 m² box',646.56,'p/tendenzza-piso-porcelanato-milan-nero-60-x-60-cm-negro-caja-con-144-m2-pp401s-213006'),workKind:'porcelain',coverage:1.44},
{...hd('finishCarrara','Tendenzza Carrara porcelanato 60 × 60 cm','Tendenzza Carrara porcelain tile 60 × 60 cm','caja 1.44 m²','1.44 m² box',545.76,'p/tendenzza-piso-porcelanato-carrara-60-x-60-cm-blanco-brillante-tipo-marmol-caja-con-144-m2-pp147-226184'),workKind:'porcelain',coverage:1.44},
{...hd('finishAdhesive','Interceramic adhesivo cerámico y porcelanato 20 kg','Interceramic ceramic and porcelain adhesive 20 kg','saco 20 kg','20 kg bag',199,'p/interceramic-adhesivo-para-piso-ceramico-y-porcelanato-interior-y-exterior-20-kg-secado-rapido-19wry16r-115924'),workKind:'adhesive'}
]};});
