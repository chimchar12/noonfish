// Fishing knowledge. Fresh water seasons come from water temperature; salt water seasons from month tables per coast.
// Month strings: 12 digits, Jan to Dec. 0 = out of season, 1 = slow but possible, 2 = in season.
const KINDS={
 pond:{n:'Pond',w:'f'},lake:{n:'Lake',w:'f'},river:{n:'River',w:'f'},
 surf:{n:'Surf beach',w:'s'},pier:{n:'Pier or jetty',w:'s'},bay:{n:'Bay',w:'s'}};

const FISH=[
{id:'bluegill',n:'Bluegill',k:['pond','lake'],t:[48,65,85,90],easy:1,kit:'pan',size:'5 to 9 in',
 look:{d:58,c:['#3f5a3c','#7d8b4a','#e8a13a'],bars:6,ear:'#16202b',tail:'soft'},
 mark:'Round, hand-sized body with a dark flap behind the gill',bite:'The bobber jitters, then slides under.',strike:'lift',care:'Smooth the back fin down from the front with your palm. Its spines are sharp.',time:'day'},
{id:'largemouth',n:'Largemouth bass',k:['pond','lake'],t:[45,60,82,90],easy:1,kit:'bass',size:'10 to 18 in',
 look:{d:44,c:['#3c5a35','#87a05a','#f1efdc'],stripe:'#23361f',mouth:1,tail:'soft'},
 mark:'Huge mouth reaching past the eye, dark stripe along the side',bite:'A tap-tap, or your line quietly swims sideways.',strike:'sweep',care:'Hold it by the lower lip and support a big one under the belly.',time:'low'},
{id:'smallmouth',n:'Smallmouth bass',k:['lake','river'],t:[42,55,75,82],geo:p=>p.lat>33.5,kit:'bass',size:'9 to 16 in',
 look:{d:42,c:['#5a4a2a','#9c8246','#efe6c8'],bars:8,tail:'soft'},
 mark:'Bronze with up-and-down bars, mouth stops below the eye',bite:'A sharp thump, then it runs or jumps.',strike:'sweep',care:'Hold it by the lower lip. Keep the line tight when it jumps.',time:'low'},
{id:'crappie',n:'Crappie',k:['pond','lake'],t:[40,55,75,85],easy:1,geo:p=>p.lat<47.5,kit:'pan',size:'7 to 12 in',
 look:{d:54,c:['#4b5d58','#b9c4b4','#f4f4ec'],spots:'#26332f',tail:'soft'},
 mark:'Silver and flat-sided with dark speckles',bite:'Very light. The bobber may even rise or lie on its side.',strike:'lift',care:'The mouth is paper-thin, so lift gently and use a net.',time:'low'},
{id:'catfish',n:'Channel catfish',k:['pond','lake','river'],t:[55,70,88,92],easy:1,kit:'cat',size:'12 to 24 in',
 look:{d:36,c:['#4a5560','#8b98a0','#eef0ec'],spots:'#2b343b',few:1,whisk:1,tail:'fork'},
 mark:'Whiskers, smooth skin with no scales, forked tail',bite:'The rod tip knocks, then bends over and stays bent.',strike:'circle',care:'The front edges of the top and side fins are stiff spines. Hold behind them.',time:'night'},
{id:'trout',n:'Rainbow trout',k:['lake','river','pond'],t:[36,45,64,70],easy:1,kit:'trout',size:'8 to 16 in',
 look:{d:36,c:['#4f6a52','#b9bfae','#f5f3ec'],spots:'#1d2622',band:'#d9677a',tail:'soft'},
 mark:'Pink band down the side, small black spots all over',bite:'Quick taps, or a sudden pull while you are reeling.',strike:'lift',care:'Wet your hands first and keep it in the water. Trout are delicate.',time:'low',
 note:'In warm states, trout are often only in waters stocked during the cool months.'},
{id:'walleye',n:'Walleye',k:['lake','river'],t:[34,45,68,76],geo:p=>p.lat>35.5&&(p.lon>-114||p.lat>44),kit:'jig',size:'12 to 22 in',
 look:{d:36,c:['#5b5427','#b59a45','#f3eed6'],spots:'#3a3518',few:1,eye:'#cfd8d2',two:1,tail:'fork'},
 mark:'Glassy eye, gold sides, white tip on the bottom of the tail',bite:'A soft tick, or the jig just feels heavy.',strike:'sweep',care:'It has real teeth and sharp gill plates. Hold it over the back, not by the lip.',time:'low',
 note:'Many northern states close walleye in early spring while they spawn.'},
{id:'pike',n:'Northern pike',k:['lake','river'],t:[33,45,68,75],geo:p=>p.lat>40&&p.lon>-116,kit:'pike',size:'20 to 32 in',
 look:{d:30,c:['#3d5531','#6f8a4a','#f0eed6'],spots:'#d6dc9a',long:1,back:1,tail:'fork'},
 mark:'Long and green with pale spots, a duck-bill snout',bite:'A hard slam. You will know.',strike:'sweep',care:'Very sharp teeth. Use long pliers and keep fingers away from the mouth and gills.',time:'day',
 note:'Often closed in early spring in northern states.'},
{id:'perch',n:'Yellow perch',k:['lake','pond'],t:[33,45,70,78],easy:1,geo:p=>p.lat>38,kit:'pan',size:'6 to 11 in',
 look:{d:40,c:['#5b6426','#d9b43a','#f6efcf'],bars:6,bar:'#38451f',two:1,fin:'#e2752b',tail:'fork'},
 mark:'Yellow with dark bars and orange lower fins',bite:'Fast little pecks.',strike:'lift',care:'Watch the spiny top fin and the sharp gill cover.',time:'day'},
{id:'carp',n:'Common carp',k:['pond','lake','river'],t:[48,62,82,90],kit:'cat',hook:'Size 4 bait hook',bait:'Canned sweet corn',size:'15 to 30 in',
 look:{d:50,c:['#6a5526','#b58b3c','#ead9a3'],scale:1,whisk:2,tail:'fork'},
 mark:'Big gold scales and two short whiskers each side',bite:'The line tightens steadily, then the rod bends hard.',strike:'lift',care:'Heavy and slippery. Use a big net and wet hands.',time:'day'},

{id:'surfperch',n:'Barred surfperch',k:['surf','pier'],m:p=>p.coast=='pac'&&p.lat<38.5?'222222222222':0,easy:1,kit:'surfl',size:'7 to 13 in',
 look:{d:56,c:['#6d6a4a','#c9c2a0','#f6f3ea'],bars:8,bar:'#a5843c',tail:'fork'},
 mark:'Deep oval body, brassy bars with spots between them',bite:'Two or three quick raps on the rod tip.',strike:'lift',care:'Easy to hold. Females carry live young, so consider releasing fat ones.',time:'tide'},
{id:'redtail',n:'Redtail surfperch',k:['surf','pier'],m:p=>p.coast=='pac'&&p.lat>=38.5?'111222221111':0,easy:1,kit:'surfl',size:'8 to 14 in',
 look:{d:56,c:['#7a6a55','#cfc6b4','#f6f3ec'],bars:8,bar:'#a4563c',fin:'#c1452f',tail:'fork'},
 mark:'Silver oval body with a reddish tail',bite:'Sharp raps, often right in the white water.',strike:'lift',care:'Easy to hold. Wet your hands first.',time:'tide'},
{id:'halibut',n:'California halibut',k:['surf','bay'],m:p=>p.coast=='pac'&&p.lat<38.5?'112222222221':0,kit:'inshore',size:'16 to 30 in',
 look:{flat:1,c:['#5d5138','#8a7a52','#6f6243'],spots:'#d8cda5'},
 mark:'Flat, brown on top, both eyes on one side, big toothy mouth',bite:'A thump, then dead weight like a snag that moves.',strike:'sweep',care:'Sharp teeth. Net it and keep it calm.',time:'tide',note:'Has a minimum size that most first catches do not reach.'},
{id:'jacksmelt',n:'Jacksmelt',k:['pier','bay'],m:p=>p.coast=='pac'?'222211112222':0,easy:1,kit:'float',size:'8 to 14 in',
 look:{d:24,c:['#3d6a6d','#b8cfcf','#f7f9f7'],stripe:'#dfeceb',two:1,tail:'fork'},
 mark:'Slim and silver with a bright side stripe',bite:'The float darts sideways or dips again and again.',strike:'lift',care:'Easy to hold. They travel in schools, so cast right back.',time:'day'},
{id:'mackerel',n:'Pacific mackerel',k:['pier'],m:p=>p.coast=='pac'&&p.lat<37.5?'111122222211':0,easy:1,kit:'float',size:'9 to 15 in',
 look:{d:28,c:['#1f5f63','#a8c4c2','#f7f9f7'],wavy:'#12383b',two:1,tail:'fork'},
 mark:'Wavy dark lines on a blue-green back',bite:'Hard and fast, then it runs in circles.',strike:'lift',care:'Quick and slippery. Put it on ice straight away if you keep it.',time:'day'},
{id:'starry',n:'Starry flounder',k:['bay','surf'],m:p=>p.coast=='pac'&&p.lat>=37?'222211111122':0,kit:'bottom',size:'10 to 18 in',
 look:{flat:1,c:['#4b4433','#6d634a','#5b523d'],fringe:'#e08a2e'},
 mark:'Flat, with orange and black bars on the fins',bite:'A slow, heavy tug.',strike:'sweep',care:'The skin is rough. Hold it across the back with a wet cloth.',time:'tide'},
{id:'striper',n:'Striped bass',k:['surf','bay','pier'],m:p=>p.coast=='atl'&&p.lat>35.2?(p.lat>40?'000122112210':'111222111222'):0,kit:'surfh',size:'18 to 34 in',
 look:{d:40,c:['#3a4f55','#b9c4c0','#f7f6ef'],lines:'#24343a',two:1,tail:'fork'},
 mark:'Seven or eight dark stripes from head to tail',bite:'The rod loads up and bends toward the sea.',strike:'circle',care:'Hold the lower lip and support the belly. Release it quickly.',time:'low',note:'Atlantic states have required circle hooks with natural bait, and only allow keeping fish inside a narrow size range.'},
{id:'bluefish',n:'Bluefish',k:['surf','pier','bay'],m:p=>p.coast=='atl'?(p.lat>35.2?'000012222210':'112221111221'):0,kit:'surfh',size:'10 to 28 in',
 look:{d:34,c:['#2d5560','#9db8bb','#f4f7f5'],two:1,mouth:1,tail:'fork'},
 mark:'Blue-green back, jutting jaw, sharp single-row teeth',bite:'Violent hits. It may bite clean through the line.',strike:'circle',care:'It will bite you. Use pliers and never touch the mouth.',time:'low'},
{id:'fluke',n:'Summer flounder',k:['bay','pier','surf'],m:p=>p.coast=='atl'&&p.lat>35.2?'000012222100':0,easy:1,kit:'inshore',size:'12 to 22 in',
 look:{flat:1,c:['#6a5a3c','#94815a','#7d6b48'],spots:'#3a2f1c'},
 mark:'Flat, brown, with eye-like spots and both eyes on the left',bite:'A tap, then weight. Wait a second before lifting.',strike:'sweep',care:'It has teeth. Use a net; many are lost at the surface.',time:'tide'},
{id:'scup',n:'Scup (porgy)',k:['pier','bay'],m:p=>p.coast=='atl'&&p.lat>38.5?'000012222210':0,easy:1,kit:'bottom',size:'7 to 13 in',
 look:{d:56,c:['#7f8d95','#cdd5d6','#f8f8f5'],scale:1,tail:'fork'},
 mark:'Silver, deep-bodied, with a small mouth',bite:'Rapid rattling on the rod tip.',strike:'lift',care:'Flatten the spiny back fin before you grip.',time:'tide'},
{id:'reddrum',n:'Red drum',k:['surf','bay','pier'],m:p=>p.coast=='gulf'||p.coast=='atl'&&p.lat<=36?'111221112221':0,kit:'surfh',size:'16 to 32 in',
 look:{d:38,c:['#8a4b2a','#cf8552','#f5e8da'],dot:1,two:1,tail:'soft'},
 mark:'Copper with a black spot near the tail',bite:'One heavy pull that does not stop.',strike:'circle',care:'Support the belly. Let it recover in the water before release.',time:'tide',note:'Usually has both a minimum and a maximum size.'},
{id:'seatrout',n:'Spotted seatrout',k:['bay','pier'],m:p=>p.coast=='gulf'||p.coast=='atl'&&p.lat<=37?'111222112221':0,easy:1,kit:'inshore',size:'11 to 20 in',
 look:{d:32,c:['#4d6460','#b7c4bf','#f7f7f2'],spots:'#17201e',few:1,two:1,mouth:1,tail:'soft'},
 mark:'Silver with round black spots and two front fangs',bite:'A solid thump while the bait is sinking.',strike:'sweep',care:'Soft mouth, so no hard yanks. Watch the two front teeth.',time:'low'},
{id:'sheepshead',n:'Sheepshead',k:['pier','bay'],m:p=>p.coast=='gulf'||p.coast=='atl'&&p.lat<=37?'222211111112':0,kit:'bottom',hook:'Size 1 strong bait hook',bait:'Fiddler crab or fresh shrimp',size:'10 to 18 in',
 look:{d:58,c:['#5d6263','#c6c9c4','#f2f1ea'],bars:6,bar:'#23282a',tail:'fork'},
 mark:'Bold black and white bars, teeth that look human',bite:'Tiny taps. It steals bait better than any other fish.',strike:'lift',care:'Strong spines on top and crushing teeth. Use pliers.',time:'tide'},
{id:'croaker',n:'Atlantic croaker',k:['pier','bay','surf'],m:p=>p.coast=='gulf'||p.coast=='atl'&&p.lat<39.5?'011122222210':0,easy:1,kit:'bottom',size:'7 to 13 in',
 look:{d:36,c:['#7f7a5e','#c9c3a4','#f7f4ea'],wavy:'#6a5f3d',two:1,tail:'soft'},
 mark:'Silver-tan, tiny chin whiskers, and it really croaks',bite:'Quick hard taps on the bottom.',strike:'lift',care:'Watch the spiny back fin and gill edge.',time:'tide'},
{id:'pompano',n:'Florida pompano',k:['surf','pier'],m:p=>p.coast=='gulf'||p.coast=='atl'&&p.lat<=35.2?'111222111221':0,kit:'surfl',hook:'Size 1 circle hook',bait:'Sand fleas or fresh shrimp',size:'9 to 16 in',
 look:{d:52,c:['#5d7f86','#cfdad6','#f4e08a'],tail:'fork',fin:'#d9b93a'},
 mark:'Silver and flat-sided with a yellow belly',bite:'The rod tip slams down, then the line may go slack.',strike:'circle',care:'Easy to hold. Ice it straight away if you keep it.',time:'tide'},
{id:'whiting',n:'Whiting (kingfish)',k:['surf','pier'],m:p=>p.coast=='gulf'||p.coast=='atl'&&p.lat<=37?'222221111222':0,easy:1,kit:'surfl',bait:'Small pieces of fresh shrimp',size:'8 to 14 in',
 look:{d:30,c:['#77766b','#cbc9bd','#f8f7f1'],two:1,whisk:3,tail:'soft'},
 mark:'Long, silver-grey, one small whisker on the chin',bite:'Tap-tap-tap, close to shore.',strike:'lift',care:'Easy to hold.',time:'tide'}
];

