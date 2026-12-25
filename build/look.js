// node look.js <out> <chrome> [prefix] : pictures of every main screen, light and dark, desktop and phone
const pp=require('puppeteer-core'),[,,out,exe,pre='look']=process.argv,W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const br=await pp.launch({executablePath:exe,headless:'shell',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const run=async(nm,w,h,dark)=>{const cx=await br.createBrowserContext(),p=await cx.newPage();await p.setViewport({width:w,height:h});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);p.on('pageerror',e=>console.log(nm,'ERR',e.message));
const shot=async(s,f)=>{await p.screenshot({path:`${out}/${pre}-${nm}-${s}.png`,fullPage:!!f});const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log(nm,s,'overflow',o)};
try{await p.goto('http://localhost:4199/#map');await p.waitForFunction(()=>document.querySelector('#load').hidden,{timeout:25000});await W(5000);await shot('map');await p.evaluate(()=>location.hash='plan');await W(1800);await shot('when',1);for(const t of['gear','rig','where','rules']){await p.click(`.tabs [data-tab=${t}]`);await W(500);await shot(t,1)}
await p.evaluate(()=>location.hash='water');await W(400);await shot('water',1);await p.click('[data-step="5"]');await p.click('.bite');await W(300);await shot('bite',1)}catch(e){console.log(nm,'FAIL',e.message.slice(0,200))}await cx.close()};
await Promise.all([run('desk',1280,860,0),run('phone',390,800,0),run('dark',390,800,1)]);await br.close()})()
