// The bite, taught before the cast: what to ignore, when to wait, when to act. Nothing here needs a tap while a fish is on.
// id: [how it moves, wait cue (0 = do not wait), go cue, short wait, short go]
const TAPS=['raps','One tap, or two with a gap. It is only tasting.','Quick taps in a row, with a steady pull behind them.','One tap: wait','Quick taps and a pull'];
const LOADS=['load','The rod tip knocks. Leave the rod alone.','The rod bends over and stays bent.','Knocks: wait','Rod stays bent'];
const BITES={
bluegill:['under','Little jitters. It is nibbling.','The bobber slides under and stays under.','Jitters: wait','Bobber stays under'],
crappie:['lay',0,'The bobber tilts, rises, lies flat or suddenly stops. Do not wait for it to go under.','','Bobber tilts or rises'],
trout:['under','A quick dip that pops back up.','The bobber goes under, or slides off sideways.','Quick dip: wait','Bobber goes under'],
perch:['under','Fast little pecks.','The bobber goes under, or moves off.','Pecks: wait','Bobber goes under'],
walleyeperch:['under','Fast little pecks.','The float is pulled under and stays there.','Pecks: wait','Float stays under'],
jacksmelt:['dart','Quick dips that pop back up.','The float darts sideways, or stays under.','Quick dips: wait','Float darts away'],
mackerel:['under',0,'The float shoots under. It happens fast.','','Float shoots under'],
largemouth:['thump','One light tap. Stop moving the worm and reel in the slack.','A second tap, a heavy feeling, your line swimming sideways, or your line going slack.','One tap: hold still','Weight, or line moving'],
smallmouth:['thump',0,'A sharp thump, or your line moving off.','','A sharp thump'],
walleye:['tick',0,'A soft tick, or the jig suddenly feels heavy.','','A tick, or it feels heavy'],
pike:['slam',0,'A hard slam that nearly stops the reel.','','A hard slam'],
fluke:['thump','The first tap. Hold still for a second or two.','Weight that pulls back when you raise the rod a little.','First tap: hold still','Weight that pulls back'],
halibut:['thump','A first bump. Keep reeling at the same speed.','It turns heavy, like wet seaweed, and then it shakes.','A bump: keep reeling','Heavy, and it shakes'],
seatrout:['thump',0,'A solid thump, often while the lure is sinking.','','A solid thump'],
calico:['thump',0,'A thump, then it dives for the rocks.','','A thump'],
sandbass:['thump',0,'A sharp thump as the lure hops.','','A sharp thump'],
bonito:['slam',0,'A sudden smash while you are reeling fast.','','A sudden smash'],
starry:['tug','One slow tug.','A heavy weight that pulls back.','One tug: wait','Weight that pulls back'],
sheepshead:['tick','Tiny taps. It is picking at the bait.','Raise the rod tip slowly. It feels heavy, or the line goes slack.','Tiny taps: wait','It feels heavy'],
corbina:['run','A light tap or two. It is mouthing the bait.','A steady pull, or the line running off down the beach.','Light taps: wait','A steady pull or a run'],
carp:['load','Small taps and twitches.','The line tightens steadily, starts leaving the reel, or suddenly goes slack.','Twitches: wait','Line pulls tight or goes slack'],
pompano:['slam',0,'The rod tip slams down, or springs straight as the line goes slack. That slack is a fish swimming at you, so reel fast.','','Tip slams down, or line goes slack'],
leopard:['load','A few slow nudges.','The rod bends slowly, or line starts to leave the reel.','Nudges: wait','Rod stays bent'],
surfperch:TAPS,redtail:TAPS,yellowfin:TAPS,whiting:TAPS,croaker:TAPS,scup:TAPS,catfish:LOADS,striper:LOADS,bluefish:LOADS,reddrum:LOADS};
// what your hands do: heading, how, one word for the practice button, short form
const STRIKE={
circle:['Do not yank','Start reeling and lift the rod slowly. The circle hook turns and catches the corner of the mouth by itself.','Reel','Reel, no yank'],
lift:['Lift the rod, firmly','A quick lift of about a foot is enough. Then reel until you feel weight.','Lift','Lift the rod'],
sweep:['Reel tight, then sweep','Wind in the slack until you feel the fish. Then sweep the rod up and back in one motion.','Sweep','Reel tight, sweep the rod'],
press:['Keep reeling, then lean back','Reel until the weight is steady, then raise the rod firmly. No hard yank, or the hook can tear out.','Lean back','Keep reeling, lean back']};
const strikeOf=f=>/halibut|seatrout|bonito/.test(f.id)?'press':f.strike=='circle'&&!/circle/i.test(kitOf(f).hook)?'lift':f.strike;
const LURE=/^(texas|jig|jerk|spoon|spoonso)$/;
const calmOf=(f,p)=>{const r=kitOf(f).rig;return r=='bobber'?'Rocking gently with the ripples.':LURE.test(r)?'A steady drag as the lure moves. A rock or weed just stops it, and never shakes.':p.kind=='surf'?'A slow pull and release with every wave.':p.kind=='river'?'A steady bend from the current that never changes.':p.kind=='pond'||p.kind=='lake'?'The tip swaying a little in the wind.':'A slow sway as the swell passes.'};
const holdOf=f=>{const r=kitOf(f).rig;return{bobber:'Hold the rod and watch the bobber.',texas:'Drag it slowly along the bottom, then pause.',jig:'Let it sink, hop it, let it sink again.',jerk:'Reel steadily, with a pause now and then.',spoon:'Reel steadily, just fast enough to make it wobble.',spoonso:'Reel fast.'}[r]||'Hold the rod with the line snug and watch the tip.'};
const LAND={surf:'Wait for a wave. Walk backward as it pushes the fish up the sand, then grab it before the next one.',pier:'Do not lift a heavy fish by the line. Lower a drop net, guide the fish over it, and lift the net.',bay:'Put the net in the water first, then lead the fish in head first.',pond:'Put the net in the water first, then lead the fish in head first. Small ones can be lifted by hand.',lake:'Put the net in the water first, then lead the fish in head first.',river:'Steer it into slow water by the bank. Then lead it over the net head first.'};
const sayIt=f=>{const b=BITES[f.id],s=STRIKE[strikeOf(f)];return`<div class="say">${b[3]?`<p>${b[3]}.</p>`:''}<p><b>${b[4]}:</b> <em>${s[3][0].toLowerCase()+s[3].slice(1)}.</em></p></div>`};
const fightHtml=p=>`<p class="do"><b>Before you cast:</b> pull some line off the reel by hand. It should slip out with a firm tug. If it won't, loosen the drag knob. If it falls out, tighten it.</p>
 <dl class="fight"><div><dt>It pulls away</dt><dd><b>Stop reeling.</b> Keep the rod up and let it run.</dd></div><div><dt>It gets tired</dt><dd><b>Lift, then reel down.</b> Raise the rod slowly, wind as you lower it.</dd></div><div><dt>It swims at you</dt><dd><b>Reel fast.</b> Never let the line go slack.</dd></div><div><dt>It jumps</dt><dd><b>Dip the rod toward it.</b> Tighten up as soon as it lands.</dd></div></dl>
 <h3>Getting it in</h3><p>${LAND[p.kind]}</p><p>Expect one more strong run when it sees you.</p>`;

