// Southern California: species, tackle, rules and local products. Loaded after data.js.
const isSo=p=>p.coast=='pac'&&p.lat<34.6, so=s=>p=>isSo(p)?s:0;
FISH.push(
{id:'corbina',n:'California corbina',aka:'often called corvina',k:['surf'],m:so('111122222111'),kit:'corbina',size:'12 to 22 in',
 look:{d:30,c:['#4c6170','#aebcc4','#f6f7f4'],whisk:3,two:1,tail:'soft'},
 mark:'Long and grey-blue, rounded snout, one short chin whisker',bite:'A light tap or two, then a hard run down the beach.',strike:'lift',care:'Strong but easy to hold. Support the belly and keep it wet.',time:'tide',
 tip:'They feed in water shallow enough to show their backs. Look before you walk in, and cast short.'},
{id:'bonito',n:'Pacific bonito',k:['pier'],m:so('111112222221'),kit:'bonito',size:'14 to 28 in',
 look:{d:32,c:['#204a63','#a9c0ca','#f7f9f8'],slant:'#17384c',two:1,mouth:1,tail:'fork'},
 mark:'Dark slanted stripes on a blue back, hard forked tail',bite:'A sudden smash while you are reeling fast.',strike:'lift',care:'It shakes hard, so watch the hooks. Ice it straight away if you keep it.',time:'low',
 tip:'Watch for diving birds and fish breaking the surface. Cast past them and reel fast.'},
{id:'calico',n:'Calico bass (kelp bass)',k:['pier','surf'],m:p=>isSo(p)&&!(p.kind=='surf'&&p.id!=null&&!p.r)?'111122222211':0,kit:'calico',size:'9 to 16 in',
 look:{d:42,c:['#4c4a28','#94905a','#f0ecd2'],blotch:'#e4dfb4',tail:'soft'},
 mark:'Olive-brown with pale square patches on the back',bite:'A thump, then it dives for the rocks.',strike:'sweep',care:'Watch the back spines. Hold it by the lower lip.',time:'low',
 tip:'Fish beside rocks, kelp or jetties, not open sand. Turn its head before it reaches cover.'},
{id:'yellowfin',n:'Yellowfin croaker',k:['surf','bay','pier'],m:so('111122222211'),easy:1,kit:'corbina',size:'8 to 15 in',
 look:{d:38,c:['#6b7b6c','#c5cbb4','#f7f5e8'],wavy:'#8a7a3e',two:1,whisk:3,fin:'#d3b43c',tail:'soft'},
 mark:'Silver-green with wavy lines, yellow fins, chin whisker',bite:'Hard, quick raps.',strike:'lift',care:'Flatten the spiny back fin before you grip.',time:'tide'},
{id:'leopard',n:'Leopard shark',k:['surf','bay'],m:so('111122222211'),kit:'shark',size:'30 to 50 in',
 look:{d:27,c:['#6f6d66','#b9b5a8','#f3f1ea'],saddle:'#2c2a26',shark:1,tail:'fork'},
 mark:'Grey with bold black saddles and spots',bite:'The rod bends slowly and line starts to leave the reel.',strike:'circle',care:'Hold the tail and behind the head. Keep fingers away from the mouth and keep it in the wash.',time:'night'},
{id:'sandbass',n:'Spotted sand bass (bay bass)',k:['bay'],m:so('112222222111'),easy:1,kit:'inshore',size:'9 to 15 in',
 look:{d:40,c:['#5b5638','#b3ab82','#f4f0dc'],spots:'#3b3520',tail:'soft'},
 mark:'Tan and covered in small dark spots',bite:'A sharp thump as the lure hops.',strike:'sweep',care:'Watch the back spines. Hold it by the lower lip.',time:'tide'},
{id:'walleyeperch',n:'Walleye surfperch',k:['pier','surf'],m:so('222222222222'),easy:1,kit:'float',size:'5 to 9 in',
 look:{d:50,c:['#5e7178','#d4dcdc','#f9faf8'],eye:'#dfe4e4',tail:'fork'},
 mark:'Small, bright silver, very large eye',bite:'Fast pecks near the bottom.',strike:'lift',care:'Easy to hold.',time:'day'});
{const f=FISH.find(f=>f.id=='halibut');f.kit='jerk';f.tip='Cast along the drop-off and reel steadily with pauses. Most bites come on the pause.';f.time='low'}

