const fs=require('fs'),topo=require('topojson-client');const R=f=>JSON.parse(fs.readFileSync('raw/'+f+'.json'));
const BB=[-126,24,-66,50];
const dp=(p,e)=>{if(p.length<3)return p;const keep=new Uint8Array(p.length);keep[0]=keep[p.length-1]=1;const st=[[0,p.length-1]];while(st.length){const[a,b]=st.pop();let m=0,k=-1;const[ax,ay]=p[a],[bx,by]=p[b],dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy;for(let i=a+1;i<b;i++){let t=L?((p[i][0]-ax)*dx+(p[i][1]-ay)*dy)/L:0;t=Math.max(0,Math.min(1,t));const d=Math.hypot(p[i][0]-ax-t*dx,p[i][1]-ay-t*dy);if(d>m){m=d;k=i}}if(m>e){keep[k]=1;st.push([a,k],[k,b])}}return p.filter((_,i)=>keep[i])};
const fl=p=>p.flatMap(q=>[+q[0].toFixed(3),+q[1].toFixed(3)]);
const polys=g=>g.type==='Polygon'?[g.coordinates]:g.coordinates, lines=g=>g.type==='LineString'?[g.coordinates]:g.coordinates;
const inR=(r,x,y)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[d,e]=r[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const bb=r=>{let a=[1e9,1e9,-1e9,-1e9];for(const[x,y]of r)a=[Math.min(a[0],x),Math.min(a[1],y),Math.max(a[2],x),Math.max(a[3],y)];return a};
const hit=b=>b[2]>BB[0]&&b[0]<BB[2]&&b[3]>BB[1]&&b[1]<BB[3];
const us=R('states');const skip=new Set(['02','15','60','66','69','72','78']);
const S=topo.feature(us,us.objects.states).features.filter(f=>!skip.has(f.id));
const usR=S.flatMap(f=>polys(f.geometry).map(p=>({r:p[0],b:bb(p[0])})));
const inUS=(x,y)=>usR.some(o=>x>=o.b[0]&&x<=o.b[2]&&y>=o.b[1]&&y<=o.b[3]&&inR(o.r,x,y));
const near=(x,y,d)=>{if(inUS(x,y))return true;for(let k=0;k<8;k++)if(inUS(x+d*Math.cos(k*.785),y+d*Math.sin(k*.785)))return true;return false};
const states=S.map(f=>({n:f.properties.name,r:polys(f.geometry).map(p=>fl(dp(p[0],.004))).filter(r=>r.length>8)}));
const nb=R('ne_50m_admin_0_countries').features.filter(f=>['Canada','Mexico','Cuba','The Bahamas','Bahamas'].includes(f.properties.NAME||f.properties.name)).flatMap(f=>polys(f.geometry)).filter(p=>hit(bb(p[0]))).map(p=>fl(dp(p[0],.02)));
const seen=new Set(),lakes=[];
for(const f of [...R('ne_10m_lakes').features,...R('ne_10m_lakes_north_america').features]){if(!f.geometry)continue;for(const p of polys(f.geometry)){const b=bb(p[0]);if(!hit(b))continue;if(!p[0].some(([x,y])=>near(x,y,.03)))continue;const k=b.map(v=>v.toFixed(1)).join();if(seen.has(k))continue;seen.add(k);const r=fl(dp(p[0],.003));if(r.length>=8)lakes.push({n:f.properties.name||'',r:[r,...p.slice(1).map(h=>fl(dp(h,.006))).filter(h=>h.length>=12)]})}}
const riv={};for(const f of R('ne_10m_rivers_lake_centerlines').features){if(!f.geometry||/Lake Centerline/.test(f.properties.featurecla))continue;for(const l of lines(f.geometry)){if(!hit(bb(l)))continue;let cur=[];const push=()=>{if(cur.length>1){const n=f.properties.name||'';(riv[n]=riv[n]||[]).push(fl(dp(cur,.006)))}cur=[]};for(const q of l){if(near(q[0],q[1],.04))cur.push(q);else push()}push()}}
const coast=[];for(const f of R('ne_10m_coastline').features)for(const l of lines(f.geometry)){if(!hit(bb(l)))continue;let cur=[];const push=()=>{if(cur.length>1)coast.push(fl(dp(cur,.006)));cur=[]};for(const q of l){if(near(q[0],q[1],.07))cur.push(q);else push()}push()}
const cities=R('ne_10m_populated_places_simple').features.filter(f=>f.properties.adm0name==='United States of America').map(f=>{const p=f.properties;return[p.name,p.adm1name,+p.longitude.toFixed(2),+p.latitude.toFixed(2),p.scalerank]}).filter(c=>hit([c[2],c[3],c[2],c[3]])).sort((a,b)=>a[4]-b[4]);
const o={states,nb,lakes,rivers:Object.entries(riv).map(([n,l])=>({n,l})),coast,cities};
for(const k in o){console.log(k,o[k].length,JSON.stringify(o[k]).length)}
fs.writeFileSync('../map.json',JSON.stringify(o));
console.log(lakes.slice(0,200).map(l=>l.n).join('|').slice(0,1500));