// ---- The moving picture. pose(phase, seconds) gives the rod or bobber position, so the lesson and the practice match.
const G=(u,c,w=.055)=>Math.exp(-(((u-c)/w)**2)),ez=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
function pose(kind,bob,surf,lure,ph,u,t){
 if(bob){const o={y:2.5*Math.sin(t*1.7),x:3*Math.sin(t*.7),r:4*Math.sin(t*1.3),l:0};
  if(ph=='wait'){const j=[.3,.55,.8,1.5,1.72,1.95].reduce((a,c)=>a+G(u,c,.07),0);o.y+=13*j;o.r+=9*j*Math.sin(u*31)}
  if(ph=='now'||ph=='do'){const k=ph=='do'?1:ez(u/(kind=='lay'?.9:.45));if(kind=='lay'){o.y-=5*k;o.r+=78*k}else if(kind=='dart'){o.x+=88*k;o.y+=26*k;o.r+=30*k}else{o.y+=74*k;o.x+=16*k;o.r+=12*k}}
  if(ph=='do'){o.l=ez(u/.3);o.y-=o.l*(kind=='lay'?0:20);o.x-=22*o.l}return o}
 let b=lure?.16+.02*Math.sin(t*9):surf?.13+.12*Math.sin(t*1.5):.08+.035*Math.sin(t*1.4),l=0,s=0;
 if(ph=='wait')b+=kind=='load'?.2*(G(u,.4)+G(u,.7)+G(u,1.6)):kind=='tick'?.1*(G(u,.3)+G(u,.55)+G(u,.8)+G(u,1.5)+G(u,1.75)):kind=='tug'?.24*G(u,.8,.28):.26*(G(u,.5)+(lure?0:G(u,1.7)));
 if(ph=='now'||ph=='do'){const v=ph=='do'?u+1.5:u,shake=.06*Math.sin(v*11);
  if(kind=='raps')b+=.2*ez(v/.9)+.24*Math.max(0,Math.sin(v*24));if(kind=='load')b+=.68*ez(v/1.3);if(kind=='slam')b+=.8*ez(v/.14)+shake;
  if(kind=='thump')b+=.6*G(v,.12,.07)+.36*ez((v-.15)/.4)+shake*ez(v-.5);if(kind=='tick')b+=.16*G(v,.1)+.24*ez((v-.2)/.5);if(kind=='tug')b+=.45*ez(v/.8)+shake;if(kind=='run')b+=.62*ez(v/.35)+.07*Math.sin(v*17)}
 if(ph=='do'){l=ez(u/.35);b=Math.max(b,.6*l+.06*Math.sin(u*9))}
 return{b:clamp(b,0,1),l}}
