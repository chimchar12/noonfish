// Live data straight from NOAA and the National Weather Service. Works on a normal website.
// Inside a claude.ai artifact the browser blocks these calls, so the page falls back to bundled data.
const LIVE={off:false};
const ago=(u,ms=7000)=>fetch(u,{signal:AbortSignal.timeout(ms)}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
// Wave forecasts only exist over water, so ask for a point about 4 miles offshore.
const sea=p=>{const s=p.lat<34.6&&p.coast=='pac',a=s?-.05:p.coast=='gulf'?-.07:0,b=s?-.05:p.coast=='pac'?-.09:p.coast=='atl'?.08:0;return ago(`https://api.weather.gov/points/${(p.lat+a).toFixed(3)},${(p.lon+b).toFixed(3)}`).then(r=>ago(r.properties.forecastGridData)).catch(()=>null)};
async function liveFor(p,dateStr,from,to){
 if(LIVE.off)return null;const out={};
 try{const pt=await ago(`https://api.weather.gov/points/${p.lat.toFixed(3)},${p.lon.toFixed(3)}`);
  const [h,g]=await Promise.all([ago(pt.properties.forecastHourly),p.sea?sea(p):null]);
  const mid=Math.floor((from+to)/2),q=h.properties.periods.find(x=>x.startTime.slice(0,10)==dateStr&&+x.startTime.slice(11,13)==mid);
  if(q){out.air=q.temperature;out.wind=q.windSpeed;out.dir=q.windDirection;out.sky=q.shortForecast;const t=Date.parse(q.startTime);
   const at=k=>{for(const v of g?.properties?.[k]?.values||[]){const[s,d]=v.validTime.split('/'),m=/P(?:(\d+)D)?(?:T(?:(\d+)H)?)?/.exec(d),a=Date.parse(s);if(t>=a&&t<a+((+m[1]||0)*24+(+m[2]||0))*36e5)return v.value}return null};
   const w=at('waveHeight');if(w){out.wave=Math.round(w*3.281*2)/2;out.per=at('wavePeriod')}}
 }catch(e){if(e instanceof TypeError){LIVE.off=true;return null}}
 return Object.keys(out).length?out:null}
