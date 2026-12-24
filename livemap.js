// The detailed map: OpenStreetMap streets and water for the whole US (OpenFreeMap), USGS photos, and our own fishing layers.
// Resolves to null when the map tiles cannot be reached, so the page keeps the simple drawn map.
async function LiveMap(box,base,onTap,SC,LY){
 const TJ='https://tiles.openfreemap.org/planet';
 try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000),r=await fetch(TJ,{signal:c.signal});clearTimeout(t);if(!r.ok)return null;
  const l=document.createElement('link');l.rel='stylesheet';l.href='lib/maplibre-gl.css';document.head.append(l);
  await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/maplibre-gl.js';s.onload=ok;s.onerror=no;document.head.append(s)})}catch{return null}
 if(!window.maplibregl)return null;
 const C=(t,g,p)=>({type:'Feature',properties:p,geometry:{type:t,coordinates:g}}),pair=f=>{const o=[];for(let i=0;i<f.length;i+=2)o.push([f[i],f[i+1]]);return o},FC=f=>({type:'FeatureCollection',features:f});
 const shut=r=>{const p=pair(r),a=p[0],b=p[p.length-1];if(a[0]!=b[0]||a[1]!=b[1])p.push(a);return p};
 const fixed={kelp:FC(LY.kelp.map(r=>C('Polygon',[shut(r)],{}))),depth:FC(LY.depth.map(d=>C('LineString',pair(d[1]),{ft:d[0]}))),reef:FC(LY.reef.map(r=>C('Point',[r[2],r[1]],{n:r[0]+(r[3]?', '+r[3]+' ft deep':'')}))),jetty:FC(LY.jetty.map(l=>C('LineString',pair(l),{}))),shop:FC(LY.shop.map(s=>C('Point',[s[2],s[1]],{n:s[0]}))),mpa:FC(SC.mpa.flatMap(m=>m.r.map(r=>C('Polygon',[shut(r)],{no:m.no?1:0,n:m.n}))))};
 let heat={spots:FC([]),lines:FC([]),lakes:FC([])},sat=false,sel=-1,mark=null;
 const dark=()=>{const t=document.documentElement.dataset.theme;return t?t=='dark':matchMedia('(prefers-color-scheme: dark)').matches};
 const probe=document.createElement('i');probe.hidden=true;document.body.append(probe);const col=n=>{probe.style.color=`var(--m-${n})`;const m=getComputedStyle(probe).color.match(/[\d.]+/g);return`rgba(${m[0]},${m[1]},${m[2]},${m[3]??1})`};
 const LV=()=>['match',['get','l'],0,col('h0'),1,col('h1'),2,col('h2'),3,col('h3'),-2,col('no'),col('hn')];
 const zi=(...a)=>['interpolate',['linear'],['zoom'],...a],zx=(...a)=>['interpolate',['exponential',1.6],['zoom'],...a];
 const soCoast=['all',['==',['get','k'],'c'],['==',['get','so'],1]];
 function style(){const D=dark(),S=sat,p=D?{land:'#15384f',sand:'#4f4d3c',park:'#1a4a4c',wet:'#1a4a5c',build:'#204a63',water:'#06213a',road:'#365e78',edge:'#102f45',mway:'#7d6d42',ink:'#e9f6fd',soft:'#a3c5d9',halo:'#071d2e',wink:'#8fd0f0',pier:'#c9a877',depth:'#4a8a98'}:{land:'#f6f5ec',sand:'#f8e6b6',park:'#dbeecb',wet:'#d0ecdf',build:'#e8e6da',water:'#a8def5',road:'#ffffff',edge:'#d3d8d0',mway:'#fbd796',ink:'#0c2f4a',soft:'#466980',halo:'#ffffff',wink:'#0b5a8c',pier:'#a5763f',depth:'#3b97cc'};
  if(S)Object.assign(p,{ink:'#ffffff',soft:'#ffffff',halo:'#0b2a31',wink:'#d5f4f8',depth:'#bfeaf2'});
  const o='omt',L=[],fill=(id,sl,f,c,x={})=>L.push({id,type:'fill',source:o,'source-layer':sl,filter:f,paint:{'fill-color':c,...x}}),road=(id,f,c,w,mz,x={})=>L.push({id,type:'line',source:o,'source-layer':'transportation',minzoom:mz,filter:f,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c,'line-width':w,...x}});
  const cls=(...a)=>['match',['get','class'],a,true,false],text=(id,sl,f,mz,size,c,x={},pt={})=>L.push({id,type:'symbol',source:o,'source-layer':sl,minzoom:mz,filter:f,layout:{'text-field':['coalesce',['get','name:en'],['get','name']],'text-font':['Noto Sans Regular'],'text-size':size,'text-max-width':8,...x},paint:{'text-color':c,'text-halo-color':p.halo,'text-halo-width':1.6,...pt}});
  L.push({id:'bg',type:'background',paint:{'background-color':p.land}});
  if(!S){fill('wood','landcover',cls('wood','grass'),p.park,{'fill-opacity':zi(6,.25,11,.8)});fill('park','park',['has','class'],p.park,{'fill-opacity':.45});fill('wetland','landcover',cls('wetland'),p.wet)}
  fill('water','water',['!=',['get','class'],'swimming_pool'],S?'#16323f':p.water);
  if(S)L.push({id:'photo',type:'raster',source:'sat'});
  if(!S)fill('sand','landcover',cls('sand'),p.sand);
  L.push({id:'stream',type:'line',source:o,'source-layer':'waterway',minzoom:8,filter:['!=',['get','brunnel'],'tunnel'],layout:{'line-cap':'round'},paint:{'line-color':S?'#8fdbe8':p.water,'line-opacity':S?.55:1,'line-width':zx(8,['match',['get','class'],'river',1.2,.4],16,['match',['get','class'],'river',9,3.5])}});
  L.push({id:'kelp',type:'fill',source:'kelp',minzoom:8,paint:{'fill-color':D||S?'#7d9a3a':'#6f9440','fill-opacity':S?.38:.55}});
  L.push({id:'depth',type:'line',source:'depth',minzoom:8,paint:{'line-color':p.depth,'line-width':zi(8,.6,13,1.4),'line-opacity':.75}});
  if(!S)fill('building','building',['has','render_height'],p.build,{'fill-opacity':zi(13.5,0,14.5,1)});
  if(!S){L.push({id:'pierarea',type:'fill',source:o,'source-layer':'transportation',filter:['all',['match',['geometry-type'],['Polygon','MultiPolygon'],true,false],cls('pier')],paint:{'fill-color':p.pier}})}
  const ln=['match',['geometry-type'],['LineString','MultiLineString'],true,false],mw=cls('motorway','trunk'),mj=cls('primary','secondary','tertiary'),mi=cls('minor','service'),pa=cls('path','track');
  if(!S){road('mi0',['all',ln,mi],p.edge,zx(12.5,1,17,13),12.5);road('mj0',['all',ln,mj],p.edge,zx(9,1.4,17,21),9.5)}road('mw0',['all',ln,mw],p.edge,zx(5,.6,17,27),6,{'line-opacity':S?.5:1});
  if(!S){road('path',['all',ln,pa],D?'#6d8a78':'#b9a57c',zx(13,.8,17,3),13.5,{'line-dasharray':[2,1.4]});road('mi1',['all',ln,mi],p.road,zx(12.5,.5,17,10.5),12.5);road('mj1',['all',ln,mj],p.road,zx(9,.8,17,18),9)}road('mw1',['all',ln,mw],p.mway,zx(5,.5,17,23),5,{'line-opacity':S?.7:1});
  road('pier',['all',ln,cls('pier')],p.pier,zx(10,1.2,17,14),10);
  L.push({id:'jetty',type:'line',source:'jetty',minzoom:10,layout:{'line-cap':'round'},paint:{'line-color':D||S?'#c3cbca':'#6d7a7b','line-width':zx(10,1.2,17,10)}});
  L.push({id:'state',type:'line',source:o,'source-layer':'boundary',filter:['all',['<=',['coalesce',['get','admin_level'],9],4],['!=',['get','maritime'],1]],paint:{'line-color':p.soft,'line-width':zi(3,.6,10,1.6),'line-opacity':.45,'line-dasharray':[4,2]}});
  // outlook colours for the whole country, fading out as real detail takes over
  L.push({id:'lakeheat',type:'fill',source:'lakes',maxzoom:11,paint:{'fill-color':LV(),'fill-opacity':zi(7,.85,10.8,0)}},{id:'riverheat',type:'line',source:'lines',maxzoom:11,filter:['==',['get','k'],'r'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':LV(),'line-width':zi(3,1,8,3.5),'line-opacity':zi(8,.9,10.8,0)}},{id:'coastheat',type:'line',source:'lines',maxzoom:12,filter:['!',soCoast],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':LV(),'line-width':zi(3,5,9,14),'line-blur':zi(3,1,9,6),'line-opacity':['interpolate',['linear'],['zoom'],8.5,['match',['get','k'],'r',0,.9],11.5,0]}},{id:'coastheatso',type:'line',source:'lines',maxzoom:7.5,filter:soCoast,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':LV(),'line-width':5,'line-opacity':zi(6,.9,6.8,0)}});
  L.push({id:'mpa',type:'fill',source:'mpa',minzoom:7,paint:{'fill-color':['match',['get','no'],1,col('no'),col('near')],'fill-opacity':['match',['get','no'],1,.42,.26]}},{id:'mpaline',type:'line',source:'mpa',minzoom:7,paint:{'line-color':['match',['get','no'],1,col('no'),col('near')],'line-width':1.6}},{id:'mpaname',type:'symbol',source:'mpa',minzoom:11.5,layout:{'text-field':['get','n'],'text-font':['Noto Sans Bold'],'text-size':11.5,'text-max-width':9},paint:{'text-color':S||D?'#fff':'#2a1650','text-halo-color':S||D?'#0b2a31':'#fff','text-halo-width':1.4}});
  L.push({id:'depthname',type:'symbol',source:'depth',minzoom:10,layout:{'symbol-placement':'line','symbol-spacing':320,'text-field':['concat',['get','ft'],' ft'],'text-font':['Noto Sans Regular'],'text-size':11.5},paint:{'text-color':p.wink,'text-halo-color':S?p.halo:p.water,'text-halo-width':1.6}},{id:'kelpname',type:'symbol',source:'kelp',minzoom:12.5,layout:{'text-field':'Kelp','text-font':['Noto Sans Italic'],'text-size':12},paint:{'text-color':D||S?'#e6f3b8':'#2f4a10','text-halo-color':D||S?'#1b2a10':'#ffffffcc','text-halo-width':1.3}});
  text('streetname','transportation_name',cls('primary','secondary','tertiary','minor','trunk'),13,11.5,p.soft,{'symbol-placement':'line'});
  text('wline','waterway',['has','name'],11,12,p.wink,{'symbol-placement':'line','text-font':['Noto Sans Italic']});text('wname','water_name',['has','name'],3,zi(4,11,12,13.5),p.wink,{'text-font':['Noto Sans Italic'],'text-max-width':6});
  const poi=(id,sub,t,c)=>L.push({id,type:'symbol',source:o,'source-layer':'poi',minzoom:14,filter:['any',['match',['get','subclass'],sub,true,false],['match',['get','class'],sub,true,false]],layout:{'text-field':t,'text-font':['Noto Sans Bold'],'text-size':12.5,'text-padding':3},paint:{'text-color':'#fff','text-halo-color':c,'text-halo-width':4}});
  poi('parking',['parking'],'P','#2a62b8');poi('wc',['toilets'],'WC','#53626a');
  L.push({id:'reef',type:'symbol',source:'reef',minzoom:9.5,layout:{'text-field':['step',['zoom'],'▲',11.5,['concat','▲\n',['get','n']]],'text-font':['Noto Sans Regular'],'text-size':12,'text-max-width':9},paint:{'text-color':p.wink,'text-halo-color':S?p.halo:p.water,'text-halo-width':1.5}});
  L.push({id:'shop',type:'circle',source:'shop',minzoom:9.5,paint:{'circle-color':'#7a4a1c','circle-radius':zi(9,3,14,7),'circle-stroke-color':'#fff','circle-stroke-width':1.5}},{id:'shopname',type:'symbol',source:'shop',minzoom:12,layout:{'text-field':['concat',['get','n'],'\nTackle shop'],'text-font':['Noto Sans Bold'],'text-size':12,'text-offset':[0,.9],'text-anchor':'top'},paint:{'text-color':S?'#fff':D?'#ffd9b0':'#5c3410','text-halo-color':p.halo,'text-halo-width':1.6}});
  L.push({id:'spots',type:'circle',source:'spots',minzoom:6,layout:{'circle-sort-key':['get','l']},paint:{'circle-color':LV(),'circle-radius':zi(6,2.6,9,5.5,13,10),'circle-stroke-color':'#fff','circle-stroke-width':zi(6,.7,10,2)}});
  text('place3','place',cls('village','hamlet','suburb','neighbourhood'),11,12,p.soft);text('place2','place',cls('town'),8,13,p.ink);
  L.push({id:'spotname',type:'symbol',source:'spots',minzoom:10.8,layout:{'text-field':['get','n'],'text-font':['Noto Sans Bold'],'text-size':12.5,'text-offset':[0,.95],'text-anchor':'top','text-max-width':8,'symbol-sort-key':['-',0,['get','l']]},paint:{'text-color':p.ink,'text-halo-color':p.halo,'text-halo-width':1.8}});
  text('place1','place',cls('city'),4,zi(4,11.5,10,17),p.ink,{'text-font':['Noto Sans Bold'],'symbol-sort-key':['coalesce',['get','rank'],20]});text('place0','place',cls('state'),3.3,zi(3,10,6,13),p.soft,{'text-transform':'uppercase','text-letter-spacing':.1});L[L.length-1].maxzoom=6.5;
  const gj=data=>({type:'geojson',data});
  return{version:8,glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',sources:{omt:{type:'vector',url:TJ},...(S?{sat:{type:'raster',tileSize:256,maxzoom:16,tiles:['https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}'],attribution:'Photo: USGS'}}:{}),kelp:gj(fixed.kelp),depth:gj(fixed.depth),reef:gj(fixed.reef),jetty:gj(fixed.jetty),shop:gj(fixed.shop),mpa:gj(fixed.mpa),spots:gj(heat.spots),lines:gj(heat.lines),lakes:gj(heat.lakes)},layers:L}}
 let m;try{m=new maplibregl.Map({container:box,style:style(),center:[-96.5,38.6],zoom:3.4,minZoom:2.8,maxZoom:18,maxBounds:[[-140,16],[-54,56]],dragRotate:false,pitchWithRotate:false,attributionControl:{compact:true}})}catch(e){console.warn(e);return null}
 m.touchZoomRotate.disableRotation();m.addControl(new maplibregl.ScaleControl({unit:'imperial',maxWidth:90}),'bottom-right');box.setAttribute('role','application');
 const cv=m.getCanvas();cv.setAttribute('aria-label','Map of US fishing water. Arrow keys move, plus and minus zoom, Enter picks the center.');cv.style.cursor='crosshair';
 const redo=()=>m.setStyle(style(),{diff:false});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',redo);new MutationObserver(redo).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 m.on('style.load',()=>{for(const k in heat)m.getSource(k)?.setData(heat[k])});m.once('load',()=>box.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'));
 const put=(id,d)=>{heat[id]=d;m.getSource(id)?.setData(d)};
 const pip=(r,x,y)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
 const area=(r,lat)=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=(r[j][0]*r[i][1]-r[i][0]*r[j][1]);return Math.abs(s/2)*111*111*Math.cos(lat/57.3)};
 const near=(P,x,y)=>{let d=1e9;const w=Math.cos(y/57.3);const L=typeof P[0]=='number'?[[P]]:typeof P[0][0]=='number'?[P]:P;for(const l of L)for(const q of l)d=Math.min(d,Math.hypot((q[0]-x)*w,q[1]-y));return d*111};
 function locate(lon,lat,pt){const z=m.getZoom(),q=(r,l)=>{l=l.filter(i=>m.getLayer(i));return l.length?m.queryRenderedFeatures([[pt.x-r,pt.y-r],[pt.x+r,pt.y+r]],{layers:l}):[]};
  const s=q(13,['spots']).map(f=>{const a=m.project(f.geometry.coordinates);return[Math.hypot(a.x-pt.x,a.y-pt.y),f.properties.i]}).sort((a,b)=>a[0]-b[0])[0];if(s)return base.spot(s[1]);
  const pa=base.mpaAt(lon,lat);if(pa&&z>7)return{err:pa.no?'No fishing here. This is '+pa.n+', a protected area.':pa.n+' has its own fishing rules. Pick a marked spot, or read the state rules first.'};
  if(z<9){const r=base.locate(lon,lat,20/(512*2**z/1000));return r.kind=='pond'?{err:'Zoom in to see ponds, creeks and small lakes, then tap one.'}:r}
  const i=base.info(lon,lat);if(!i)return{err:'This prototype covers the lower 48 states. Tap somewhere in the US.'};
  const w=q(2,['water'])[0]||q(9,['water'])[0],r=q(9,['stream'])[0];
  if(w&&w.properties.class=='ocean'){const b=base.locate(lon,lat,1);if(b.err)return b;return{...i,lon,lat,name:'',sea:1,kind:b.sea&&b.kind=='surf'&&base.offCoast(lon,lat)<2.5?'surf':'bay'}}
  const name=(sl,ok)=>{let d=1e9,n='';for(const f of m.querySourceFeatures('omt',{sourceLayer:sl})){const nm=f.properties['name:en']||f.properties.name;if(!nm||f.properties.class=='ocean')continue;const k=ok(f);if(k<d){d=k;n=nm}}return n};
  if(w&&w.properties.class!='river'){const G=w.geometry,P=G.type=='Polygon'?[G.coordinates]:G.coordinates,own=P.find(p=>pip(p[0],lon,lat))||P[0],n=name('water_name',f=>{const c=f.geometry.coordinates,a=near(c,lon,lat);const one=typeof c[0]=='number'?c:typeof c[0][0]=='number'?c[c.length>>1]:c[0][0];return pip(own[0],one[0],one[1])?a*.01:a<Math.max(.5,Math.sqrt(area(own[0],lat))*1.4)?a:1e9});return{...i,lon,lat,name:n,kind:area(own[0],lat)>.12?'lake':'pond'}}
  if(w||r){const n=name('waterway',f=>{const a=near(f.geometry.coordinates,lon,lat);return a<.6?a:1e9});return{...i,lon,lat,name:n||'Unnamed '+(r&&r.properties.class=='stream'?'creek':'river'),kind:'river'}}
  return{err:'That is land. Tap blue water, or one of the dots.'}}
 m.on('click',e=>onTap(locate(e.lngLat.lng,e.lngLat.lat,e.point)));
 cv.addEventListener('keydown',e=>{if(e.key=='Enter'){const c=m.getCenter();onTap(locate(c.lng,c.lat,m.project(c)))}});
 const Z=k=>Math.log2(k*1000/512),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 return{...base,live:m,
  rescore(f){base.rescore(f);const g=base.levels();put('spots',FC(g.spots.map(s=>C('Point',[s.lon,s.lat],{i:s.i,n:s.n,l:s.l}))));put('lines',FC(g.lines.map(s=>C('LineString',pair(s.p),{l:s.l,k:s.k,so:s.so?1:0}))));put('lakes',FC(g.lakes.map(s=>C('Polygon',s.r.map(shut),{l:s.l}))))},
  zoom:f=>m.zoomTo(m.getZoom()+Math.log2(f)),all(){m.fitBounds([[-125,24.5],[-66.5,49.5]],{padding:10,animate:!calm})},
  go(lon,lat,k,fly){const o={center:[lon,lat],zoom:k?Math.min(15.5,Z(k)):m.getZoom()};fly&&!calm?m.flyTo({...o,speed:1.6}):m.jumpTo(o)},
  pin(p){mark?.remove();mark=null;if(!p)return;const el=document.createElement('div');el.innerHTML='<svg width="34" height="46" viewBox="0 0 22 30" aria-hidden="true"><path d="M9 0h4v7H9z" fill="#dc3021" stroke="#fff"/><path d="M1 17a10 10 0 0 1 20 0z" fill="#dc3021" stroke="#fff"/><path d="M1 17a10 10 0 0 0 20 0z" fill="#fff" stroke="#33484d"/></svg>';el.style.pointerEvents='none';mark=new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([p.lon,p.lat]).addTo(m)},
  photo(on){sat=on;redo()},resize:()=>m.resize()}}
