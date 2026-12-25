// A small canvas map: Natural Earth + US Census shapes, pan, zoom, tap, water coloured by season score.
function FishMap(cv,M,onTap,SC,LY){
 const X=l=>(l+180)/360*1000,Y=a=>(1-Math.log(Math.tan(Math.PI/4+a*Math.PI/360))/Math.PI)*500;
 const lonOf=x=>x/1000*360-180,latOf=y=>Math.atan(Math.sinh(Math.PI*(1-y/500)))*180/Math.PI;
 const path=(list,close)=>{const p=new Path2D();for(const r of list){for(let i=0;i<r.length;i+=2)i?p.lineTo(X(r[i]),Y(r[i+1])):p.moveTo(X(r[0]),Y(r[1]));if(close)p.closePath()}return p};
 const box=r=>{let b=[1e9,1e9,-1e9,-1e9];for(let i=0;i<r.length;i+=2){b[0]=Math.min(b[0],r[i]);b[1]=Math.min(b[1],r[i+1]);b[2]=Math.max(b[2],r[i]);b[3]=Math.max(b[3],r[i+1])}return b};
 const chunk=(l,n)=>{const o=[];for(let i=0;i<l.length-2;i+=n*2)o.push(l.slice(i,i+n*2+2));return o};
 const pip=(r,x,y)=>{let c=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){if((r[i+1]>y)!==(r[j+1]>y)&&x<(r[j]-r[i])*(y-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c}return c};
 const land=path(M.states.flatMap(s=>s.r),1),nb=path(M.nb,1);
 const sb=M.states.map(s=>s.r.map(box)),nbb=M.nb.map(box);
 const lakes=M.lakes.map(l=>{const b=box(l.r[0]);return{...l,b,p:path(l.r,1),lat:(b[1]+b[3])/2,lon:(b[0]+b[2])/2,a:(b[2]-b[0])*(b[3]-b[1])}});
 const segs=(ls,n)=>ls.flatMap(l=>chunk(l,n)).map(l=>{const m=l.length>>2<<1;return{l,lon:l[m],lat:l[m+1],p:path([l])}});
 const coast=segs(M.coast,12).map(s=>({...s,coast:coastOf(s.lat,s.lon)}));
 const rivers=M.rivers.flatMap(r=>segs(r.l,16).map(s=>({...s,n:r.n})));
 const stateAt=(x,y)=>{for(let i=0;i<M.states.length;i++)for(let j=0;j<sb[i].length;j++){const b=sb[i][j];if(x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]&&pip(M.states[i].r[j],x,y))return M.states[i].n}return null};
 const foreign=(x,y)=>M.nb.some((r,i)=>x>=nbb[i][0]&&x<=nbb[i][2]&&y>=nbb[i][1]&&y<=nbb[i][3]&&pip(r,x,y));
 // nearest point on a list of segments, in projected units
 const nearest=(list,px,py)=>{let m=1e9,s=null,at=null;for(const g of list){const l=g.l;if(Math.abs(X(g.lon)-px)-m>8)continue;for(let i=0;i<l.length-2;i+=2){const ax=X(l[i]),ay=Y(l[i+1]),dx=X(l[i+2])-ax,dy=Y(l[i+3])-ay,q=dx*dx+dy*dy,t=q?clamp(((px-ax)*dx+(py-ay)*dy)/q,0,1):0,d=Math.hypot(px-ax-t*dx,py-ay-t*dy);if(d<m){m=d;s=g;at=[ax+t*dx,ay+t*dy]}}}return{d:m,s,at}};
 const nearState=(x,y)=>{let s=stateAt(x,y);for(let r=.05;!s&&r<1.6;r*=1.5)for(let k=0;k<12&&!s;k++)s=stateAt(x+r*Math.cos(k*.524),y+r*Math.sin(k*.524));return s};
 const nearCity=(lon,lat)=>{let m=1e9,c=null;for(const q of M.cities){const d=Math.hypot((q[2]-lon)*Math.cos(lat*Math.PI/180),q[3]-lat);if(d<m){m=d;c=q}}return c&&{n:c[0],mi:m*69}};
 const spots=SC.spots.map((s,i)=>({...s,i,x:X(s.lon),y:Y(s.lat)})),mpa=SC.mpa.map(m=>({...m,p:path(m.r,1),b:m.r.map(box)}));const mpaAt=(x,y)=>mpa.find(m=>m.r.some((r,i)=>x>=m.b[i][0]&&x<=m.b[i][2]&&y>=m.b[i][1]&&y<=m.b[i][3]&&pip(r,x,y)));
 const kelp=LY?path(LY.kelp,1):null,depth=LY?path(LY.depth.map(d=>d[1])):null,jetty=LY?path([...LY.jetty,...LY.pier]):null;let sel=-1;
 let v={x:X(-96.5),y:Y(38.6),k:5},W=0,H=0,pin=null,dpr=1,raf=0,score=()=>0,cols={},lv={};
 const probe=document.createElement('i');probe.hidden=true;document.body.append(probe);
 const readCols=()=>{for(const n of ['sea','land','edge','foreign','ink','halo','h0','h1','h2','h3','hn','red','no','near']){probe.style.color=`var(--m-${n})`;cols[n]=getComputedStyle(probe).color}draw()};
 const limit=()=>{v.k=clamp(v.k,Math.min(W/175,H/100),3000);v.x=clamp(v.x,X(-127),X(-65));v.y=clamp(v.y,Y(50.5),Y(23.5))};
 const lcol=l=>l<0?cols.hn:cols['h'+l];
 function paint(){raf=0;const c=cv.getContext('2d'),k=v.k;c.setTransform(1,0,0,1,0,0);c.fillStyle=cols.sea;c.fillRect(0,0,cv.width,cv.height);
  c.setTransform(k*dpr,0,0,k*dpr,(W/2-v.x*k)*dpr,(H/2-v.y*k)*dpr);c.lineJoin=c.lineCap='round';
  const zf=clamp(Math.log2(k/5),0,5);
  c.globalAlpha=.4;for(const s of coast){if(k>16&&s.coast=='pac'&&s.lat<34.6)continue;c.strokeStyle=lcol(lv.c.get(s));c.lineWidth=(20+zf*4)/k;c.stroke(s.p)}
  c.globalAlpha=.95;for(const s of coast){if(k>16&&s.coast=='pac'&&s.lat<34.6)continue;c.strokeStyle=lcol(lv.c.get(s));c.lineWidth=(9+zf*2)/k;c.stroke(s.p)}c.globalAlpha=1;
  c.fillStyle=cols.foreign;c.fill(nb);c.fillStyle=cols.land;c.fill(land,'evenodd');c.strokeStyle=cols.edge;c.lineWidth=1/k;c.stroke(land);
  if(k>25)for(const m of mpa){c.globalAlpha=.6;c.fillStyle=m.no?cols.no:cols.near;c.fill(m.p);c.globalAlpha=1;c.strokeStyle=m.no?cols.no:cols.near;c.lineWidth=1.5/k;c.stroke(m.p)}
  if(LY&&k>25){c.globalAlpha=.6;c.fillStyle='#7f9c3c';c.fill(kelp);c.globalAlpha=.7;c.strokeStyle=cols.h1;c.lineWidth=1/k;c.stroke(depth);c.globalAlpha=1;if(k>120){c.strokeStyle='#a5763f';c.lineWidth=2.5/k;c.stroke(jetty)}}
  for(const s of rivers){c.strokeStyle=lcol(lv.r.get(s));c.lineWidth=(1.3+zf*.8)/k;c.stroke(s.p)}
  for(const l of lakes){const q=lcol(lv.l.get(l));c.fillStyle=q;c.fill(l.p,'evenodd');c.strokeStyle=q;c.lineWidth=(l.a<.5?2.2:1)/k;c.stroke(l.p)}
  c.setTransform(dpr,0,0,dpr,0,0);const sx=x=>(x-v.x)*k+W/2,sy=y=>(y-v.y)*k+H/2,used=[];
  if(k>16){const R=clamp(k/28,2.6,9);for(const s of spots){const x=sx(s.x),y=sy(s.y);if(x<-9||y<-9||x>W+9||y>H+9)continue;const r=lv.s.get(s);c.beginPath();c.arc(x,y,s.i==sel?R+3:R,0,7);c.fillStyle=r==-2?cols.no:lcol(r);c.fill();c.strokeStyle='#fff';c.lineWidth=R>5?2:1;c.stroke()}}
  const label=(t,x,y,f,st)=>{c.font=f;const w=c.measureText(t).width/2+4;if(x<w||x>W-w||y<14||y>H-8)return;if(used.some(u=>Math.abs(u[0]-x)<u[2]+w&&Math.abs(u[1]-y)<17))return;used.push([x,y,w]);c.textAlign='center';c.lineWidth=3.5;c.strokeStyle=cols.halo;c.strokeText(t,x,y);c.fillStyle=cols.ink;c.fillText(t,x,y);if(st){c.beginPath();c.arc(x,y+7,2.2,0,7);c.fill()}};
  if(LY&&k>150)for(const r of LY.reef)label('Reef: '+r[0],sx(X(r[2])),sy(Y(r[1])),'italic 500 12px Instrument Sans,sans-serif');if(LY&&k>150)for(const s of LY.shop)label(s[0]+' (tackle)',sx(X(s[2])),sy(Y(s[1])),'600 12px Instrument Sans,sans-serif',1);
  if(pin)used.push([sx(pin[0]),sy(pin[1])-14,18]);
  if(k>14)for(const l of lakes)if(l.n&&l.a*k>4)label(l.n,sx(X(l.lon)),sy(Y(l.lat))+4,'italic 600 13px Instrument Sans,sans-serif');
  if(k>420)for(const s of spots)if(s.i!=sel)label(s.n,sx(s.x),sy(s.y)-14,'600 13px Instrument Sans,sans-serif');
  const mr=k<9?1:k<18?3:k<40?6:20;for(const q of M.cities)if(q[4]<=mr)label(q[0],sx(X(q[2])),sy(Y(q[3]))-7,'600 13px Instrument Sans,sans-serif',1);
  if(pin){const x=sx(pin[0]),y=sy(pin[1]);c.save();c.translate(x,y);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,1,9,4,0,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(0,-17,14,Math.PI,0);c.closePath();c.fillStyle=cols.red;c.fill();c.stroke();c.beginPath();c.arc(0,-17,14,0,Math.PI);c.closePath();c.fillStyle='#fff';c.fill();c.strokeStyle='#33484d';c.lineWidth=1.5;c.stroke();c.fillStyle=cols.red;c.fillRect(-3,-39,6,8);c.restore()}}
 const draw=()=>{if(!raf)raf=requestAnimationFrame(()=>{if(W&&lv.c)paint();else raf=0})};
 const rescore=f=>{if(f)score=f;lv={c:new Map,r:new Map,l:new Map,s:new Map};for(const s of spots)lv.s.set(s,score(spotOf(s)));for(const s of coast)lv.c.set(s,Math.max(...['surf','pier','bay'].map(kind=>score({lat:s.lat,lon:s.lon,kind,coast:s.coast}))));for(const s of rivers)lv.r.set(s,score({lat:s.lat,lon:s.lon,kind:'river'}));for(const l of lakes)lv.l.set(l,score({lat:l.lat,lon:l.lon,kind:'lake'}));draw()};
 function spotOf(s){return{id:s.i,kind:s.k,name:s.n,lat:s.lat,lon:s.lon,coast:'pac',sea:1,st:'CA',state:'California',near:s.c+' County',m:s.m,s:s.s,r:s.r,pk:s.pk,fee:s.fee,wc:s.wc}}
 function locate(lon,lat,tol){const x=X(lon),y=Y(lat);let r;
  if(v.k>16){let m=Math.max(tol*1.1,0),b=null;for(const s of spots){const d=Math.hypot(s.x-x,s.y-y);if(d<m){m=d;b=s}}if(b)return spotOf(b);const z=mpaAt(lon,lat);if(z)return{err:z.no?'No fishing here. This is '+z.n+', a protected area.':z.n+' has its own fishing rules. Pick a marked spot, or read the state rules first.'}}
  const lk=lakes.find(l=>lon>=l.b[0]&&lon<=l.b[2]&&lat>=l.b[1]&&lat<=l.b[3]&&pip(l.r[0],lon,lat));
  const ls=()=>{let m=1e9,b=null,at;for(const l of lakes){const q=l.r[0];if(lon<l.b[0]-1||lon>l.b[2]+1||lat<l.b[1]-1||lat>l.b[3]+1)continue;for(let i=0;i<q.length;i+=2){const d=Math.hypot(X(q[i])-x,Y(q[i+1])-y);if(d<m){m=d;b=l;at=[X(q[i]),Y(q[i+1])]}}}return{d:m,s:b,at}};
  const co=nearest(coast,x,y),on=stateAt(lon,lat);
  if(lk)r={kind:'lake',name:lk.n||'Unnamed lake',at:[x,y]};
  else if(!on&&foreign(lon,lat))return{err:'This prototype covers the lower 48 states. Tap somewhere in the US.'};
  else if(!on){if(co.d>4&&co.d>tol)return{err:'That is far offshore. Tap closer to the coast for shore fishing.'};r={kind:'surf',name:'',at:co.at,sea:1}}
  else{const a=ls(),b=nearest(rivers,x,y),best=[[co.d,'c'],[a.d,'l'],[b.d,'r']].sort((p,q)=>p[0]-q[0])[0];
   if(best[0]>tol)r={kind:'pond',name:'',at:[x,y]};
   else if(best[1]=='c')r={kind:'surf',name:'',at:co.at,sea:1};
   else if(best[1]=='l')r={kind:'lake',name:a.s.n||'Unnamed lake',at:a.at};
   else r={kind:'river',name:b.s.n?(/river|creek|canal|bayou|fork/i.test(b.s.n)?b.s.n:b.s.n+' River'):'Unnamed river',at:b.at}}
  r.lon=lonOf(r.at[0]);r.lat=latOf(r.at[1]);const st=nearState(r.lon,r.lat);if(!st)return{err:'No US water found there. Tap closer to land.'};r.st=ABBR[st];r.state=st;r.coast=coastOf(r.lat,r.lon);const nc=nearCity(r.lon,r.lat);r.near=nc.mi<60?nc.n:'';return r}
 const P=new Map();let start=null,moved=0,pd=0;
 const zoomAt=(f,x,y)=>{const wx=(x-W/2)/v.k+v.x,wy=(y-H/2)/v.k+v.y;v.k*=f;limit();v.x=wx-(x-W/2)/v.k;v.y=wy-(y-H/2)/v.k;limit();draw()};
 const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,pos(e));if(P.size==1){start=pos(e);moved=0}else moved=99;pd=0});
 cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),n=pos(e);P.set(e.pointerId,n);if(P.size==1){moved=Math.max(moved,Math.hypot(n[0]-start[0],n[1]-start[1]));if(moved>6){v.x-=(n[0]-o[0])/v.k;v.y-=(n[1]-o[1])/v.k;limit();draw()}}else{const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoomAt(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2);pd=d}});
 const up=e=>{if(P.delete(e.pointerId)&&e.type=='pointerup'&&!P.size&&moved<=6){const[x,y]=pos(e);onTap(locate(lonOf((x-W/2)/v.k+v.x),latOf((y-H/2)/v.k+v.y),20/v.k))}pd=0};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY*.0016),...pos(e))},{passive:false});
 cv.addEventListener('keydown',e=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(m){v.x+=m[0]*60/v.k;v.y+=m[1]*60/v.k;limit();draw();e.preventDefault()}else if(e.key=='+'||e.key=='=')zoomAt(1.5,W/2,H/2);else if(e.key=='-')zoomAt(1/1.5,W/2,H/2);else if(e.key=='Enter')onTap(locate(lonOf(v.x),latOf(v.y),20/v.k))});
 const sizeWatch=new ResizeObserver(()=>{W=cv.clientWidth;H=cv.clientHeight;if(!W)return;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;limit();draw()});sizeWatch.observe(cv);
 const themeWatch=new MutationObserver(readCols);themeWatch.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',readCols);readCols();
 const info=(lon,lat)=>{const st=nearState(lon,lat);if(!st)return null;const nc=nearCity(lon,lat);return{st:ABBR[st],state:st,coast:coastOf(lat,lon),near:nc.mi<60?nc.n:''}};
 return{rescore,locate,info,mpaAt,offCoast:(lon,lat)=>nearest(coast,X(lon),Y(lat)).d*40075/1000*Math.cos(lat/57.3),levels:()=>({spots:spots.map(s=>({i:s.i,n:s.n,lon:s.lon,lat:s.lat,l:lv.s.get(s)})),lines:[...coast.map(s=>({p:s.l,l:lv.c.get(s),k:'c',so:s.coast=='pac'&&s.lat<34.6})),...rivers.map(s=>({p:s.l,l:lv.r.get(s),k:'r'}))],lakes:lakes.map(s=>({r:s.r,l:lv.l.get(s)}))}),zoom:f=>zoomAt(f,W/2,H/2),all(){v.k=0;v.x=X(-96.5);v.y=Y(38.6);limit();draw()},spot:i=>spotOf(spots[i]),near(lat,lon,n){return spots.map(s=>[Math.hypot(s.lat-lat,(s.lon-lon)*.83),s]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])},go(lon,lat,k){v.x=X(lon);v.y=Y(lat);if(k)v.k=k;limit();draw()},pin(p){sel=p&&p.id!=null?p.id:-1;pin=p?[X(p.lon),Y(p.lat)]:null;draw()},
  places:q=>{q=q.toLowerCase();const ws=q.split(/[\s,]+/).filter(Boolean),hit=t=>{t=t.toLowerCase();return ws.every(w=>t.includes(w))};const o=[];for(const s of spots)if(hit(s.n+', '+s.c))o.push({n:s.n,s:s.c+' County',lon:s.lon,lat:s.lat,k:300,i:s.i,r:s.n.toLowerCase().startsWith(q)?-1:.5});for(const c of M.cities)if(hit(c[0]+', '+c[1]))o.push({n:c[0],s:c[1],lon:c[2],lat:c[3],k:70,place:1,r:c[0].toLowerCase().startsWith(q)?0:1});for(const l of lakes)if(l.n&&hit(l.n))o.push({n:l.n,s:'Lake',lon:l.r[0][0],lat:l.r[0][1],k:clamp(60/Math.sqrt(l.a+.02),12,150),r:l.n.toLowerCase().startsWith(q)?0:1});return o.sort((a,b)=>a.r-b.r).slice(0,7)}}}
