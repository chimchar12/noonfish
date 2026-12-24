// Paints a side-view fish pixel by pixel from a species description. Runs in the browser.
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mc=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const css=(c,a=1)=>`rgba(${c.map(x=>Math.round(cl(x,0,255))).join()},${a})`;
const H2=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g);return mix(mix(H2(i,j),H2(i+1,j),a),mix(H2(i,j+1),H2(i+1,j+1),a),b)};
const fbm=(x,y)=>noise(x,y)*.5+noise(x*2.1+7,y*2.1)*.3+noise(x*4.3,y*4.3+9)*.2;
// monotone cubic through points, so outlines never wobble
function curve(P){const n=P.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 return x=>{if(x<=P[0][0])return P[0][1];if(x>=P[n-1][0])return P[n-1][1];let i=0;while(x>P[i+1][0])i++;const h=P[i+1][0]-P[i][0],t=(x-P[i][0])/h,q=t*t,c=q*t;return(2*c-3*q+1)*P[i][1]+(c-2*q+t)*h*m[i]+(3*q-2*c)*P[i+1][1]+(c-q)*h*m[i+1]}}
// spots scattered on a jittered grid; returns 0..1 coverage. sz is radius as a share of the cell
const dots=(x,y,cell,sz,keep,seed=0)=>{const i=Math.floor(x/cell),j=Math.floor(y/cell);let m=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const p=i+a,q=j+b;if(H2(p+seed,q*3+seed)>keep)continue;const cx=(p+.2+.6*H2(p*7+seed,q))*cell,cy=(q+.2+.6*H2(p,q*7+seed))*cell,r=cell*sz*(.6+.7*H2(p*3,q*5+seed)),an=noise(p,q)*6,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)*(1+.1*Math.sin(2*Math.atan2(dy,dx)+an)+.07*Math.sin(3*Math.atan2(dy,dx)-an*2));m=Math.max(m,1-ss(r*.72,r*1.1,d))}return m};
const W=1800,H=900;
function paintFish(S){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.lineCap=c.lineJoin='round';
 const D=S.D,L=Math.min(S.L||1290,560/D),x0=(W-L*(1+(S.tail.len||.2)))/2+(S.dx||0)*L,y0=H/2+(S.dy||0)*L;
 const bl=S.blunt??.8,snub=u=>bl*Math.sqrt(Math.max(0,u))*Math.exp(-u/.045),Tc=curve(S.top),Bc=curve(S.bot),T0=u=>Tc(u)+snub(u),B0=u=>Bc(u)+snub(u)*.9,top=u=>y0-T0(u)*D*L,bot=u=>y0+B0(u)*D*L,mid=u=>(top(u)+bot(u))/2,half=u=>(bot(u)-top(u))/2,X=u=>x0+u*L;
 const at=(u,v)=>[X(u),mid(u)+v*half(u)];
 let Hm=0;const N=600,Uc=[0];for(let i=0;i<=N;i++)Hm=Math.max(Hm,half(i/N));for(let i=1;i<=N;i++)Uc[i]=Uc[i-1]+1/Math.pow(cl(half(i/N)/Hm,.3),.55)/N;const uc=u=>{const k=cl(u)*N,i=Math.min(N-1,Math.floor(k));return mix(Uc[i],Uc[i+1],k-i)};
 // ---- fins. Each is a set of rays from a base line to a shaped edge
 function rays(R,o){const col=hex(o.c),dk=o.ray?hex(o.ray):mc(col,[12,16,16],.55),lt=mc(col,[255,250,235],.35),n=R.length;
  c.save();c.beginPath();R.forEach((r,i)=>i?c.lineTo(...r.a):c.moveTo(...r.a));for(let i=n-1;i>=0;i--){const r=R[i];if(o.spiny&&i<o.spiny&&i<n-1){const q=R[i+1],mx=(r.b[0]+q.b[0])/2,my=(r.b[1]+q.b[1])/2,bx=(r.a[0]+q.a[0])/2,by=(r.a[1]+q.a[1])/2;c.quadraticCurveTo(mix(mx,bx,.2),mix(my,by,.2),...r.b)}else c.lineTo(...r.b)}c.closePath();
  let ax=0,ay=0,bx=0,by=0;for(const r of R){ax+=r.a[0]/n;ay+=r.a[1]/n;bx+=r.b[0]/n;by+=r.b[1]/n}const g=c.createLinearGradient(ax,ay,bx,by);g.addColorStop(0,css(mc(col,[10,14,14],.22),1));g.addColorStop(.45,css(col,o.al||.9));g.addColorStop(1,css(o.tip?hex(o.tip):mc(col,[255,255,255],.12),o.al2||.78));c.fillStyle=g;c.fill();c.save();c.clip();
  if(o.pat)o.pat(c,R);
  for(let i=0;i<n;i++){const r=R[i],sp=o.spiny&&i<o.spiny,dx=r.b[0]-r.a[0],dy=r.b[1]-r.a[1],ln=Math.hypot(dx,dy)||1,nx=-dy/ln,ny=dx/ln;
   if(sp){c.fillStyle=css(dk,.85);c.beginPath();c.moveTo(r.a[0]+nx*4.5,r.a[1]+ny*4.5);c.lineTo(...r.b);c.lineTo(r.a[0]-nx*4.5,r.a[1]-ny*4.5);c.fill();c.strokeStyle=css(lt,.7);c.lineWidth=1.6;c.beginPath();c.moveTo(r.a[0]+nx*2,r.a[1]+ny*2);c.lineTo(...r.b);c.stroke()}
   else{const M=[r.a[0]+dx*.5,r.a[1]+dy*.5],q=R[Math.min(n-1,i+1)],p=R[Math.max(0,i-1)],w=.24;c.strokeStyle=css(dk,.55);c.lineWidth=2.6;c.beginPath();c.moveTo(...r.a);c.lineTo(...M);c.lineTo(mix(r.b[0],p.b[0],w),mix(r.b[1],p.b[1],w));c.moveTo(...M);c.lineTo(mix(r.b[0],q.b[0],w),mix(r.b[1],q.b[1],w));c.stroke();c.strokeStyle=css(lt,.4);c.lineWidth=1.3;c.beginPath();c.moveTo(r.a[0]+nx*2.4,r.a[1]+ny*2.4);c.lineTo(M[0]+nx*2.4,M[1]+ny*2.4);c.lineTo(r.b[0],r.b[1]);c.stroke()}}
  c.restore();c.strokeStyle=css(dk,.6);c.lineWidth=2.2;c.stroke();if(o.lead){c.strokeStyle=o.lead;c.lineWidth=7;c.beginPath();c.moveTo(...R[0].a);c.lineTo(...R[0].b);c.stroke()}c.restore()}
 function edgeFin(o,dir){const h=curve(o.h),n=o.n||16,R=[];for(let i=0;i<n;i++){const s=i/(n-1),u=mix(o.a,o.b,s),y=dir<0?top(u):bot(u),le=mix(o.lean??.55,o.lean2??.95,s),l=h(s)*L;R.push({a:[X(u),y-dir*9],b:[X(u)+Math.sin(le)*l,y+dir*Math.cos(le)*l],s})}rays(R,{c:S.fin,...o})}
 function fan(o,p,base,ba){const n=o.n||13,R=[],h=curve(o.h||[[0,.8],[.16,.97],[.32,1],[.6,.86],[.85,.62],[1,.42]]);for(let i=0;i<n;i++){const s=i/(n-1),a=mix(o.a0,o.a1,s),l=o.len*L*h(s);const q=[p[0]+Math.cos(ba)*base*L*(s-.5),p[1]+Math.sin(ba)*base*L*(s-.5)];R.push({a:q,b:[q[0]+Math.cos(a)*l,q[1]+Math.sin(a)*l],s})}rays(R,{c:S.fin,...o})}
 const t=S.tail;if(t.k=='shark'){c.save();const g=c.createLinearGradient(0,y0-200,0,y0+120);g.addColorStop(0,t.c);g.addColorStop(1,t.c2||t.c);c.fillStyle=g;const x=X(.97),yt=top(.97),yb=bot(.97),q=L;c.beginPath();c.moveTo(x,yt+2);c.bezierCurveTo(x+q*.05,yt-q*.012,x+q*.12,yt-q*.045,x+q*.2,yt-q*.07);c.lineTo(x+q*.212,yt-q*.045);c.lineTo(x+q*.185,yt-q*.03);c.lineTo(x+q*.19,yt-q*.018);c.bezierCurveTo(x+q*.13,yt+q*.002,x+q*.1,yb+q*.004,x+q*.075,yb+q*.012);c.bezierCurveTo(x+q*.07,yb+q*.03,x+q*.068,yb+q*.05,x+q*.06,yb+q*.058);c.bezierCurveTo(x+q*.035,yb+q*.04,x+q*.02,yb+q*.015,x-4,yb-2);c.closePath();c.fill();c.clip();c.fillStyle=t.spot;for(const[a,b,w]of[[.05,.0,.02],[.1,-.022,.018],[.15,-.042,.014],[.19,-.058,.01]]){c.beginPath();c.ellipse(x+q*a,yt+q*b,q*w,q*.02,-.3,0,7);c.fill()}c.restore()}
 else{const R=[],n=t.n||25,K={fork:[.125,.225,1.7],deep:[.075,.225,1.35],soft:[.165,.195,1.8],round:[.185,.15,2],flat:[.18,.185,2],wavy:[.17,.18,2]}[t.k],th=t.th||{fork:.62,deep:.7,soft:.46,round:.4,flat:.42,wavy:.42}[t.k],m=t.sc||1;for(let i=0;i<n;i++){const s=i/(n-1)*2-1,a=s*th+(t.up||0),l=mix(K[0],K[1],Math.pow(Math.abs(s),K[2]))*L*m*(['soft','round','flat','wavy'].includes(t.k)?1-.17*ss(.8,1,Math.abs(s)):1-.03*ss(.9,1,Math.abs(s)))*(t.k=='wavy'?1-.05*Math.cos(s*Math.PI*2):1),p=at(.985,s*.9);R.push({a:p,b:[p[0]+Math.cos(a)*l,p[1]+Math.sin(a)*l],s:(s+1)/2})}rays(R,{c:S.fin,...t})}
 for(const f of S.dorsal||[]){f.shark?sharkFin(f,-1):edgeFin(f,-1)}for(const f of S.anal||[])f.shark?sharkFin(f,1):edgeFin(f,1);
 function sharkFin(f,d){const y=u=>d<0?top(u):bot(u),A=[X(f.a),y(f.a)-d*6],B=[X(f.b),y(f.b)-d*6],h=f.h*L,tx=X(f.b)+(f.back||0)*L,ty=y(f.b)+d*h;c.save();const g=c.createLinearGradient(0,A[1],0,ty);g.addColorStop(0,f.c);g.addColorStop(1,f.c2||f.c);c.fillStyle=g;c.beginPath();c.moveTo(...A);c.bezierCurveTo(mix(A[0],tx,.4),mix(A[1],ty,.55),mix(A[0],tx,.7),ty,tx,ty);c.bezierCurveTo(tx-h*.12,mix(ty,B[1],.5),B[0]-h*.05,mix(ty,B[1],.8),B[0]+h*.35,B[1]+d*h*.12);c.lineTo(...B);c.closePath();c.fill();c.strokeStyle='#0004';c.lineWidth=2;c.stroke();if(f.spot){c.clip();c.fillStyle=f.spot;c.beginPath();c.ellipse(mix(A[0],tx,.55),mix(A[1],ty,.35),h*.35,h*.3,0,0,7);c.fill()}c.restore()}
 if(S.finlets)for(const d of[-1,1])for(let i=0;i<S.finlets;i++){const u=mix(d<0?.76:.78,.955,i/(S.finlets-1)),y=d<0?top(u):bot(u),l=L*.022;c.fillStyle=S.finletc||S.fin;c.beginPath();c.moveTo(X(u)-l*.5,y-d*4);c.quadraticCurveTo(X(u)+l*.4,y+d*l*.75,X(u)+l*1.2,y+d*l*.5);c.lineTo(X(u)+l*.5,y-d*4);c.fill()}
 if(S.pelvic){const p=S.pelvic;fan({n:8,a0:p.a0??1.25,a1:p.a1??.45,h:[[0,.85],[.3,1],[1,.4]],...p},[X(p.u),bot(p.u)-10],p.base||.03,0)}
 // ---- body
 const g=S.gill||.27,ug=v=>g+.012-(v<0?.075:.10)*v*v,st=S.col.map(([v,h])=>[v,hex(h)]),base=v=>{if(v<=st[0][0])return st[0][1];for(let i=1;i<st.length;i++)if(v<=st[i][0])return mc(st[i-1][1],st[i][1],ss(st[i-1][0],st[i][0],v)*.6+.4*(v-st[i-1][0])/(st[i][0]-st[i-1][0]));return st[st.length-1][1]};
 const hc=S.head&&S.head.map(([v,h])=>[v,hex(h)]),hb=v=>{for(let i=1;i<hc.length;i++)if(v<=hc[i][0])return mc(hc[i-1][1],hc[i][1],cl((v-hc[i-1][0])/(hc[i][0]-hc[i-1][0])));return hc[hc.length-1][1]};
 const ll=S.ll&&curve(S.ll),bx=Math.floor(x0)-4,bw=Math.ceil(L*1.04)+12,oc=document.createElement('canvas');oc.width=bw;oc.height=H;const o2=oc.getContext('2d'),im=o2.createImageData(bw,H),px=im.data;
 const rows=S.rows||17,rr=S.round??1,sm=S.scale??.6,lx=-.32,ly=-.66,lz=.68,hx=-.17,hy=-.36,hz=.917,wet=S.wet??.55,sil=S.silver||0;
 for(let i=0;i<bw;i++){const u=(bx+i-x0)/L;if(u<-.001||u>1.03)continue;const m=mid(cl(u)),h=half(cl(u));if(h<.5)continue;const y1=Math.max(0,Math.floor(m-h)-1),y2=Math.min(H-1,Math.ceil(m+h)+1),U=uc(cl(u)),sl=(mid(cl(u+.01))-mid(cl(u-.01)))/(L*.02),swid=(half(cl(u-.012))-half(cl(u+.012)))/(L*.024);
  for(let y=y1;y<=y2;y++){const v=(y-m)/h;let a=cl(h-Math.abs(y-m)+.5);if(u>1)a*=ss(0,.006,.026*(1-v*v)-(u-1));if(a<=0)continue;const V=cl(v,-1,1),w=Math.asin(V)/(Math.PI/2),G=ug(V),head=1-ss(-.003,.003,u-G),hd=u-G;
   let k=base(V);if(hc)k=mc(k,hb(V),1-ss(-.05,.012,hd));
   const f=fbm(u*26,w*9),f2=fbm(u*90,w*30);k=k.map(q=>q*(1+(f-.5)*(S.mott??.16)+(f2-.5)*.09));
   const e={u,v:V,w,x:u*L,y:w*Hm*1.3,U,head,f,f2,h};if(S.pat)k=S.pat(k,e)||k;
   // normal of a rounded body
   let ny=V*mix(.94,.7,1-rr),nx=-Math.pow(cl(1-u/.12),2)*.55-swid*.8*Math.abs(V)*.4;let bz=0,rim=0;
   if(sm&&head<.99&&!(S.naked)){const sx=U*rows*(S.sa||2.35),sy=w*rows;let bestx=1e9,bd=0;const r0=Math.round(sy);for(let q=r0-1;q<=r0+1;q++){const of=(q&1)?.5:0,c0=Math.floor(sx-of);for(let z=c0-1;z<=c0+1;z++){const cx=z+of,dx=(sx-cx)*.86,dy=(sy-q)*.62,d=Math.hypot(dx,dy)/.79;if(d<1&&cx<bestx){bestx=cx;bd=d}}}
    const fade=(1-head)*(1-ss(.9,1.0,Math.abs(V)))*(1-ss(.97,1.02,u));rim=ss(.8,.99,bd)*fade;const lit=(ss(.45,.8,bd)-ss(.8,.95,bd))*fade;const j=H2(Math.round(bestx*2),r0)-.5;k=k.map(q=>q*(1-rim*.38*sm*(1-.55*ss(.3,.8,V))+lit*.13*sm+j*.07*sm*fade));nx+=lit*.16*sm;bz=lit}
   if(ll&&u>G){const q=ll(u),d=Math.abs(V-q)*h;const z=1-ss(1.5,4.2,d);if(z>0){const dash=S.lld===0?1:.55+.45*Math.sin(U*rows*(S.sa||2.35)*6.283);k=mc(k,S.llc?hex(S.llc):k.map(q=>q*.45),z*.75*dash)}}
   // cheek, gill cover
   if(!S.shark){const E=(S.eyeu||.12);k=k.map(q=>q*(1-.42*Math.exp(-(((hd-.004)/.0055)**2))*ss(-.75,-.3,V)*(1-ss(.93,1,V))+.12*Math.exp(-(((hd+.012)/.009)**2))));const pd=u-(G-.075+.02*V);if(V>-.15&&V<.85)k=k.map(q=>q*(1-.2*Math.exp(-((pd/.004)**2))*ss(-.15,.15,V)*(1-ss(.6,.85,V))))}
   else for(let z=0;z<5;z++){const gx=.185+z*.0165+.012*(1-V*V)*0;const q=(u-gx-.006*V)/.0022;if(V>-.38&&V<.42)k=k.map(p=>p*(1-.55*Math.exp(-q*q)*(1-ss(.25,.42,Math.abs(V-.02)))))}
   const nz=Math.sqrt(Math.max(.02,1-nx*nx-ny*ny));const df=Math.max(0,nx*lx+ny*ly+nz*lz),sp=Math.pow(Math.max(0,nx*hx+ny*hy+nz*hz),S.shine||34);
   let sh=.44+.72*df;sh+=.42*ss(.15,.95,V)*(S.round?.25:1);sh*=1-.2*ss(.88,1,Math.abs(V));
   if(sil){const b=fbm(u*5,w*20+3);sh*=1+sil*(b-.5)*.45;const ir=Math.sin(u*7+w*8+f*3)*sil*.05*(1-Math.abs(V));k=[k[0]*(1+ir),k[1],k[2]*(1-ir)]}
   k=k.map(q=>q*sh);const s=(sp*wet*(.72+.55*f)+bz*sp*.35)*(1-rim*.5)*(V<.75?1:.4);k=k.map(q=>q+(255-q)*cl(s,0,.8));
   const z=(y*bw+i)*4;px[z]=cl(k[0],0,255);px[z+1]=cl(k[1],0,255);px[z+2]=cl(k[2],0,255);px[z+3]=a*255}}
 o2.putImageData(im,0,0);c.drawImage(oc,bx,0);
 // ---- mouth
 const mo=S.mouth;if(mo){const q=mo.p.map(([u,v])=>at(u,v)),lip=mo.lip?hex(mo.lip):null,pa=()=>{c.beginPath();c.moveTo(...q[0]);q.length==4?c.bezierCurveTo(...q[1],...q[2],...q[3]):c.quadraticCurveTo(...q[1],...q[2])};if(lip){c.strokeStyle=css(lip,.95);c.lineWidth=(mo.lw||.013)*L;pa();c.stroke();c.strokeStyle='#0003';c.lineWidth=2;c.save();c.translate(0,(mo.lw||.013)*L*.5);pa();c.stroke();c.restore()}c.strokeStyle='#1a100cdd';c.lineWidth=mo.w||4.5;pa();c.stroke();
  if(mo.max){const e=q[q.length-1];c.strokeStyle='#0005';c.lineWidth=3;c.beginPath();c.moveTo(e[0]-L*.045,e[1]-L*.02);c.quadraticCurveTo(e[0]+L*.012,e[1]-L*.022,e[0]+L*.004,e[1]+L*.012);c.stroke()}
  if(mo.teeth){c.fillStyle='#fffdf2';for(let i=1;i<(mo.teeth);i++){const s=i/mo.teeth,p=q.length==3?[mix(mix(q[0][0],q[1][0],s),mix(q[1][0],q[2][0],s),s),mix(mix(q[0][1],q[1][1],s),mix(q[1][1],q[2][1],s),s)]:q[0];c.beginPath();c.moveTo(p[0]-4,p[1]);c.lineTo(p[0],p[1]+(i%2?10:-10)*(mo.ts||1));c.lineTo(p[0]+4,p[1]);c.fill()}}}
 // ---- nostril and eyes
 for(const e of S.eyes||[{u:S.eyeu||.12,v:S.eyev??-.25,r:S.eyer||.026}]){const p=at(e.u,e.v),r=e.r*L,ir=hex(S.iris||'#d9b24a');c.save();c.translate(...p);if(e.sq)c.scale(1,e.sq);
  let q=c.createRadialGradient(0,0,r*.8,0,0,r*1.45);q.addColorStop(0,'rgba(0,0,0,.55)');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.beginPath();c.arc(0,0,r*1.45,0,7);c.fill();
  q=c.createRadialGradient(0,0,r*.4,0,0,r);q.addColorStop(0,css(mc(ir,[255,255,255],.35)));q.addColorStop(.55,css(ir));q.addColorStop(1,css(mc(ir,[20,16,10],.62)));c.fillStyle=q;c.beginPath();c.arc(0,0,r,0,7);c.fill();
  c.strokeStyle='#0a0a0acc';c.lineWidth=r*.12;c.stroke();c.fillStyle='#07090b';c.beginPath();if(S.slit)c.ellipse(0,0,r*.62,r*.28,0,0,7);else c.ellipse(-r*.04,0,r*.55,r*.52,0,0,7);c.fill();q=c.createLinearGradient(0,-r,0,r);q.addColorStop(0,'rgba(190,220,235,.35)');q.addColorStop(.5,'rgba(255,255,255,0)');c.fillStyle=q;c.beginPath();c.arc(0,0,r*.95,0,7);c.fill();
  c.fillStyle='#fffffff0';c.beginPath();c.ellipse(-r*.26,-r*.32,r*.2,r*.15,-.5,0,7);c.fill();c.fillStyle='#ffffff70';c.beginPath();c.arc(r*.24,r*.28,r*.09,0,7);c.fill();c.restore()}
 if(S.nos!==0){const n=S.nos||[(S.eyeu||.12)*.52,(S.eyev??-.25)*.9],p=at(...n);c.fillStyle='#0a0806aa';c.beginPath();c.ellipse(p[0],p[1],L*.0045,L*.0032,.4,0,7);c.fill();c.beginPath();c.ellipse(p[0]+L*.012,p[1]-L*.003,L*.0035,L*.0026,.4,0,7);c.fill()}
 // ---- whiskers
 for(const b of S.barbels||[]){const p=at(b.u,b.v),e=[p[0]+b.dx*L,p[1]+b.dy*L],w=(b.w||.006)*L,mx=mix(p[0],e[0],.45)+(b.cx||0)*L,my=mix(p[1],e[1],.45)+(b.cy||0)*L;c.fillStyle=b.c;c.beginPath();c.moveTo(p[0]-w,p[1]);c.quadraticCurveTo(mx-w*.6,my,...e);c.quadraticCurveTo(mx+w*.7,my,p[0]+w,p[1]);c.fill();c.strokeStyle='#0005';c.lineWidth=1.5;c.stroke()}
 // ---- side fin with a soft shadow
 const pf=S.pect;if(pf){if(pf.shark){const p=at(pf.u,pf.v),l=pf.len*L;c.save();const gr=c.createLinearGradient(p[0],p[1],p[0]+l*.6,p[1]+l*.8);gr.addColorStop(0,pf.c);gr.addColorStop(1,pf.c2||pf.c);c.fillStyle=gr;c.shadowColor='#0006';c.shadowBlur=14;c.beginPath();c.moveTo(p[0],p[1]);c.bezierCurveTo(p[0]+l*.2,p[1]+l*.4,p[0]+l*.45,p[1]+l*.75,p[0]+l*.72,p[1]+l*.85);c.bezierCurveTo(p[0]+l*.75,p[1]+l*.55,p[0]+l*.7,p[1]+l*.3,p[0]+l*.62,p[1]+l*.04);c.closePath();c.fill();c.restore()}
  else{const p=at(pf.u,pf.v),a=pf.ang??.32,s=pf.sp??.42;c.save();c.filter='blur(9px)';c.globalAlpha=.3;fan({n:4,al:1,al2:1,...pf,c:'#101010',ray:'#101010',a0:a-s*.4,a1:a+s},[p[0]+6,p[1]+14],pf.base||.035,1.45);c.restore();fan({n:13,al:.8,al2:.62,...pf,a0:a-s,a1:a+s},p,pf.base||.035,1.45)}}
 return cv}