// Rod power runs ultralight (0) to heavy (4). Prices are rough US store estimates.
const POWER=['Ultralight','Medium-light','Medium','Medium-heavy','Heavy'];
const KITS={
pan:{p:0,rod:'5½ to 6 ft ultralight spinning combo',line:'4 lb mono',hook:'Size 8 long-shank hook',wt:'BB split shot',rig:'bobber',knot:'clinch',bait:'Piece of nightcrawler',
 buy:[['rod','Rod and reel','5½ to 6 ft ultralight spinning combo',30],['line','Line','4 lb monofilament',5],['hook','Hooks','Size 8 long-shank, pack of 10',3],['float','Bobbers','1 in clip-on, pack of 3',3],['wt','Weights','Split shot assortment',4],['bait','Bait','Nightcrawlers, 1 tub',5]]},
trout:{p:0,rod:'6 to 6½ ft ultralight or light spinning combo',line:'4 lb mono',hook:'Size 10 bait hook',wt:'BB split shot',rig:'bobber',knot:'clinch',bait:'Small worm or trout dough bait',
 buy:[['rod','Rod and reel','6 to 6½ ft ultralight spinning combo',32],['line','Line','4 lb monofilament',5],['hook','Hooks','Size 10 bait hooks, pack of 10',3],['float','Bobbers','1 in clip-on, pack of 3',3],['wt','Weights','Split shot assortment',4],['bait','Bait','Trout dough bait or worms',6]]},
bass:{p:2,rod:'6½ ft medium spinning combo',line:'10 lb mono',hook:'3/0 wide-gap worm hook',wt:'1/8 oz bullet weight',rig:'texas',knot:'palomar',bait:'5 in soft plastic worm, green or brown',
 buy:[['rod','Rod and reel','6½ ft medium spinning combo',40],['line','Line','10 lb monofilament',7],['hook','Hooks','3/0 wide-gap worm hooks, pack of 5',5],['wt','Weights','1/8 oz bullet weights',4],['bait','Lure','5 in soft plastic worms, 1 bag',6]]},
cat:{p:3,rod:'7 ft medium-heavy spinning combo',line:'15 lb mono',hook:'2/0 circle hook',wt:'1 oz egg sinker',rig:'slip',knot:'clinch',bait:'Cut bait or chicken liver',
 buy:[['rod','Rod and reel','7 ft medium-heavy spinning combo',45],['line','Line','15 lb monofilament',8],['hook','Hooks','2/0 circle hooks, pack of 8',5],['wt','Weights','1 oz egg sinkers and barrel swivels',6],['bait','Bait','Cut bait, chicken liver or corn',5]]},
jig:{p:1,rod:'6½ ft medium-light spinning combo',line:'8 lb mono',hook:'1/4 oz jig head',wt:'Built into the jig',rig:'jig',knot:'clinch',bait:'Minnow or 3 in paddle-tail',
 buy:[['rod','Rod and reel','6½ ft medium-light spinning combo',40],['line','Line','8 lb monofilament',6],['hook','Jig heads','1/4 oz, pack of 5',5],['bait','Bait','Minnows or 3 in paddle-tails',6]]},
pike:{p:3,rod:'7 ft medium-heavy spinning combo',line:'15 lb mono plus a wire leader',hook:'Large spoon with single hook',wt:'Built into the spoon',rig:'spoon',knot:'palomar',bait:'3/4 oz red and white spoon',
 buy:[['rod','Rod and reel','7 ft medium-heavy spinning combo',50],['line','Line','15 lb monofilament',8],['lead','Leader','12 in wire leaders, pack of 3',5],['bait','Lure','3/4 oz spoon',7]]},
surfl:{p:1,rod:'8 to 9 ft medium-light surf spinning combo',line:'10 lb mono',hook:'Size 6 bait hook',wt:'3/4 oz egg sinker (more in big surf)',rig:'slip',knot:'clinch',bait:'Sand crabs or imitation sandworm',
 buy:[['rod','Rod and reel','8 to 9 ft medium-light surf spinning combo',60],['line','Line','10 lb monofilament',7],['hook','Hooks','Size 6 bait hooks, pack of 10',4],['wt','Weights','3/4 to 1 oz egg sinkers, beads, swivels',8],['bait','Bait','Imitation sandworm or fresh shrimp',9]]},
surfh:{p:3,rod:'9 to 10 ft medium-heavy surf spinning combo',line:'20 lb mono',hook:'5/0 non-offset circle hook',wt:'3 oz pyramid sinker',rig:'slip',knot:'palomar',bait:'Fresh cut mullet or menhaden',
 buy:[['rod','Rod and reel','9 to 10 ft medium-heavy surf combo',80],['line','Line','20 lb monofilament',10],['hook','Hooks','5/0 non-offset circle hooks',6],['wt','Weights','3 oz pyramids, sinker slides, swivels',12],['bait','Bait','Fresh cut mullet or menhaden',8]]},
inshore:{p:2,rod:'7 ft medium spinning combo',line:'12 lb mono',hook:'1/4 oz jig head',wt:'Built into the jig',rig:'jig',knot:'clinch',bait:'Live shrimp or 4 in paddle-tail',
 buy:[['rod','Rod and reel','7 ft medium spinning combo, saltwater safe',50],['line','Line','12 lb monofilament',7],['hook','Jig heads','1/4 oz, pack of 5',5],['bait','Bait','Live shrimp or 4 in paddle-tails',7]]},
bottom:{p:2,rod:'7 ft medium spinning combo',line:'12 lb mono',hook:'Size 4 bait hooks (two)',wt:'2 oz bank sinker',rig:'hilo',knot:'clinch',bait:'Small pieces of shrimp or squid',
 buy:[['rod','Rod and reel','7 ft medium spinning combo, saltwater safe',50],['line','Line','12 lb monofilament',7],['hook','Ready-made rigs','Hi-lo bottom rig, size 4 hooks, 2 packs',7],['wt','Weights','2 oz bank sinkers',5],['bait','Bait','Frozen shrimp or squid',6]]},
float:{p:1,rod:'7 ft medium-light spinning combo',line:'8 lb mono',hook:'Size 8 bait hook',wt:'Two split shot',rig:'bobber',knot:'clinch',bait:'Tiny strips of squid or shrimp',
 buy:[['rod','Rod and reel','7 ft medium-light spinning combo',45],['line','Line','8 lb monofilament',6],['hook','Hooks','Size 8 bait hooks, pack of 10',3],['float','Floats','Clip-on floats, pack of 3',4],['wt','Weights','Split shot assortment',4],['bait','Bait','Frozen squid or shrimp',6]]}
};
const TOOLS=[['pliers','Pliers','Long-nose, for removing hooks',9],['net','Landing net','Or a drop net on a high pier',18],['tape','Tape measure','To check legal size',3],['clip','Line clippers','Nail clippers work',2]];

