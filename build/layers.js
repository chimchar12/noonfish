// Turns raw kelp, depth, reef, jetty and shop data into one small file: layers.json
const fs=require('fs'),R=__dirname+'/raw3/',J=f=>{try{return JSON.parse(fs.readFileSync(R+f))}catch{return null}};
const X0=-120.7,Y0=32.5,ST=.0004,GW=Math.ceil(3.7/ST),GH=Math.ceil(2.1/ST),g=new Uint8Array(GW*GH);
const dp=(p,t)=>{if(p.length<3)return p;const k=new Uint8Array(p.length);k[0]=k[p.length-1]=1;const s=[[0,p.length-1]];while(s.length){const[a,b]=s.pop();let m=0,i=-1;const[x,y]=p[a],dx=p[b][0]-x,dy=p[b][1]-y,l=Math.hypot(dx,dy);for(let j=a+1;j<b;j++){const d=l?Math.abs((p[j][0]-x)*dy-(p[j][1]-y)*dx)/l:Math.hypot(p[j][0]-x,p[j][1]-y);if(d>m){m=d;i=j}}if(m>t){k[i]=1;s.push([a,i],[i,b])}}return p.filter((_,i)=>k[i])};
const flat=p=>p.flatMap(q=>[+q[0].toFixed(4),+q[1].toFixed(4)]);
let bad=[];
for(const f of fs.readdirSync(R+'k')){const j=J('k/'+f);if(!j){bad.push(f);continue}for(const x of j.features||[]){const G=x.geometry;for(const P of G.type=='Polygon'?[G.coordinates]:G.coordinates){
 for(const r of P)for(const q of r){const a=Math.floor((q[0]-X0)/ST),b=Math.floor((q[1]-Y0)/ST);if(a>0&&b>0&&a<GW-1&&b<GH-1)g[b*GW+a]=1} // edges
 let y1=1e9,y2=-1e9;for(const q of P[0]){y1=Math.min(y1,q[1]);y2=Math.max(y2,q[1])}const j1=Math.max(1,Math.floor((y1-Y0)/ST)),j2=Math.min(GH-2,Math.ceil((y2-Y0)/ST));if(j2-j1<2)continue;
 const rows=Array.from({length:j2-j1+1},()=>[]);for(const r of P)for(let i=0;i<r.length-1;i++){let[a,b]=[r[i],r[i+1]];if(a[1]==b[1])continue;if(a[1]>b[1])[a,b]=[b,a];for(let j=Math.max(j1,Math.ceil((a[1]-Y0)/ST-.5));j<=j2;j++){const y=Y0+(j+.5)*ST;if(y>=b[1])break;if(y<a[1])continue;rows[j-j1].push(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))}}
 rows.forEach((r,i)=>{r.sort((a,b)=>a-b);for(let k=0;k+1<r.length;k+=2)for(let a=Math.max(1,Math.ceil((r[k]-X0)/ST-.5));a<=Math.min(GW-2,(r[k+1]-X0)/ST-.5);a++)g[(i+j1)*GW+a]=1})}}}
// close small gaps, drop specks
const at=(a,b)=>g[b*GW+a],h=new Uint8Array(g.length);for(let b=1;b<GH-1;b++)for(let a=1;a<GW-1;a++){let n=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)n+=at(a+i,b+j);h[b*GW+a]=n>=4?1:0}
const next=new Map,add=(a,b,c,d)=>{const k=a+b*(GW+1);(next.get(k)||next.set(k,[]).get(k)).push(c+d*(GW+1))};
for(let b=1;b<GH-1;b++)for(let a=1;a<GW-1;a++)if(h[b*GW+a]){if(!h[(b-1)*GW+a])add(a,b,a+1,b);if(!h[b*GW+a+1])add(a+1,b,a+1,b+1);if(!h[(b+1)*GW+a])add(a+1,b+1,a,b+1);if(!h[b*GW+a-1])add(a,b+1,a,b)}
const kelp=[];while(next.size){const s=next.keys().next().value;let c=s,r=[];do{const n=next.get(c),t=n.pop();if(!n.length)next.delete(c);r.push([c%(GW+1),Math.floor(c/(GW+1))]);c=t}while(c!=s&&next.has(c));if(r.length<10)continue;
 const m=r.map((q,i)=>{const w=r[(i+1)%r.length];return[X0+(q[0]+w[0])/2*ST,Y0+(q[1]+w[1])/2*ST]});m.push(m[0]);const h2=m.length>>1,d=[...dp(m.slice(0,h2+1),ST*.45),...dp(m.slice(h2),ST*.45).slice(1)];if(d.length>4)kelp.push(flat(d))}
const depth=[];for(const f of J('depth.json').features){const G=f.geometry;for(const l of G.type=='LineString'?[G.coordinates]:G.coordinates){const d=dp(l,.0004);let s=0;for(let i=1;i<d.length;i++)s+=Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]);if(s>.02)depth.push([Math.round(-f.properties.CONTOUR*3.28084),flat(d)])}}
const reef=(J('reefs.json')?.features||[]).filter(f=>f.geometry&&f.geometry.y<34.6).map(f=>{const a=f.attributes;return[a.sitename,+f.geometry.y.toFixed(4),+f.geometry.x.toFixed(4),a.avgdepthft||0,String(a.material||'').trim()]});
const jetty=J('jetty.json').elements.filter(e=>e.geometry).map(e=>flat(e.geometry.map(q=>[q.lon,q.lat])));
const pier=(J('piers.json')?.elements||[]).filter(e=>e.geometry).map(e=>flat(e.geometry.map(q=>[q.lon,q.lat])));
const shop=(J('shops.json')?.elements||[]).filter(e=>e.tags.name).map(e=>[e.tags.name,+(e.lat||e.center.lat).toFixed(4),+(e.lon||e.center.lon).toFixed(4)]);
const o={kelp,depth,reef,jetty,pier,shop};fs.writeFileSync(__dirname+'/../layers.json',JSON.stringify(o));console.log(Object.entries(o).map(([k,v])=>k+' '+v.length+' '+Math.round(JSON.stringify(v).length/1024)+'KB').join(', '),'bad:',bad.join());
