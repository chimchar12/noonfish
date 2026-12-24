// NOAA high/low predictions, Dec 2026 to Dec 2027, one compact file per station.
const fs=require('fs');const S=JSON.parse(fs.readFileSync('tp.json')).stations.filter(s=>s.lng>-126&&s.lng<-66&&s.lat>24&&s.lat<49.5&&!/Platform/.test(s.name));
const so=s=>s.state=='CA'&&s.lat<34.6;const pick=S.filter(so),far=(a,b)=>Math.hypot(a.lat-b.lat,(a.lng-b.lng)*Math.cos(a.lat/57.3));
for(const s of S.filter(s=>s.type=='R'&&s.state&&!so(s)))if(pick.every(q=>far(s,q)>.42))pick.push(s);
fs.mkdirSync('../tides-by-station',{recursive:true});const out=[],bad=[];
const get=async(s,t=0)=>{try{const r=await fetch(`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&application=trip_planner&begin_date=20261222&end_date=20271231&datum=MLLW&station=${s.id}&time_zone=lst_ldt&units=english&interval=hilo&format=json`,{signal:AbortSignal.timeout(25000)});const j=await r.json();if(!j.predictions)throw Error(JSON.stringify(j).slice(0,90));
 let p=Date.UTC(2026,11,22)/6e4;const a=[];for(const e of j.predictions){const m=Date.parse(e.t.replace(' ','T')+'Z')/6e4;a.push(m-p,Math.round(e.v*10));p=m}
 fs.writeFileSync(`../tides-by-station/${s.id}.json`,JSON.stringify(a));out.push([s.id,s.name.replace(/\s+/g,' '),s.state,+s.lat.toFixed(3),+s.lng.toFixed(3)])}catch(e){if(t<2)return get(s,t+1);bad.push(s.id+' '+e.message)}};
(async()=>{let i=0;await Promise.all([...Array(12)].map(async()=>{while(i<pick.length)await get(pick[i++])}));fs.writeFileSync('tidest.json',JSON.stringify(out));console.log(pick.length,out.length,bad.slice(0,8))})();