const RIGS={
bobber:{n:'Bobber rig',why:'Holds the bait off the bottom and shows you every bite.',parts:[['line','Main line'],['bobber','Bobber','Clip it 2 to 4 ft above the hook'],['shot','Split shot','Pinch it on 6 in above the hook'],['hook','Hook','Tie it on with your knot'],['worm','Bait','Cover the hook point']]},
slip:{n:'Slip-sinker rig',why:'The fish can pull line through the weight without feeling it.',parts:[['line','Main line'],['egg','Sliding sinker','Thread it onto the main line first'],['bead','Bead','Protects the knot'],['swivel','Swivel','Tie the main line here'],['line','18 to 24 in of leader','Tie it to the other end of the swivel'],['hook','Hook','Tie it to the end of the leader']]},
hilo:{n:'Hi-lo rig',why:'Two baits at two depths, held on the bottom. Buy it ready-made.',parts:[['swivel','Swivel','Tie your main line here'],['arm','Top hook','Bait it lightly'],['arm','Bottom hook','Use a different bait to test'],['bank','Sinker','Clips onto the bottom loop']]},
texas:{n:'Texas rig',why:'The hook point hides in the plastic, so it slides through weeds.',parts:[['line','Main line'],['bullet','Bullet weight','Point goes toward the rod'],['hook','Wide-gap hook','Tie it on with your knot'],['plastic','Soft plastic worm','Pierce the nose, slide up, bury the point in the body']]},
jig:{n:'Jig head',why:'Weight and hook in one piece. The simplest rig there is.',parts:[['line','Main line'],['jig','Jig head','Tie straight to the eye'],['plastic','Paddle-tail or live bait','Thread it on straight, or hook bait through the lips']]},
spoon:{n:'Spoon and wire leader',why:'The wire stops teeth from cutting your line.',parts:[['line','Main line'],['swivel','Swivel','Tie the main line here'],['line','Wire leader','Comes ready-made with a clip'],['spoon','Spoon','Clip it on, cast, and reel steadily']]}
};