function frame(o,bob,w){
 const wave=(y,a,s)=>{let d=`M-100 ${y}`;for(let x=-100;x<=500;x+=20)d+=`L${x} ${(y+a*Math.sin(x/38+w*s)).toFixed(1)}`;return d};
 if(bob){const X=210+o.x,Y=112+o.y,top=wave(114,2.5,1.5)+'V330H-100Z';
  return`<path d="M-5 ${20-o.l*30}Q${X-90} ${(1-o.l)*58+18} ${X} ${Y-22}" fill="none" stroke="var(--ink)" stroke-width="2"/><g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${o.r.toFixed(1)})"><path d="M0-40V34" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle r="23" fill="#fff"/><path d="M-23 0a23 23 0 0 1 46 0Z" fill="#ff4a1c"/><circle r="23" fill="none" stroke="#06232f55" stroke-width="1.5"/></g><path d="${top}" fill="var(--sea)" opacity=".56"/><path d="${wave(114,2.5,1.5)}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8"/>`}
 const tx=262+o.b*26-o.l*52,ty=58+o.b*92-o.l*44,cx=172-o.l*42,cy=88-o.l*26-o.b*16,sag=(1-Math.min(1,o.b*2.2+o.l))*26;
 return`<path d="${wave(188,3,1.4)}V330H-100Z" fill="var(--sea)" opacity=".85"/><path d="M${tx} ${ty}Q${(tx+372)/2} ${(ty+190)/2+sag} 372 190" fill="none" stroke="var(--ink)" stroke-width="1.8"/><ellipse cx="372" cy="190" rx="13" ry="3.5" fill="none" stroke="#fff" stroke-width="2"/><path d="M34 196Q${cx} ${cy} ${tx} ${ty}" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M14 210L62 174" stroke="#a9743f" stroke-width="13" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="6" fill="#ff4a1c"/>`}

