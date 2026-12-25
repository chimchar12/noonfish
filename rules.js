// Size, bag and season rules for salt water, by state. Loaded after socal.js, which holds Southern California.
// Every number was read from the page named in RULESRC. A fish with no entry has no rule loaded, and the site says so.
// To update: read the source page, change the numbers, then change CHECKED (and "till" if the state sets rules by the year).
const CHECKED='December 24, 2026';
const REG='https://www.eregulations.com/',FWC='https://myfwc.com/fishing/saltwater/recreational/';
const RULESRC={CA:['California ocean fishing map, updated December 18, 2026','https://wildlife.ca.gov/Fishing/Ocean/Regulations/Fishing-Map'],
OR:['Oregon marine zone rules','https://myodfw.com/fishing/marine-zone'],TX:['Texas saltwater limits','https://tpwd.texas.gov/regulations/outdoor-annual/fishing/saltwater-fishing/bag-length-limits'],
FL:['Florida saltwater rules',FWC],GA:['Georgia saltwater limits','https://coastalgadnr.org/limits'],AL:['Alabama saltwater limits','https://www.outdooralabama.com/fishing/saltwater-recreational-size-creel-limits'],
MS:['Mississippi saltwater limits, updated October 5, 2026',REG+'mississippi/fishing/saltwater/recreational-fishing-limits'],NC:['North Carolina coastal limits, effective November 1, 2026','https://www.deq.nc.gov/about/divisions/marine-fisheries/rules-proclamations-and-size-and-bag-limits/recreational-size-and-bag-limits'],
VA:['Virginia saltwater rules','https://webapps.mrc.virginia.gov/public/reports/swrecfishingrules.php'],MD:['Maryland saltwater limits, updated September 16, 2026',REG+'maryland/fishing/atlantic-seasons-sizes-limits'],
NJ:['New Jersey saltwater limits, updated October 5, 2026',REG+'newjersey/fishing/saltwater/state-size-possession-limits'],NY:['New York saltwater rules, changed May 12, 2026','https://dec.ny.gov/things-to-do/saltwater-fishing/recreational-fishing-regulations']};
// Last day these numbers can be trusted. These states set limits by the calendar year; Texas says August 31, 2027.
const TILL={NJ:'2026-12-31',NY:'2026-12-31',MD:'2026-12-31',VA:'2026-12-31',NC:'2026-12-31',OR:'2026-12-31',TX:'2027-08-31'},LATER='2027-06-30';