const PLACES={
pond:{tip:'Fish hold close to the bank, near anything that gives cover.',spots:['Edge of weeds or lily pads','Shade under trees or docks','Corners where wind pushes the water'],cast:'Cast past the weeds and let it drift back to the edge. Ten to twenty feet is often plenty.'},
lake:{tip:'Look for change: where shallow turns deep, or weeds turn to open water.',spots:['Fishing docks and piers','Points of land that stick out','Where a creek runs in'],cast:'Fan your casts: left, middle, right. Then change depth before you change place.'},
river:{tip:'Fish rest in slow water and watch the fast water for food.',spots:['The seam between fast and slow water','Behind big rocks and fallen trees','Deep outside bends'],cast:'Cast upstream and let the bait drift down naturally along the seam.'},
surf:{tip:'Look before you cast. Waves break on sandbars. Darker, calmer water between them is deeper, and that is where fish feed.',spots:['The trough between sand and first bar','Edges of cuts in the sandbar','White water just after a wave breaks'],cast:'You may only need 20 to 40 yards. Many surf fish feed right behind the first wave.'},
pier:{tip:'You are already over fish. Dropping straight down often beats a long cast.',spots:['Beside the pilings','The shadow line at dawn and dusk','Where waves start to break'],cast:'Lower the rig beside the pilings until it touches bottom, then reel up one turn.'},
bay:{tip:'Moving water brings food. Fish wait where it is squeezed or dropped.',spots:['Channel edges and drop-offs','Grass beds beside sand','Mouths of creeks and drains'],cast:'Cast up-current, let it sink, and hop it back slowly along the drop-off.'}};

