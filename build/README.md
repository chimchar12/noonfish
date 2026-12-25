# Build scripts

The site itself needs no build step. These scripts make its fish pictures and data files, and test it. You need Node 22 or newer.

## See the site on your computer

    node build/serve.js

Then open http://localhost:4173

## Setup for everything else

    cd build
    npm install

## Fish pictures

`paint/species.js` describes each fish, `paint/engine.js` draws it. To repaint them all (or add `halibut,corbina` at the end for only some):

    node paint/render.js <path to Chrome> <folder for preview sheets> ../fish

## Data files

The downloaded source files are not in this repo because they are large. Get them first, then run the script from the folder shown.

| Makes | Run | Needs |
| --- | --- | --- |
| `map.json` | `build/`: `node build.js` | Natural Earth 10m and 50m files as JSON, and us-atlas states, in `raw/` |
| `layers.json` (kelp, depth, reefs, jetties, tackle shops) | `build/raw3/`: `bash get.sh`, then `build/`: `node layers.js` | `raw3/depth.json`: California Fish and Wildlife depth contours |
| `inat.json` (fish sightings) | `build/raw2/`: `node inat.js` | Nothing, it downloads from iNaturalist |
| `temps.json` (water temperature) | `build/raw2/`: `node temps.js` | `wt.json`: NOAA water temperature station list |
| Tide files | `build/raw2/`: `node tides3.js` | `tp.json`: NOAA tide prediction station list. Covers through December 2027 |
| `socal.json`, finer California coast in `map.json` | `build/raw2/`: `node socal.js`, then `build/`: `node pack-tides.js` | The three rows above, plus `acc.json` (California coastal access points), `mpa.json` (protected areas), `ca7.json` (California outline) |

## Tests

Start the site on port 4199 with `PORT=4199 node build/serve.js`, then run these from `build/`. Each takes an output folder for screenshots and the path to Chrome.

- `shot2.js`: main check of plans, tides, closed areas and legal size
- `shot3.js`, `shot4.js`: the detailed map
- `look.js`, `look2.js`: pictures of every screen. `SITE=https://chimchar12.github.io/noonfish/ node look2.js ...` checks the live site
- `water2.js`, `lake.js`: the home page, bite chart, maps and a freshwater plan, light and dark
- `bite.js`: the bite lesson, the practice round and every step at the water
- `log.js`: the catch log and switching fish in the bite lesson
- `slow.js`: how long the live site takes on a slow phone connection
- `sweep.js`: every fish at 80 place and date pairs, every tab and step, looking for broken text
- `rules.js`: size, bag and season checks for every state with rules loaded (no browser needed)
- `search.js`: picking a search suggestion
- `access.js`: warnings for basins and private ponds
- `ios.js`: every step at iPhone size in the Safari engine, plus an accessibility check (install steps are at the top of the file)
- `ux.js`: late in the day, shared links, near me, calendar, and no signal

`water.js` draws the water light, the sand and the phone app icons.
