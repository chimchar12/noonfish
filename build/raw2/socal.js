const fs=require('fs'),J=f=>JSON.parse(fs.readFileSync(f));const y=v=>/^y/i.test(v||'');
const bad=/Island\)|San Miguel Island|Santa Rosa Island|Santa Cruz Island|Santa Barbara Island|Cuyler|Water Canyon|Scorpion|Prisoners|Smugglers|Naples Reef|Ecological Reserve|Wildlife Refuge|NWR|Ocean Beach Municipal Fishing Pier|Scripps Inst|Campground$|Group Camp|Bike Path|^Fishing Access|Broadway Pier|Cesar Chavez|Boat Launch|Launch Ramp|Mugu Lagoon|Balboa Pavilion|Point Loma/;
const ring=(r,x,yy)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[d,e]=r[j];if((b>yy)!==(e>yy)&&x<(d-a)*(yy-b)/(e-b)+a)c=!c}return c};
const segd=(px,py,a,b)=>{const k=Math.cos(py/57.3),ax=(a[0]-px)*k,ay=a[1]-py,bx=(b[0]-px)*k,by=b[1]-py,dx=bx-ax,dy=by-ay,q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/q)):0;return Math.hypot(ax+t*dx,ay+t*dy)*111.2};
const mp=J('mpa.json').features.filter(f=>f.geometry).map(f=>({n:f.properties.SHORTNAME||f.properties.NAME,full:f.properties.NAME,t:f.properties.Type,p:f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates}));
const no=m=>/^(SMR|FMR|SMCA \(No-Take\))$/.test(m.t);
const inat=J('inat.json'),km=(a,b,c,d)=>Math.hypot(a-c,(b-d)*Math.cos(a/57.3))*111.2;
const names=new Set,spots=[];
for(const f of J('acc.json').features){const p=f.properties,[lon,lat]=f.geometry.coordinates;if(lat>34.6||!(y(p.FISHING)||y(p.PIER))||bad.test(p.Name))continue;
 const pier=y(p.PIER)&&/pier|wharf/i.test(p.Name),bay=!pier&&(y(p.BAY_LGN_LK)&&!y(p.SNDY_BEACH)||/harbor|bay\b|cove park|lagoon|Fiesta|Naples|Marine Park|Glorietta|Shelter|Baby Beach|Dunes Waterfront|Balboa Island|Alamitos Pen|French Park|Seabridge|De Anza|Pepper|Ferry|Landings|Bayside|Embarcadero|Tuna|G Street|Centennial|Bolsa Chica State Beach Camp/i.test(p.Name)&&!/Harbor Beach|Malibu/.test(p.Name));
 const kind=pier?'pier':bay?'bay':'surf';let hit=null;
 for(const m of mp){let d=1e9;for(const poly of m.p){if(ring(poly[0],lon,lat))d=0;for(let i=1;i<poly[0].length&&d;i++)d=Math.min(d,segd(lon,lat,poly[0][i-1],poly[0][i]))}
  if(d<.8){const lag=/Slough|Lagoon|Basin|Upper Newport|Bolsa/.test(m.full);const lv=d<.3&&no(m)&&(!lag||kind=='bay')?2:1;if(!hit||lv>hit[1])hit=[m.full,lv]}}
 const s={};for(const k in inat){const m=Array(12).fill(0);let n=0;for(const[a,b,mo]of inat[k])if(Math.abs(a-lat)<.08&&km(lat,lon,a,b)<8){m[mo-1]++;n++}if(n)s[k]=m}
 const name=p.Name.replace(/ Municipal| Veterans Memorial/,'').trim();const key=name+p.COUNTY;if(names.has(key))continue;names.add(key);
 spots.push({n:name,c:p.COUNTY,lat:+lat.toFixed(4),lon:+lon.toFixed(4),k:kind,r:+(y(p.RKY_SHORE)),pk:y(p.PARKING)?1:0,fee:y(p.FEE)?1:0,wc:y(p.RESTROOMS)?1:0,m:hit,s})}
console.log(spots.length,['surf','pier','bay'].map(k=>k+':'+spots.filter(s=>s.k==k).length));console.log('MPA',spots.filter(s=>s.m).map(s=>s.n+'>'+s.m).join('; '));console.log('PIERS',spots.filter(s=>s.k=='pier').map(s=>s.n).join('; '));console.log(spots.find(s=>/Bolsa Chica State Beach$/.test(s.n)));
const fl=r=>r.flatMap(q=>[+q[0].toFixed(4),+q[1].toFixed(4)]);
fs.writeFileSync('../../socal.json',JSON.stringify({spots,mpa:mp.map(m=>({n:m.full,no:no(m)?1:0,r:m.p.map(p=>fl(p[0]))})),temps:J('temps.json'),tides:J('tidest.json')}));
// finer California shape and shore
const M=J('../../map.json'),g=J('ca7.json').features[0].geometry,P=(g.type=='Polygon'?[g.coordinates]:g.coordinates).map(p=>p[0]);
const S=M.states.find(s=>s.n=='California');const dp=(p,e)=>{const o=[p[0]];for(const q of p)if(Math.hypot(q[0]-o.at(-1)[0],q[1]-o.at(-1)[1])>e)o.push(q);o.push(p.at(-1));return o};
S.r=P.map(r=>fl(dp(r,.0015))).filter(r=>r.length>10);
const isCA=(x,yy)=>x<-117.1&&x>-124.6&&yy<42&&yy>32.53&&x< -114;const old=M.coast.filter(l=>isCA(l[l.length>>2<<1],l[(l.length>>2<<1)+1])),pts=old.flatMap(l=>{const o=[];for(let i=0;i<l.length;i+=2)o.push([l[i],l[i+1]]);return o});
M.coast=M.coast.filter(l=>!old.includes(l));for(const r of S.r){let cur=[];const push=()=>{if(cur.length>3)M.coast.push(cur);cur=[]};for(let i=0;i<r.length;i+=2){const inl=pts.some(q=>Math.abs(q[0]-r[i])<.09&&Math.abs(q[1]-r[i+1])<.09);if(inl)cur.push(r[i],r[i+1]);else push()}push()}
fs.writeFileSync('../../map.json',JSON.stringify(M));