const SAFETY={
surf:'Never turn your back on the waves. Stay out of rip currents, which look like a calm, dark gap in the breakers. Do not wade past your knees alone.',
pier:'Look behind you before every cast. Stay off wet jetty rocks when waves reach them.',
bay:'Check the tide so you are not cut off. Shuffle your feet when wading to move stingrays.',
river:'Do not wade in water above your knees or faster than a walk. Dams can raise the level without warning.',
lake:'Wear a life jacket on docks with children and on any boat. Leave at the first thunder.',
pond:'Ask before fishing private ponds. Watch for snakes, and for alligators in the Southeast.'};

const AG={AL:'outdooralabama.com',AZ:'azgfd.com',AR:'agfc.com',CA:'wildlife.ca.gov/Fishing',CO:'cpw.state.co.us',CT:'portal.ct.gov/deep',DE:'dnrec.delaware.gov',DC:'doee.dc.gov',FL:'myfwc.com/fishing',GA:'georgiawildlife.com',ID:'idfg.idaho.gov',IL:'dnr.illinois.gov',IN:'www.in.gov/dnr',IA:'www.iowadnr.gov',KS:'www.ksoutdoors.gov',KY:'fw.ky.gov',LA:'wlf.louisiana.gov',ME:'www.maine.gov/ifw',MD:'dnr.maryland.gov/fisheries',MA:'www.mass.gov/orgs/division-of-fisheries-and-wildlife',MI:'www.michigan.gov/dnr',MN:'www.dnr.state.mn.us/fishing',MS:'www.mdwfp.com',MO:'mdc.mo.gov',MT:'fwp.mt.gov',NE:'outdoornebraska.gov',NV:'www.ndow.org',NH:'www.wildlife.nh.gov',NJ:'dep.nj.gov/njfw',NM:'wildlife.dgf.nm.gov',NY:'dec.ny.gov',NC:'www.ncwildlife.gov',ND:'gf.nd.gov',OH:'ohiodnr.gov',OK:'wildlifedepartment.com',OR:'myodfw.com',PA:'www.pa.gov/agencies/fishandboat',RI:'dem.ri.gov',SC:'dnr.sc.gov',SD:'gfp.sd.gov',TN:'www.tn.gov/twra',TX:'tpwd.texas.gov',UT:'wildlife.utah.gov',VT:'vtfishandwildlife.com',VA:'dwr.virginia.gov',WA:'wdfw.wa.gov/fishing',WV:'wvdnr.gov',WI:'dnr.wisconsin.gov',WY:'wgfd.wyo.gov'};
const AGSALT={ME:'www.maine.gov/dmr',MA:'www.mass.gov/orgs/division-of-marine-fisheries',NC:'www.deq.nc.gov/marine-fisheries',MS:'dmr.ms.gov',VA:'mrc.virginia.gov',GA:'coastalgadnr.org'};
const ABBR={Alabama:'AL',Arizona:'AZ',Arkansas:'AR',California:'CA',Colorado:'CO',Connecticut:'CT',Delaware:'DE','District of Columbia':'DC',Florida:'FL',Georgia:'GA',Idaho:'ID',Illinois:'IL',Indiana:'IN',Iowa:'IA',Kansas:'KS',Kentucky:'KY',Louisiana:'LA',Maine:'ME',Maryland:'MD',Massachusetts:'MA',Michigan:'MI',Minnesota:'MN',Mississippi:'MS',Missouri:'MO',Montana:'MT',Nebraska:'NE',Nevada:'NV','New Hampshire':'NH','New Jersey':'NJ','New Mexico':'NM','New York':'NY','North Carolina':'NC','North Dakota':'ND',Ohio:'OH',Oklahoma:'OK',Oregon:'OR',Pennsylvania:'PA','Rhode Island':'RI','South Carolina':'SC','South Dakota':'SD',Tennessee:'TN',Texas:'TX',Utah:'UT',Vermont:'VT',Virginia:'VA',Washington:'WA','West Virginia':'WV',Wisconsin:'WI',Wyoming:'WY'};
const tzOf=s=>{const z={'America/Los_Angeles':'CA OR WA NV','America/Phoenix':'AZ','America/Denver':'CO ID MT NM UT WY','America/Chicago':'AL AR IL IA KS LA MN MS MO NE ND OK SD TN TX WI'};for(const k in z)if(z[k].split(' ').includes(s))return k;return'America/New_York'};