Object.assign(KITS,{
corbina:{p:1,rod:'7 to 8 ft medium-light spinning rod, 2500 to 3000 reel',line:'8 lb mono',hook:'Size 4 bait hook',wt:'1/2 oz egg sinker',rig:'slip',knot:'clinch',bait:'Live sand crabs, soft-shelled if you can',lead:'2 to 3 ft of 6 lb fluorocarbon',
 buy:[['rod','Rod and reel','7 to 8 ft medium-light spinning combo',60],['line','Main line','8 lb monofilament',7],['lead','Leader line','6 lb fluorocarbon, small spool',10],['hook','Hooks','Size 4 bait hooks, pack of 10',4],['wt','Rig parts','1/2 oz egg sinkers, beads, small swivels',8],['bait','Bait','Catch sand crabs at the beach',0]]},
jerk:{p:2,rod:'8 to 9 ft medium spinning rod, 3000 to 4000 reel',line:'20 lb braid',hook:'On the lure',wt:'Built into the lure',rig:'jerk',knot:'clinch',bait:'4 in minnow jerkbait, or a paddle-tail on a 3/8 oz jig head',lead:'2 to 3 ft of 15 lb fluorocarbon',
 buy:[['rod','Rod and reel','8 to 9 ft medium spinning combo',80],['line','Main line','20 lb braid',16],['lead','Leader line','15 lb fluorocarbon',12],['wt','Swivels and snaps','Small, 30 lb rated',5],['bait','Lure','Lucky Craft FlashMinnow 110 or similar',18]]},
bonito:{p:2,rod:'7 to 8 ft medium spinning rod, 3000 to 4000 reel',line:'12 lb mono',hook:'On the lure',wt:'Built into the lure',rig:'spoonso',knot:'palomar',bait:'3/4 oz silver metal spoon or casting jig',
 buy:[['rod','Rod and reel','7 to 8 ft medium spinning combo',60],['line','Main line','12 lb monofilament',8],['bait','Lure','3/4 oz metal spoon or casting jig, 2',14]]},
calico:{p:2,rod:'7 ft medium spinning rod, 3000 to 4000 reel',line:'15 lb mono',hook:'3/8 oz jig head',wt:'Built into the jig',rig:'jig',knot:'palomar',bait:'4 in paddle-tail, brown or green',
 buy:[['rod','Rod and reel','7 ft medium spinning combo',55],['line','Main line','15 lb monofilament',8],['hook','Jig heads','3/8 oz, pack of 5',6],['bait','Lure','4 in paddle-tails, 1 bag',7]]},
shark:{p:3,rod:'9 to 10 ft medium-heavy surf rod, 5000 to 6000 reel',line:'20 lb mono',hook:'4/0 circle hook',wt:'3 oz pyramid sinker',rig:'slip',knot:'palomar',bait:'Squid or cut mackerel',lead:'2 ft of 40 lb mono. Never wire: it is banned from shore here',
 buy:[['rod','Rod and reel','9 to 10 ft medium-heavy surf combo',90],['line','Main line','20 lb monofilament',10],['lead','Leader line','40 lb monofilament',7],['hook','Hooks','4/0 circle hooks',6],['wt','Rig parts','3 oz pyramids, sinker slides, swivels',12],['bait','Bait','Frozen squid or mackerel',7]]}});
KITS.surfl.buy.splice(2,0,['lead','Leader line','6 to 8 lb fluorocarbon, small spool',10]);KITS.surfl.lead='18 to 24 in of 6 to 8 lb fluorocarbon';

