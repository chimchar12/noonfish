// The catch log. Lives only in this browser: the list in localStorage, photos in IndexedDB.
const CatchLog=(()=>{
const KEY='noonfish-catches',E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const all=()=>{try{const a=JSON.parse(localStorage[KEY]||'[]');return Array.isArray(a)?a:[]}catch{return[]}};
const put=a=>{try{localStorage[KEY]=JSON.stringify(a);return true}catch{return false}};
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('noonfish',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const photo=async(mode,id,v)=>{const d=await db();try{return await new Promise((ok,no)=>{const t=d.transaction('photos',mode=='get'?'readonly':'readwrite'),s=t.objectStore('photos'),r=mode=='get'?s.get(id):mode=='put'?s.put(v,id):s.delete(id);t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
// phone photos are huge, so keep a copy 1000 px wide
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,1000/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};i.onerror=()=>{URL.revokeObjectURL(u);no(Error('not a picture'))};i.src=u});
const fishOf=e=>FISH.find(f=>f.id==e.f),nameOf=e=>fishOf(e)?.n||e.o||'Unknown fish',len=e=>parseFloat(e.len)||0;
const same=(a,b)=>nameOf(a).toLowerCase()==nameOf(b).toLowerCase();
const best=(a,e)=>{const s=a.filter(x=>same(x,e)&&len(x));return s.length>1&&len(e)&&s.every(x=>x==e||len(x)<len(e))};
async function add(e,file){const a=all();e={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...e};let bad='';if(file)try{await photo('put',e.id,await shrink(file));e.ph=1}catch{bad='The photo could not be saved, but the catch was.'}
 a.push(e);if(!put(a))return{err:'This browser would not save it. Private browsing often blocks saving.'};navigator.storage?.persist?.().catch(()=>{});return{n:a.length,best:best(a,e),bad}}
const when=d=>{const[y,m,x]=d.split('-').map(Number);return new Date(y,m-1,x).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})};
const nth=n=>n+(/1[123]$/.test(n)?'th':['th','st','nd','rd'][n%10]||'th');
const picker=(id,label)=>`<label class="ghost shot" for="${id}">${label}<input id="${id}" type="file" accept="image/*"></label>`;

let view='list',gone=null,said='',file=null,drop=false;
function page(el,ctx){
 const a=all();if(view!='list')return form(el,ctx,a);
 const s=[...a].sort((x,y)=>y.d.localeCompare(x.d)||a.indexOf(y)-a.indexOf(x)),big=a.reduce((m,x)=>len(x)>len(m||{})?x:m,null),kinds=new Set(a.map(x=>nameOf(x).toLowerCase())).size;
 const rest='<label class="ghost shot" for="crest">Restore a backup<input id="crest" type="file" accept=".json,application/json"></label>';
 el.innerHTML=`<div class="wrap logp"><div class="logh"><h1>Your catches</h1>${a.length?'<button class="go" data-log="new">Add a catch</button>':''}</div>
 ${said?`<p class="undo" role="status">${said}</p>`:''}${gone?`<p class="undo" role="status">${E(nameOf(gone.e))} deleted. <button data-log="undo">Undo</button></p>`:''}
 ${a.length?`<dl class="ticket logt"><div><dt>Landed</dt><dd>${a.length}</dd></div><div><dt>Kinds of fish</dt><dd>${kinds}</dd></div><div><dt>Longest</dt><dd>${big?len(big)+' in':'Not measured'}${big?`<small>${E(nameOf(big))}</small>`:''}</dd></div></dl>
 <ul class="catches">${s.map(e=>`<li><button data-log="${e.id}" aria-label="Edit ${E(nameOf(e))}, ${when(e.d)}"><span class="cpic" ${e.ph?`data-ph="${e.id}"`:''}>${fishOf(e)?fishArt(fishOf(e)).replace(/alt="[^"]*"/,'alt=""'):FLOAT}</span><span class="cinf"><b>${E(nameOf(e))}</b><span>${[len(e)?len(e)+' in':'',e.kept?'Kept':'Let go'].filter(Boolean).join(', ')}</span><span class="soft">${when(e.d)}${e.at?', '+E(e.at):''}</span>${e.note?`<span class="cnote">${E(e.note)}</span>`:''}${best(a,e)?'<i class="pb">Personal best</i>':''}</span></button></li>`).join('')}</ul>
 <p class="soft small">Saved only on this device, and private to you. Clearing your browser data erases it, so save a backup now and then. It includes your photos, and you can restore it on a new phone.</p><div class="logk"><button class="ghost" data-log="backup">Save a backup</button>${rest}<button class="ghost" data-log="csv">Download as a spreadsheet</button></div>`
 :`<div class="cnone">${fishArt(FISH.find(f=>f.id==ctx.fish)||FISH[0]).replace(/alt="[^"]*"/,`alt=""`)}<h2>Your first one goes here</h2><p>When you land a fish, tap <b>I landed a fish</b> on the last step at the water. It helps you name it, checks the legal size where we have it, and saves it here.</p><button class="go" data-log="new">Add one from before</button></div><p class="soft small">Your list stays on this device. Nobody else can see it.</p><div class="logk">${rest}</div>`}</div>`;said='';
 const rf=el.querySelector('#crest');if(rf)rf.onchange=async()=>{const f=rf.files[0];if(!f)return;said=await restore(f);if(rf.isConnected){page(el,ctx);scrollTo(0,0)}};
 el.querySelectorAll('[data-ph]').forEach(async x=>{try{const v=await photo('get',x.dataset.ph);if(v&&x.isConnected){x.innerHTML='<img class="cph" alt="">';x.firstChild.src=v}}catch{}});
 el.onclick=ev=>{const b=ev.target.closest('[data-log]');if(!b)return;const v=b.dataset.log;
  if(v=='csv')return csv(a);if(v=='backup')return backup(a);if(v=='undo'){const n=all();n.splice(Math.min(gone.i,n.length),0,gone.e);put(n);gone=null;return page(el,ctx)}
  if(gone){if(gone.e.ph)photo('del',gone.e.id).catch(()=>{});gone=null}view=v;file=null;drop=false;page(el,ctx);scrollTo(0,0)}}
function form(el,ctx,a){const old=a.find(x=>x.id==view),e=old||{f:ctx.fish||'',len:'',d:ctx.today,at:ctx.place||'',kept:0,note:''};
 el.innerHTML=`<div class="wrap logp"><h1>${old?'Edit catch':'Add a catch'}</h1><form class="logf"><label for="cf">Fish<select id="cf">${[['f','Fresh water'],['s','Salt water']].map(([w,t])=>`<optgroup label="${t}">${FISH.filter(f=>KINDS[f.k[0]].w==w).map(f=>`<option value="${f.id}" ${f.id==e.f?'selected':''}>${f.n}</option>`).join('')}</optgroup>`).join('')}<option value="" ${e.f?'':'selected'}>Something else</option></select></label>
 <label for="co" id="cow" ${e.f?'hidden':''}>What was it?<input id="co" maxlength="60" value="${E(e.o)}" placeholder="Leave blank if you are not sure"></label>
 <div class="fields"><label for="cl">Length in inches<input id="cl" type="number" min="0" max="120" step="0.25" inputmode="decimal" value="${E(e.len)}"></label><label for="cd">Date<input id="cd" type="date" max="${ctx.today}" value="${E(e.d)}" required></label></div>
 <label for="ca">Where<input id="ca" maxlength="80" value="${E(e.at)}"></label>
 <div class="kinds kept" role="group" aria-label="Did you keep it?"><button type="button" data-kept="0" aria-pressed="${!e.kept}">Let it go</button><button type="button" data-kept="1" aria-pressed="${!!e.kept}">Kept it</button></div>
 <label for="cn">Notes<input id="cn" maxlength="200" value="${E(e.note)}" placeholder="Bait, tide, what worked"></label>
 <div class="phot">${picker('cp',e.ph?'Change photo':'Add a photo')}<span id="cpv" class="soft small"></span>${e.ph?'<button type="button" class="ghost" data-log="nophoto">Remove photo</button>':''}</div>
 <p class="warn" id="cerr" role="alert" hidden></p>
 <button class="go">${old?'Save changes':'Save catch'}</button><div class="logb"><button type="button" class="ghost" data-log="back">Cancel</button>${old?'<button type="button" class="ghost" data-log="del">Delete this catch</button>':''}</div></form></div>`;
 const q=s=>el.querySelector(s);let kept=e.kept?1:0;const prev=src=>{q('#cpv').innerHTML='<img class="cph" alt="Your photo">';q('#cpv img').src=src};
 if(e.ph)photo('get',e.id).then(v=>v&&!file&&!drop&&q('#cpv')&&prev(v)).catch(()=>{});
 q('#cf').onchange=x=>q('#cow').hidden=!!x.target.value;q('#cp').onchange=x=>{file=x.target.files[0]||null;if(file){drop=false;const u=URL.createObjectURL(file);prev(u)}};
 const back=()=>{view='list';file=null;page(el,ctx);scrollTo(0,0)};
 el.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.kept){kept=+b.dataset.kept;el.querySelectorAll('[data-kept]').forEach(x=>x.setAttribute('aria-pressed',x==b));return}
  const v=b.dataset.log;if(v=='back')back();if(v=='nophoto'){drop=true;file=null;q('#cpv').textContent='The photo goes when you save.';b.remove()}
  if(v=='del'){const n=all(),i=n.findIndex(x=>x.id==e.id);gone={e:n[i],i};n.splice(i,1);put(n);back()}};
 q('form').onsubmit=async ev=>{ev.preventDefault();const x={f:q('#cf').value,o:q('#cf').value?'':q('#co').value.trim(),len:q('#cl').value,d:q('#cd').value||ctx.today,at:q('#ca').value.trim(),kept,note:q('#cn').value.trim()},sb=q('form>.go'),er=t=>{q('#cerr').textContent=t;q('#cerr').hidden=false;sb.disabled=false};sb.disabled=true;
  if(!old){const r=await add(x,file);if(r.err||r.bad){if(r.bad){view=all().at(-1).id;file=null;page(el,ctx);el.querySelector('#cerr').textContent=r.bad;el.querySelector('#cerr').hidden=false}else er(r.err);return}return back()}
  const n=all(),i=n.findIndex(y=>y.id==e.id);if(file)try{await photo('put',e.id,await shrink(file));x.ph=1}catch{return er('That photo could not be saved. Try a different one.')}else if(drop)photo('del',e.id).catch(()=>{});else if(e.ph)x.ph=1;
  n[i]={id:e.id,...x};put(n)?back():er('This browser would not save it. Private browsing often blocks saving.')}}
const save=(blob,name)=>{const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),9000)};
async function backup(a){const photos={};for(const e of a)if(e.ph)try{const v=await photo('get',e.id);if(v)photos[e.id]=v}catch{}save(new Blob([JSON.stringify({noonfish:1,catches:a,photos})],{type:'application/json'}),'noonfish-catches.json')}
// a backup is just a file someone picked, so take only what we know and nothing else
async function restore(f){let j;try{j=JSON.parse(await f.text())}catch{}if(!j||j.noonfish!==1||!Array.isArray(j.catches))return'That is not a Noonfish backup. Choose the file called noonfish-catches.json.';
 const a=all(),have=new Set(a.map(e=>e.id)),s=(v,n)=>typeof v=='string'||typeof v=='number'?String(v).slice(0,n):'';let n=0,lost=0;
 for(const e of j.catches.slice(0,5000)){if(!e||!/^[a-z0-9]{6,30}$/.test(e.id)||have.has(e.id)||!/^\d{4}-\d\d-\d\d$/.test(e.d))continue;const x={id:e.id,f:FISH.some(q=>q.id==e.f)?e.f:'',o:s(e.o,60),len:parseFloat(e.len)>0?String(parseFloat(e.len)):'',d:e.d,at:s(e.at,80),kept:e.kept?1:0,note:s(e.note,200)},v=j.photos&&Object.hasOwn(j.photos,e.id)&&j.photos[e.id];
  if(typeof v=='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v))try{await photo('put',e.id,v);x.ph=1}catch{lost++}have.add(e.id);a.push(x);n++}
 if(n&&!put(a))return'This browser would not save it. Private browsing often blocks saving.';return n?`Restored ${n} catch${n==1?'':'es'}.${lost?' '+lost+' of the photos did not fit.':''}`:'Everything in that backup is already here.'}
function csv(a){const c=v=>{v=String(v??'');if(/^[=+@-]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'},t='\ufeff'+[['Date','Fish','Length (in)','Kept','Where','Notes'],...a.map(e=>[e.d,nameOf(e),e.len,e.kept?'Yes':'No',e.at,e.note])].map(r=>r.map(c).join(',')).join('\r\n'),z=0;save(new Blob([t],{type:'text/csv'}),'my-catches.csv')}
return{page,add,nth,picker,reset:()=>{view='list'}}})();