// min and max are inches, bag is fish a day, open is [first day, last day] pairs, over is what happens above max.
// see: rules too local to judge here. shut: may not be kept at all.
const one=n=>({n:1,at:n}),june=(d,a,b)=>d<'06-01'?a:b,irl=p=>p.lat>26.97&&p.lat<29.06,east=p=>p.coast=='atl'||p.lat>29&&p.lon>-82.2;
const RULES={
CA:{surfperch:p=>sfBay(p)?{bag:5,all:'surfperch together',open:[['08-01','03-31']]}:{bag:10,extra:'At most 20 surfperch in total.'},
 redtail:p=>sfBay(p)?{min:10.5,bag:5,all:'surfperch together',open:[['08-01','03-31']]}:{min:10.5,bag:10,extra:'At most 20 surfperch in total.'},
 halibut:p=>({min:22,bag:p.lat<36.3?5:2}),jacksmelt:()=>({}),mackerel:()=>({}),starry:()=>({})},
OR:{redtail:()=>({bag:15,all:'surfperch together'}),starry:()=>({bag:25,all:'flatfish together'})},
TX:{reddrum:()=>({min:20,max:28,bag:3,over:{at:28,t:'You may keep one only with a completed Red Drum Tag from your license.'}}),seatrout:()=>({min:15,max:20,bag:3,over:{at:28,t:'You may keep one over 28 inches only with a completed Spotted Seatrout Tag.'}}),sheepshead:()=>({min:15,bag:5})},
FL:{reddrum:p=>east(p)&&irl(p)?{shut:'In the Indian River Lagoon region, every red drum must be released.'}:{min:18,max:27,bag:1},
 seatrout:p=>east(p)?irl(p)?{min:15,max:19,bag:2,open:[['01-01','10-31']]}:p.lat>=29.06?{min:15,max:19,bag:3}:{min:15,max:19,bag:3,over:one(19)}:p.lat>28.2&&p.lon>-84.3?{min:15,max:19,bag:5,over:one(19)}:{min:15,max:19,bag:3,over:one(19),...p.lon<=-84.3?{open:[['03-01','01-31']]}:{}},
 sheepshead:()=>({min:12,bag:8}),pompano:()=>({min:11,fork:1,bag:6}),bluefish:p=>({min:12,fork:1,bag:east(p)&&p.lat>25.25?3:10}),croaker:p=>east(p)&&p.lat>25.25?{bag:50}:{t:'No minimum size. Up to 100 pounds a day.'}},
GA:{reddrum:(p,d,y)=>y>='2027-01-01'?{min:15,max:24,bag:3,extra:'This rule is new on January 1, 2027.'}:{min:14,max:23,bag:5},seatrout:()=>({min:14,bag:15}),sheepshead:()=>({min:10,fork:1,bag:15}),croaker:()=>({bag:25}),bluefish:()=>({min:12,fork:1,bag:15,open:[['05-01','02-28']]})},
AL:{reddrum:()=>({min:16,max:26,bag:3}),seatrout:()=>({min:15,max:22,bag:6,over:one(22)}),sheepshead:()=>({min:12,fork:1,bag:8}),pompano:()=>({min:12,bag:3})},
MS:{reddrum:()=>({min:18,max:30,bag:3,over:one(30)}),seatrout:()=>({min:15,bag:15}),sheepshead:()=>({min:14,bag:15}),pompano:()=>({}),whiting:()=>({})},
NC:{reddrum:()=>({min:18,max:27,bag:1}),seatrout:()=>({min:14,max:20,bag:3,over:one(26)}),sheepshead:()=>({min:14,bag:5}),croaker:()=>({bag:50}),bluefish:()=>({bag:5}),fluke:()=>({shut:'North Carolina lists flounder as unlawful to keep right now.'}),
 striper:p=>p.kind=='surf'?{min:28,max:31,bag:1}:{see:'On the ocean side you may keep one a day from 28 to 31 inches. Inside the sounds and rivers, keeping one is closed or banned.'}},
VA:{fluke:(p,d)=>({min:june(d,16,17.5),bag:4,extra:'Potomac River creeks have their own rules.'}),bluefish:()=>({bag:5}),croaker:()=>({bag:50}),sheepshead:()=>({bag:4}),reddrum:()=>({min:18,max:26,bag:3}),seatrout:()=>({min:14,bag:5,extra:'Only one of them may be over 24 inches.',open:[['07-01','03-31']]}),
 striper:()=>({see:'Ocean side: one a day from 28 to 31 inches, January 1 to March 31 and May 16 to December 31. Chesapeake Bay: one a day from 19 to 24 inches, May 16 to June 15 and October 4 to December 31.'})},
MD:{fluke:(p,d)=>({min:june(d,16,17.5),bag:4}),bluefish:()=>({min:8,bag:5}),croaker:()=>({min:9,bag:25}),scup:p=>p.lon>-75.4?{min:9,bag:30}:null,
 striper:p=>p.lon>-75.4?{min:28,max:31,bag:1}:{see:'Chesapeake Bay striped bass rules change by month and by area, and some months are closed or release only. Read the state page for your date before you keep one.'}},
NJ:{fluke:p=>p.lon<-74.97&&p.lat<39.7?{min:17,bag:3,open:[['05-04','09-25']]}:{min:18,bag:3,open:[['05-04','09-25']],extra:'From shore at Island Beach State Park it is 2 a day, at least 16 inches.'},bluefish:()=>({bag:5}),scup:()=>({min:10,bag:30,open:[['01-01','06-30'],['09-01','12-31']]}),
 striper:p=>p.kind=='surf'?{min:28,max:31,bag:1}:p.lon<-75.3&&p.lat>39.4?{see:'One a day from 28 to 31 inches. Parts of the Delaware River close in January, February, April and May.'}:{min:28,max:31,bag:1,open:[['03-01','12-31']]}},
NY:{fluke:(p,d)=>({min:d<'08-02'?19:19.5,bag:3,open:[['05-04','10-15']]}),bluefish:()=>({bag:5}),scup:()=>({min:9.5,bag:30,open:[['05-01','12-31']],extra:'This is the shore rule. From a boat it is 11 inches.'}),
 striper:p=>p.lat>40.852&&p.lon<-73.84?{min:23,max:28,bag:1,open:[['04-01','11-30']]}:{min:28,max:31,bag:1,open:[['04-15','12-15']]}}};
