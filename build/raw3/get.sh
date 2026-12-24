U=https://services2.arcgis.com/Uq9r85Potqm3MfRV/arcgis/rest/services/CA_ArtificialReefCentroidv2026Feb/FeatureServer
(curl -s -m 30 "$U?f=json" | grep -oE '"layers":\[.{0,200}'; L=$(curl -s -m 30 "$U?f=json" | grep -oE '"layers":\[\{"id":[0-9]+' | grep -oE '[0-9]+$'); curl -s -m 40 "$U/$L/query?where=1%3D1&outFields=*&outSR=4326&f=json" -o reefs.json) &
K="https://services9.arcgis.com/EGheeB0VDT6EarZv/arcgis/rest/services/BIO_CA_Kelp2016/FeatureServer/0/query"
P='geometry=-120.7,32.5,-117.0,34.6&geometryType=esriGeometryEnvelope&inSR=4326&where=1%3D1'
curl -s -m 40 "$K?$P&returnIdsOnly=true&f=json" -o kids.json
mkdir -p k; node -e "const i=JSON.parse(require('fs').readFileSync('kids.json')).objectIds;console.log(i.join('\n'))" | xargs -P 6 -I{} curl -s -m 100 "$K?objectIds={}&outFields=KelpBed,Class_Name&outSR=4326&maxAllowableOffset=0.0003&geometryPrecision=5&f=geojson" -o k/{}.json &
O(){ for s in https://overpass-api.de/api/interpreter https://overpass.private.coffee/api/interpreter https://overpass.kumi.systems/api/interpreter; do curl -s -m 60 -A "fishing-map-build/1.0" --data-urlencode "data=[out:json][timeout:55];$2" $s -o "$1"; head -c1 "$1" | grep -q '{' && { echo "$1 ok $s"; return; }; done; echo "$1 failed"; }
B="(32.5,-120.7,34.6,-117.0)"
O piers.json "way[man_made=pier][name]$B;out geom tags;" & O shops.json "nwr[shop~\"^(fishing|bait)\$\"]$B;out center tags;" & O jetty.json "way[man_made~\"^(breakwater|groyne)\$\"]$B;out geom tags;" &
wait; ls -la . | head -30; ls k | wc -l; du -sh k