// ---- Season model -------------------------------------------------------
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const doy=d=>Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5);
const coastOf=(lat,lon)=>lon<-114?'pac':lat<31&&lon<-81.6?'gulf':'atl';
const swing=(d,peak)=>Math.cos((doy(d)-peak)/365.25*2*Math.PI);
// Rough cooling from elevation: [lat, lon, radius in degrees, °F]
const HIGH=[[38.7,-120,1.1,14],[37,-118.8,1,14],[39,-106.3,1.8,16],[44.5,-110.5,1.9,16],[46.3,-114,2.5,8],[40.3,-111,1.7,10],[36.2,-106,1.3,12],[44,-121.8,.9,10],[34.6,-110.8,1.3,12],[35.7,-82.6,1,6]];
const cool=p=>Math.max(p.lon<-104&&p.lon>-117?5:0,...HIGH.map(h=>h[3]*Math.exp(-((p.lat-h[0])**2+((p.lon-h[1])*.8)**2)/h[2]**2)));
// Typical surface water temperature in °F. A rough estimate from latitude and date, not a reading.
let TEMPS=[];
const seaTemp=p=>{if(!KINDS[p.kind]||KINDS[p.kind].w!='s')return null;let m=.9,b=null;for(const t of TEMPS){const q=Math.hypot(t[1]-p.lat,(t[2]-p.lon)*Math.cos(p.lat/57.3));if(q<m){m=q;b=t}}return b};
// Deep lakes that stay open all winter
const OPEN=/tahoe|crater lake|lake chelan|pyramid lake|pend oreille|lake (michigan|ontario|superior|huron|mead|powell|mohave|havasu)|flathead lake/i;
function waterTemp(p,d){const st=p.id!=null||p.sea?seaTemp(p):null;if(st)return st[3][d.getMonth()];
 if(KINDS[p.kind].w=='f'){return clamp(77-1.25*(p.lat-25)-cool(p)+(8+(p.lat-25)*.8)*swing(d,208),OPEN.test(p.name||'')?41:33,90)}
 if(p.coast=='pac')return 62-(p.lat-33)*.85+4*swing(d,230);
 if(p.coast=='gulf')return 75+10*swing(d,222);
 return clamp(79-(p.lat-26)*1.6+Math.min(16,4+(p.lat-26)*.75)*swing(d,226),34,88)}