// ---- Teaching the rig. Each step: [drawing, name, what to do]
const PART={
main:['Main line','The line already on your reel. It runs through the rod to everything else.'],
bobber:['Bobber','A float. It holds the bait up and dips when a fish bites.'],
shot:['Split shot','A tiny weight with a slot. It pinches onto the line, so no knot is needed.'],
egg:['Sliding sinker','A weight with a hole through it. Line slides through, so a fish can take the bait without feeling the weight.'],
bead:['Bead','A small plastic ball. It stops the sinker from banging into your knot.'],
swivel:['Swivel','Two metal rings that spin. It joins two pieces of line, stops the sinker sliding down, and prevents twists.'],
leader:['Leader','Just a separate, shorter piece of line between the swivel and the hook. It is usually thinner or harder to see, so fish notice it less. If something snaps, you lose only this piece.'],
wire:['Wire leader','A short piece of wire instead of line. It stops sharp teeth cutting you off.'],
hook:['Hook','The small ring is the eye, where you tie. The sharp end is the point.'],
bait:['Bait','What the fish wants to eat. Keep it small and natural.'],
arm:['Hook on a short arm','A short piece of line that sticks out from the side, holding one hook away from the rig.'],
bank:['Sinker','A weight at the very bottom. It holds the rig in place.'],
bullet:['Bullet weight','A cone-shaped weight with a hole. The point slides through weeds.'],
plastic:['Soft plastic','A rubbery fake worm or fish.'],
jig:['Jig head','A hook with a weight already molded on. You tie straight to it.'],
spoon:['Metal spoon','A curved piece of metal that flashes and wobbles like a small fish. The hook is attached.'],
jerk:['Jerkbait','A hard plastic minnow with hooks attached. It swims when you reel.'],
snap:['Snap','A tiny safety pin. It lets you change lures without tying again.']};
const LEARN={
bobber:[['main','Pull about 5 feet of line off the end of your rod.'],['bobber','Clip it on 2 to 4 feet from the end of the line. Press the button and hook the line under.'],['shot','Pinch one or two on, 6 inches from the end. Squeeze with pliers.'],['hook','Tie it to the end with your knot.'],['bait','Thread it on so it covers most of the hook.']],
slip:[['main','Pull about 4 feet of line off the end of your rod.'],['egg','Push the end of the line through the hole. Let it slide.'],['bead','Thread it on after the sinker.'],['swivel','Tie the main line to one ring with your knot. The sinker and bead now sit above it.'],['leader','Cut a new piece of line. Tie one end to the empty ring of the swivel.'],['hook','Tie it to the free end of the leader.'],['bait','Hook it on so the point can still catch.']],
hilo:[['main','This rig comes ready-made in a packet. Unroll it carefully.'],['swivel','Tie your main line to this top ring.'],['arm','The top hook. Add a small piece of bait.'],['arm','The bottom hook. Try a different bait here.'],['bank','Clip or loop it onto the very bottom.']],
texas:[['main','Pull about 3 feet of line off the end of your rod.'],['bullet','Thread it on with the point facing the rod.'],['hook','Tie it to the end with your knot.'],['plastic','Push the hook into the nose and out, slide it up, turn it, and tuck the point back into the body.']],
jig:[['main','Pull about 3 feet of line off the end of your rod.'],['jig','Tie it to the end with your knot.'],['plastic','Thread it onto the hook until it sits straight against the weight.']],
spoon:[['main','Pull about 3 feet of line off the end of your rod.'],['wire','Tie the main line to its ring. It comes ready-made with a clip at the other end.'],['spoon','Clip it on.']],
spoonso:[['main','Pull about 3 feet of line off the end of your rod.'],['spoon','Tie it straight to the end with your knot.']],
jerk:[['main','Pull about 4 feet of line off the end of your rod.'],['swivel','Tie the main line to one ring.'],['leader','Cut a new piece of line. Tie one end to the empty ring of the swivel.'],['snap','Tie it to the free end of the leader.'],['jerk','Open the snap, hook it through the lure\'s nose ring, and close it.']]};
RIGS.spoonso={n:'Spoon tied direct',why:'One knot, nothing else. Cast far and reel fast.'};
RIGS.jerk={n:'Lure with a leader',why:'The clear leader hides the thicker main line from the fish.'};
RIGS.slip.n='Slip-sinker rig (Carolina rig)';