const sfBay=p=>p.lat>37.4&&p.lat<38.2&&p.lon>(p.lat>37.7?-122.478:-122.4);

const RuleBook=(()=>{
 const MON='January February March April May June July August September October November December'.split(' '),nice=x=>MON[x.slice(0,2)-1]+' '+ +x.slice(3);
 const iso=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
 const within=(o,d)=>!o||o.some(([a,b])=>{if(b=='02-28')b='02-29';return a<=b?d>=a&&d<=b:d>=a||d<=b});
 const words=r=>r.shut||r.see||r.t||[r.max?`From ${r.min} to ${r.max} inches${r.fork?' to the fork of the tail':''}.`:r.min?`At least ${r.min} inches${r.fork?' to the fork of the tail':''}.`:'No minimum size listed.',
  r.bag?`Up to ${r.bag} a day${r.all?', counting all '+r.all:''}.`:'No daily limit listed.',r.over&&(r.over.t||`One of them may be over ${r.over.at} inches.`),r.extra].filter(Boolean).join(' ');
 // The rule for this fish, at this water, on this day. Null when none is loaded.
 function find(p,f,when){if(KINDS[p.kind].w!='s')return null;const y=iso(when),d=y.slice(5);
  if(p.coast=='pac'&&p.lat<34.45){const L=LAW[f.id];return L?{...L,cal:1,src:LAWSRC,season:'Open all year.'}:null}
  if(p.st=='CA'&&p.lon>-122.24&&p.lat>38)return null;
  const g=RULES[p.st]?.[f.id],r=g&&g(p,d,y);if(!r)return null;
  const shut=!!r.shut||!within(r.open,d),season=r.shut||r.see?'':r.open?'Open '+r.open.map(([a,b])=>nice(a)+' to '+nice(b)).join(', and ')+'.':'No closed season listed.';
  return{...r,t:words(r),season,closed:shut,old:y>(TILL[p.st]||LATER),cal:p.st=='CA',src:[RULESRC[p.st]]}}
 // [yes | no | ask, what to say] for a fish of this length.
 function judge(L,len){const has=len>0;
  if(L.shut)return['no','Let it go. '+L.shut];if(L.closed)return['no','Let it go. The season is closed on this date. '+L.season];if(L.see)return['ask',L.see];
  const old=v=>L.old?['ask','We read these numbers in 2026 and they may have changed. Check the state page first. '+L.t]:v;
  if(!L.min)return old(['yes',L.t]);if(!has)return['ask','Measure it. '+L.t];
  if(len<L.min)return L.soft?['ask','Under 24 inches. You may keep up to 5 this size a day.']:['no',`Let it go. It is ${+(L.min-len).toFixed(1)} in too short. The legal minimum is ${L.min} in.`];
  if(L.max&&len>L.max)return L.over&&len>L.over.at?['ask',L.over.t?L.over.t:`Over ${L.over.at} inches. You may keep only one this big a day.`]:['no',`Let it go. It is ${+(len-L.max).toFixed(1)} in too long. The largest you may keep is ${L.max} in.`];
  return old(['yes','Legal size. '+L.t])}
 return{find,judge}})();