const airTemp=(p,d)=>p.coast=='pac'&&KINDS[p.kind].w=='s'?waterTemp(p,d)+6+3*swing(d,225):84-1.2*(p.lat-25)-(KINDS[p.kind].w=='f'?cool(p):0)+(8+(p.lat-25))*swing(d,204);
// 2 in season, 1 slow, 0 out of season, -1 not found here
function level(f,p,d){
 if(!f.k.includes(p.kind))return -1;
 if(f.m){const m=f.m(p);return m?+m[d.getMonth()]:-1}
 if(f.geo&&!f.geo(p))return -1;
 const t=waterTemp(p,d),[a,b,c,e]=f.t;return t>=b&&t<=c?2:t>=a&&t<=e||f.id=='trout'&&p.kind=='lake'&&p.lat>36&&t<80?1:0} // trout go deep in warm lakes
const RATE=['Quiet','Slow','Good','Hot'];
const HOT=[.35,1.4,3.9]; // set so roughly the best third of SoCal spots are hot in summer
const seen=(p,f)=>p.s&&p.s[f.id]?p.s[f.id].reduce((a,b)=>a+b,0):0;
function rate(p,d,fid){if(p.m&&p.m[1]==2)return -2;
 if(fid&&fid!='any'){const l=level(FISH.find(f=>f.id==fid),p,d);return l<0?-1:[0,1,3][l]}
 if(p.s){let q=0;const m=d.getMonth();for(const f of FISH){const l=level(f,p,d);if(l<1||!p.s[f.id])continue;const n=p.s[f.id][(m+11)%12]+p.s[f.id][m]+p.s[f.id][(m+1)%12];q+=(l==2?1:.3)*Math.min(1,Math.sqrt(n/8))}return q>=HOT[2]?3:q>=HOT[1]?2:q>=HOT[0]?1:0}
 let s=0;for(const f of FISH){const l=level(f,p,d);if(l>0)s+=(l==2?(f.easy?1.2:.8):.25)*(p.s?(seen(p,f)>2?1:.35):1)}
 return s>=3?3:s>=1.2?2:s>=.5?1:0}
