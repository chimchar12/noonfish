const pp=require('puppeteer-core'),[,,out,exe]=process.argv,U='http://localhost:4199/',W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const br=await pp.launch({executablePath:exe,headless:'shell',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const run=async(nm,w,h,dark,fn,block)=>{const cx=await br.createBrowserContext(),p=await cx.newPage();await p.setViewport({width:w,height:h});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);p.on('pageerror',e=>console.log(nm,'ERR',e.message));p.on('console',m=>/error|warn/.test(m.type())&&console.log(nm,m.type(),m.text().slice(0,220)));if(block){await p.setRequestInterception(true);p.on('request',r=>/localhost|google|gstatic/.test(r.url())?r.continue():r.abort())}
const shot=(s,f)=>p.screenshot({path:`${out}/v3-${nm}-${s}.png`,fullPage:!!f}),ov=async s=>{const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log(nm,s,'overflow',o)};
try{await p.goto(U);await p.waitForFunction(()=>document.querySelector('#load').hidden,{timeout:25000});console.log(nm,'detail',await p.evaluate(()=>document.body.classList.contains('detail')));await W(block?500:5000);await fn(p,shot,ov)}catch(e){console.log(nm,'FAIL',e.message.slice(0,300))}await cx.close()};
await Promise.all([
run('desk',1280,820,0,async(p,shot,ov)=>{await shot('map');await p.click('#photo');await W(4000);await shot('photo');await p.click('#photo');await p.click('#zso');await W(5000);await shot('so')}),
run('phone',390,800,0,async(p,shot,ov)=>{await shot('map',1);await ov('map');await p.evaluate(()=>location.hash='plan');await W(1500);await shot('when',1);await ov('plan')}),
run('dark',900,800,1,async(p,shot,ov)=>{await shot('map');await p.click('#zall');await W(5000);await shot('us')}),
run('old',900,800,0,async(p,shot,ov)=>{await shot('map');await p.click('#zso');await W(400);await shot('so')},1)]);await br.close()})();
