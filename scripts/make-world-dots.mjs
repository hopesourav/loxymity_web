// public/partner/world-dots.json — the partner map's land (as dots, no borders) and each country's label
// point. Made from Natural Earth's admin-0 countries (public domain):
//   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson
//   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson
// Download both into an empty folder outside this repo, then:
//   node scripts/make-world-dots.mjs <110m.geojson> <50m.geojson> public/partner/world-dots.json
// No borders are drawn on purpose: the map must not depict any border, disputed or not.
import { readFileSync, writeFileSync } from 'node:fs';
const [src, labelSrc, out] = process.argv.slice(2);
const labelGeo = JSON.parse(readFileSync(labelSrc, 'utf8'));
const geo = JSON.parse(readFileSync(src, 'utf8'));
const W = 1000, LAT_TOP = 84, LAT_BOTTOM = -58;            // Antarctica left out
const H = Math.round((W * (LAT_TOP - LAT_BOTTOM)) / 360);
const x = (lng) => +(((lng + 180) / 360) * W).toFixed(1);
const y = (lat) => +(((LAT_TOP - lat) / (LAT_TOP - LAT_BOTTOM)) * H).toFixed(1);
const inRing = (lng, lat, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const polys = [];
const labels = {};
for (const f of geo.features) {
  const p = f.properties;
  if (p.CONTINENT === 'Antarctica') continue;
  const g = f.geometry;
  const list = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of list) polys.push(poly);
}
for (const f of labelGeo.features) {
  const p = f.properties;
  if (p.CONTINENT === 'Antarctica') continue;
  const iso = [p.ISO_A2, p.ISO_A2_EH].find((c) => typeof c === 'string' && /^[A-Z]{2}$/.test(c));
  if (iso && !labels[iso] && Number.isFinite(p.LABEL_X) && Number.isFinite(p.LABEL_Y)) labels[iso] = [x(p.LABEL_X), y(p.LABEL_Y)];
}
const STEP = 2.5;
const dots = [];
for (let lat = LAT_TOP - STEP / 2; lat > LAT_BOTTOM; lat -= STEP) {
  for (let lng = -180 + STEP / 2; lng < 180; lng += STEP) {
    if (polys.some((poly) => inRing(lng, lat, poly[0]) && !poly.slice(1).some((h) => inRing(lng, lat, h)))) {
      dots.push(x(lng), y(lat));
    }
  }
}
const data = {
  source: 'Natural Earth admin 0 countries, 1:110m land and 1:50m label points (public domain). Land as dots, no borders.',
  width: W, height: H, dot: +((STEP / 360) * W * 0.32).toFixed(2), dots, labels,
};
writeFileSync(out, JSON.stringify(data));
console.log(`dots ${dots.length / 2}, labels ${Object.keys(labels).length}, bytes ${JSON.stringify(data).length}, size ${W}x${H}`);