function biteLab(el,f,p){
 const B=BITES[f.id],st=strikeOf(f),A=STRIKE[st],rig=kitOf(f).rig,bob=rig=='bobber',lure=LURE.test(rig),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const rows=[['calm','Not a bite',calmOf(f,p)],...(B[1]?[['wait','Wait',B[1]]]:[]),['now','Now',B[2]],['do',A[0],A[1]]],LEN={calm:3.2,wait:2.6,now:2.2,do:2.2};
 el.innerHTML=`<div class="lab"><div class="pic"><svg viewBox="0 0 400 230" role="img" aria-label="${bob?'A bobber':'A rod tip'} showing the difference between water movement and a ${f.n.toLowerCase()} bite"></svg><span class="chip" aria-hidden="true"></span></div><div class="ctl"></div><p class="res" role="status"></p><ol class="cues">${rows.map(r=>`<li data-ph="${r[0]}"><b>${r[1]}</b><span>${r[2]}</span></li>`).join('')}</ol><p class="soft small">Another fish may bite first. If the weight pulls back, it is a fish, so do the same thing.</p></div>`;
 const svg=el.querySelector('svg'),chip=el.querySelector('.chip'),ctl=el.querySelector('.ctl'),res=el.querySelector('.res'),li=[...el.querySelectorAll('li')];
 let plan=[],i=0,at0=0,mode='show',cur='',paused=calm,held=0;const R=(a,b)=>a+Math.random()*(b-a);
 const btns=()=>{ctl.innerHTML=mode=='try'?`<button class="now" data-l="hit">${A[2]}!</button>`:`<button class="now" data-l="try">${mode=='end'?'Try again':'Practice it'}</button><button class="ghost" data-l="${mode=='end'?'show':'pause'}">${mode=='end'?'Watch again':paused?'Play':'Pause'}</button>`};
 const mark=ph=>{if(ph==cur)return;cur=ph;const hide=mode=='try';li.forEach(x=>x.classList.toggle('on',!hide&&x.dataset.ph==ph));chip.textContent=hide?'Wait for it':rows.find(r=>r[0]==ph)[1];chip.className='chip '+(hide?'':ph);
  if(mode=='try'&&navigator.vibrate&&ph!='calm')try{navigator.vibrate(ph=='wait'?[40,250,40]:ph=='now'?[60,60,60,60,60,60,220]:0)}catch{}};
 const run=(m,t)=>{mode=m;i=0;at0=t;cur='';plan=m=='try'?[['calm',R(1.6,3.5)],...(B[1]?[['wait',2.2],['calm',R(.9,2.4)],...(Math.random()<.4?[['wait',2.2],['calm',R(.8,2)]]:[])]:[]),['now',2.4]]:rows.map(r=>[r[0],LEN[r[0]]]);btns()};
 const end=(ok,t)=>{mode='end';res.textContent=t;res.className='res '+(ok?'yes':'no');chip.textContent=ok?'Fish on':'Missed';chip.className='chip '+(ok?'do':'');btns();ctl.querySelector('button').focus({preventScroll:true})};
 const draw=(ph,u,t)=>{svg.innerHTML=frame(pose(B[0],bob,p.kind=='surf',lure,ph,u,t),bob,t)};
 const tick=ms=>{if(!el.isConnected||!el.contains(svg))return;requestAnimationFrame(tick);const t=ms/1000;if(!at0)at0=t;
  if(paused&&mode=='show'){at0+=held?t-held:0;held=t;return}held=0;
  if(mode=='end')return draw(plan.hit?'do':'calm',plan.hit?Math.min(t-at0,9):0,t);
  while(t-at0>plan[i][1]){at0+=plan[i][1];i++;if(i==plan.length){if(mode=='try'){end(0,'It let go. '+(bob?'Watch the bobber':'Watch the rod tip')+' and move as soon as you see it.');return}i=0}}
  const ph=plan[i][0];mark(ph);draw(ph,t-at0,t)};
 ctl.onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=b.dataset.l,t=performance.now()/1000;
  if(l=='hit'){const ph=plan[i][0];if(ph=='now'){plan.hit=1;at0=t;end(1,'Hooked it. That is the moment to look for.')}else end(0,ph=='wait'?'Too soon. '+B[1]:'Too soon. That was only the water. '+calmOf(f,p));return}
  if(l=='pause'){paused=!paused;btns();ctl.querySelector('[data-l=pause]').focus({preventScroll:true});return}
  if(l=='show')paused=false;res.textContent='';res.className='res';run(l,t);ctl.querySelector('button').focus({preventScroll:true})};
 run('show',0);if(paused){mark('now');draw('now',1.5,0)}requestAnimationFrame(tick)}
const kitOf=f=>({...KITS[f.kit],hook:f.hook||KITS[f.kit].hook,bait:f.bait||KITS[f.kit].bait});
