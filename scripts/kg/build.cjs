// Build js/kg-data.js, the map data for knowledge-graph.html.
//
//   node scripts/kg/build.cjs
//
// Inputs, all in scripts/kg/data (snapshots, committed so the page can be rebuilt without the news repository):
//   places.json              the graph's own place lists: 41 economic regions (bounding boxes) and 35 physical sites (points),
//                            dumped from news/src/lib/economicRegionList.ts and physicalSites.ts
//   ne_110m_land.geojson     Natural Earth 1:110m land, public domain
//   usgs_4.5_month.geojson   the USGS feed of magnitude 4.5+ earthquakes of the past 30 days, public domain
//
// The two placement rules below are the graph's own (news/src/lib/occurrencePlaces.ts): a point inside a region's box links
// "in-region" (evidence inside-box, strength 0.6); a point within 150 km of a site links "near-site" (within-radius, 0.8).
const fs = require('fs');
const path = require('path');
const DATA = path.join(__dirname, 'data');
const OUT = path.join(__dirname, '..', '..', 'js', 'kg-data.js');

const W = 1000, LAT_TOP = 78, LAT_BOT = -58;
const H = ((LAT_TOP - LAT_BOT) / 360) * W;
const r1 = (v) => Math.round(v * 10) / 10;
const px = (lon) => r1(((lon + 180) / 360) * W);
const py = (lat) => r1(((LAT_TOP - lat) / 360) * W);

// ---- land ----
const land = JSON.parse(fs.readFileSync(path.join(DATA, 'ne_110m_land.geojson'), 'utf8'));
let d = '';
let points = 0;
for (const f of land.features) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    for (const ring of poly) {
      if (ring.every(([, lat]) => lat < -60)) continue; // Antarctica is below the frame
      let last = '';
      let seg = '';
      for (const [lon, lat] of ring) {
        const p = `${px(lon)} ${py(Math.max(LAT_BOT - 3, Math.min(LAT_TOP + 6, lat)))}`;
        if (p === last) continue;
        seg += (seg ? 'L' : 'M') + p;
        last = p;
        points += 1;
      }
      d += seg + 'Z';
    }
  }
}

// ---- places ----
const places = JSON.parse(fs.readFileSync(path.join(DATA, 'places.json'), 'utf8'));
const SYMBOL_WORDS = { 'CL=F': 'crude oil', 'BZ=F': 'Brent crude', 'NG=F': 'natural gas', 'ZW=F': 'wheat', 'ZC=F': 'corn', 'ZS=F': 'soybeans', 'HG=F': 'copper', 'GC=F': 'gold', 'SI=F': 'silver' };
const unknown = new Set();
const words = (symbols) => [...new Set(symbols.map((s) => { if (!SYMBOL_WORDS[s]) unknown.add(s); return SYMBOL_WORDS[s] || s; }))];
const regions = places.regions.map((r) => ({ n: r.name, t: r.type, c: r.country, b: r.box, w: r.words, q: 0 }));
const sites = places.sites.map((s) => ({ n: s.name, lat: s.lat, lon: s.lon, w: words(s.symbols), q: 0 }));

// ---- the two rules ----
const EARTH_RADIUS_KM = 6371.0088;
const NEAR_SITE_RADIUS_KM = 150;
function haversineKm(aLat, aLon, bLat, bLon) {
  const rad = Math.PI / 180;
  const dLat = (bLat - aLat) * rad, dLon = (bLon - aLon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}
const insideBox = (lat, lon, [minLat, maxLat, minLon, maxLon]) => lat >= minLat && lat <= maxLat && lon >= minLon && lon <= maxLon;

// ---- quakes ----
const feed = JSON.parse(fs.readFileSync(path.join(DATA, 'usgs_4.5_month.geojson'), 'utf8'));
const all = [];
const linked = [];
let tMin = Infinity, tMax = -Infinity;
for (const f of feed.features) {
  const p = f.properties;
  if (p.type !== 'earthquake' || typeof p.mag !== 'number') continue;
  const [lon, lat] = f.geometry.coordinates;
  tMin = Math.min(tMin, p.time); tMax = Math.max(tMax, p.time);
  const links = [];
  regions.forEach((r, i) => { if (insideBox(lat, lon, r.b)) { links.push(['r', i]); r.q += 1; } });
  sites.forEach((s, i) => { const km = haversineKm(lat, lon, s.lat, s.lon); if (Math.round(km * 1000) / 1000 <= NEAR_SITE_RADIUS_KM) { links.push(['s', i, Math.round(km)]); s.q += 1; } });
  let li = -1;
  if (links.length) {
    li = linked.length;
    linked.push({ id: f.id, m: p.mag, p: p.place, t: new Date(p.time).toISOString().slice(0, 16) + 'Z', lat: Math.round(lat * 100) / 100, lon: Math.round(lon * 100) / 100, l: links });
  }
  all.push([px(lon), py(lat), p.mag, li]);
}
linked.sort((a, b) => (a.t < b.t ? 1 : -1));
// Re-point the all[] indexes after the sort.
const order = new Map(linked.map((q, i) => [q.id, i]));
const idByOld = [];
{
  // rebuild: recompute li by id (cheap; 500 rows)
  let k = 0;
  for (const f of feed.features) {
    const p = f.properties;
    if (p.type !== 'earthquake' || typeof p.mag !== 'number') continue;
    if (all[k][3] >= 0) all[k][3] = order.get(f.id);
    k += 1;
  }
}

const out = {
  built: new Date(feed.metadata.generated).toISOString().slice(0, 10),
  from: new Date(tMin).toISOString().slice(0, 10),
  to: new Date(tMax).toISOString().slice(0, 10),
  w: W, h: Math.round(H * 10) / 10, latTop: LAT_TOP, latBot: LAT_BOT, radiusKm: NEAR_SITE_RADIUS_KM,
  land: d, regions, sites, quakes: all, linked,
};
fs.writeFileSync(OUT, '/* Built by scripts/kg/build.cjs. Do not edit by hand. */\nwindow.KG_DATA = ' + JSON.stringify(out) + ';\n');
console.log(`land points ${points}, path ${d.length} chars`);
console.log(`quakes ${all.length} (${out.from} to ${out.to}), linked ${linked.length}`);
console.log('regions with a quake:', regions.filter((r) => r.q).map((r) => `${r.n} ${r.q}`).join('; '));
console.log('sites with a quake:', sites.filter((s) => s.q).map((s) => `${s.n} ${s.q}`).join('; ') || 'none');
if (unknown.size) console.log('symbols with no word:', [...unknown].join(', '));
console.log('newest linked:', linked.slice(0, 6).map((q) => `M${q.m} ${q.t} ${q.p}`).join(' | '));
console.log(`wrote ${path.relative(process.cwd(), OUT)} ${fs.statSync(OUT).size} bytes`);