const WORDS=[
['10 lb line','How much pull it takes to break the line. It is not the size of fish you can catch. Your reel lets line out under pressure, so 10 lb line can land much bigger fish.'],
['Mono, fluoro and braid','Three kinds of line. Mono is cheap, stretchy and easy to tie. Fluoro is nearly invisible, so it is used for leaders. Braid is thin and strong, but easy to see.'],
['Hook sizes','They run backward, then forward. Size 6 is smaller than size 2. After size 1 comes 1/0, then 2/0, and these get bigger.'],
['Ultralight to heavy','How much a rod bends. Ultralight bends easily for small fish. Heavy is stiff for big fish and big weights.'],
['Drag','The knob that sets how hard a fish must pull before the reel lets line out. Set it so you can pull line by hand with a firm tug.'],
['Tag end','The short loose end of line left over when you tie a knot. You trim it off.'],
['Carolina rig','Another name for a slip-sinker rig: sinker, bead, swivel, leader, hook.']];

// ---- Local tackle. Pages checked December 2026; stock and price change.
const GEAR={
sandworm:{n:'Berkley Gulp! Saltwater Sandworm, camo, 6 in',p:'About $10',how:'Cut off 1 to 2 inches and thread it on the hook. It lasts for many casts.',u:[['Berkley','https://www.berkley-fishing.com/products/gulp-saltwater-sandworm'],["Sportsman's",'https://www.sportsmans.com/fishing-gear-supplies/soft-baits/berkley-gulp-saltwater-sandworm-camo-6in-10pk/p/1677379']]},
flip:{n:"FlipFlop N' Socks 2 in paddle-tails",p:'About $6',how:'Thread one on a small jig head or behind a leader. Reel slowly through the trough.',u:[['Hook2Cook','https://www.hook2cook.shop/products/flipflop-n-socks-2-paddle-tail-swim-baits']],s:'Listed as sold out when checked'},
lucky:{n:'Lucky Craft FlashMinnow 110',p:'About $18',how:'Cast it past the first wave. Reel steadily, pause, then reel again.',u:[['Tackle Warehouse','https://www.tacklewarehouse.com/Lucky_Craft_CIF_Flash_Minnow_110_Jerkbaits/descpage-LCSWFM.html']]},
crab:{n:'Live sand crabs',p:'Free',how:'Dig with your hands where waves wash back over wet sand. Look for V shapes in the running water. Soft-shelled ones work best. The state limit is 50 a day.',u:[['State rules','https://wildlife.ca.gov/Regions/Marine/FAQ/select-species-of-interest-invertebrates-other-invertebrates-sand-crab-regulations']]}};
const LOCAL={surfperch:['sandworm','crab','flip'],walleyeperch:['sandworm','flip'],corbina:['crab','sandworm'],yellowfin:['crab','sandworm'],halibut:['lucky','flip'],calico:['lucky'],redtail:['sandworm','flip']};
const shopUrl=t=>'https://www.google.com/search?udm=28&q='+encodeURIComponent('fishing '+t.replace(/,.*(pack|spool|bag).*/,''));

// ---- California rules, Point Conception to the Mexico border.
const LAWSRC=[['Southern region summary, updated November 2, 2026','https://wildlife.ca.gov/Fishing/Ocean/Regulations/Fishing-Map/Southern'],['Full ocean fishing rules, updated July 24, 2026','https://wildlife.ca.gov/Fishing/Ocean/Regulations/Sport-Fishing/General-Ocean-Fishing-Regs']];
const GEN='No minimum size. Up to 10 a day.';
const LAW={halibut:{min:22,t:'At least 22 inches. Up to 5 a day.'},calico:{min:14,t:'At least 14 inches. Up to 5 a day, counting calico and sand bass together.'},sandbass:{min:14,t:'At least 14 inches. Up to 5 a day, counting calico and sand bass together.'},
bonito:{min:24,soft:5,t:'At least 24 inches to the fork of the tail, or 5 pounds. Up to 10 a day, and up to 5 of those may be smaller.'},leopard:{min:36,t:'At least 36 inches. Up to 3 a day.'},
surfperch:{t:'No minimum size. Up to 10 a day of this kind, 20 surfperch in total.'},walleyeperch:{t:'No minimum size. Up to 10 a day of this kind, 20 surfperch in total.'},corbina:{t:GEN},yellowfin:{t:GEN},jacksmelt:{t:'No minimum size and no daily limit.'},mackerel:{t:'No minimum size and no daily limit.'}};
const lawOf=(p,f)=>p.coast=='pac'&&p.lat<34.45&&KINDS[p.kind].w=='s'?LAW[f.id]:null;
