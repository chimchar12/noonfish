// What local experts and the state say, in our own words. best = strongest months, January first.
const SRC={
cal:['Bill Varney\'s surf fish calendar','https://www.fishthesurf.com/wp-content/uploads/2024/05/Surf-Fish-Calendar.pdf'],
slab:['Winter perch, FishTheSurf','https://www.fishthesurf.com/wp-content/uploads/2024/05/Winter-Perch-Fishing-for-Slabs.pdf'],
sum:['Summer surf fish, FishTheSurf','https://www.fishthesurf.com/wp-content/uploads/2024/05/THREE-TOP-SUMMER-FISH.pdf'],
hal:['Halibut in the surf, FishTheSurf','https://www.fishthesurf.com/wp-content/uploads/2024/05/Halibut-Fishing-in-the-Surf.pdf'],
hal3:['Halibut spots, FishTheSurf','https://www.fishthesurf.com/wp-content/uploads/2024/05/Three-Top-Spots-to-Catch-Halibut-in-the-Surf.pdf'],
dfw:['California Fish and Wildlife','https://wildlife.ca.gov/Fishing/Ocean/Beach-Fishing'],
sd:['Surf Fishing SoCal SD','https://surffishingsocalsd.com/san-diego-fishing-a-complete-guide-to-surf-fishing-the-beaches/'],
sdl:['Leopard sharks, Surf Fishing SoCal SD','https://surffishingsocalsd.com/leopard-shark-fishing/'],
pyf:['Yellowfin croaker, PierFishing','https://www.pierfishing.com/yellowfin-croaker/'],pbo:['Bonito, PierFishing','https://www.pierfishing.com/pacific-bonito/'],pkb:['Kelp bass, PierFishing','https://www.pierfishing.com/kelp-bass/'],pws:['Walleye surfperch, PierFishing','https://www.pierfishing.com/walleye-surfperch/'],
bay:['Spotted bay bass, How to Catch Any Fish','https://howtocatchanyfish.com/spotted-bay-bass.html']};
const NOTES={
surfperch:{best:'111000000111',say:['You can catch them any month. The biggest ones come in winter, around breeding time.','Fish the trough close to shore, from two hours before high tide to two hours after.','A very round one in winter or spring may be a pregnant female. Please let her go.'],src:['cal','slab','dfw']},
corbina:{best:'000001111000',say:['They come in as the water warms, and most leave the beach for the winter.','Look for sand crab beds at low tide. Come back and fish that same place as the water rises.','They spook easily. Use thin leader and the lightest sinker that holds.'],src:['cal','sum','dfw']},
halibut:{best:'000011111100',say:['They are around all year, and easiest to catch in summer. Some San Diego anglers do best in spring.','Try the days around a grunion run. Halibut come in close to eat them.','On open beach, fish low tide and the first push of rising water. Beside a jetty, fish the higher half of the tide.'],src:['cal','hal','hal3','sd']},
yellowfin:{best:'000001111100',say:['Sundown and the first hours of dark are best.','Cast just past the breaking waves, near high tide.'],src:['cal','pyf']},
walleyeperch:{best:'111000000111',say:['Catchable all year, and they bite best after dark.','Use very small bait. Pieces that are too big are the usual mistake.'],src:['cal','pws']},
leopard:{best:'000011110000',say:['Late spring and summer are strongest. Winter is slow, with a big one now and then.','This is a big, strong fish. Go with someone who has landed one before.'],src:['sdl','sd']},
calico:{say:['They live around rocks, kelp and jetties, and bite best in the warmer months.','Fish moving water at dawn or dusk. Most caught from piers are too short to keep.'],src:['pkb','sd']},
bonito:{say:['Summer and fall are the usual season, but they follow warm water. Some years there are many, some years almost none.','Dawn and dusk are best. Ask at the pier bait shop if they are in.'],src:['pbo']},
sandbass:{say:['A harbor and bay fish. They stay all year.','Fish when the tide is moving, near docks, eelgrass and channel edges.'],src:['bay']}};
// Where to read more on other coasts, until those areas get their own month-by-month notes.
const REGION=[
{st:['OR'],u:[['Oregon surfperch guide','https://myodfw.com/articles/how-fish-surfperch']]},
{st:['WA'],u:[['Washington redtail surfperch','https://wdfw.wa.gov/species-habitats/species/amphistichus-rhodoterus']]},
{st:['CA'],u:[['Central California surf guide','https://caseagrant.ucsd.edu/sites/default/files/C.CAsurfbro.pdf'],['California Fish and Wildlife beach fishing','https://wildlife.ca.gov/Fishing/Ocean/Beach-Fishing']]},
{st:['TX'],u:[['Texas surf calendar','https://fishgame.com/2022/12/texas-surf-fishing-calendar/'],['Texas weekly fishing reports','https://tpwd.texas.gov/fishboat/fish/action/reptmap.php?EcoRegion=GC']]},
{st:['FL'],u:[['Florida: where to fish','https://myfwc.com/fishing/saltwater/recreational/wheretofish/'],['Florida surf fishing','https://visitflorida.com/travel-ideas/articles/florida-fishing-on-the-surf']]},
{st:['NJ','DE'],u:[['Southern New Jersey reports','https://onthewater.com/regions/southern-new-jersey']]}];
