// hamta-europa.js – tar ut Europa ur Natural Earth (Admin 0 – Countries, 1:50 milj., public domain,
// github.com/nvkelso/natural-earth-vector, geojson/ne_50m_admin_0_countries.geojson) till europa-ne50m.json, som
// verktyg/rita-bilder.js ritar kartan i Beslutsfattande III (A, eu-vaxer-fram.svg) ur. Bara länder som ligger i
// rutan, klippta till rutan (längd −30…60, bredd 30…75), koordinaterna avrundade till tre decimaler. Ändra inget i
// utdatafilen för hand: kör om.
//
//   node verktyg/kartdata/hamta-europa.js <ne_50m_admin_0_countries.geojson>
'use strict';
const fs = require('fs'), path = require('path');
const [, , kalla] = process.argv;
if (!kalla) { console.error('användning: node verktyg/kartdata/hamta-europa.js <ne_50m_admin_0_countries.geojson>'); process.exit(2); }
const RUTA = { v: -30, o: 60, s: 30, n: 75 };
// Sutherland–Hodgman mot rutans fyra kanter
const klipp = (ring) => {
  const kanter = [[p => p[0] >= RUTA.v, (a, b) => skarX(a, b, RUTA.v)], [p => p[0] <= RUTA.o, (a, b) => skarX(a, b, RUTA.o)],
    [p => p[1] >= RUTA.s, (a, b) => skarY(a, b, RUTA.s)], [p => p[1] <= RUTA.n, (a, b) => skarY(a, b, RUTA.n)]];
  let ut = ring;
  for (const [inne, skar] of kanter) {
    const in_ = ut; ut = [];
    for (let i = 0; i < in_.length; i++) {
      const a = in_[i], b = in_[(i + 1) % in_.length];
      if (inne(b)) { if (!inne(a)) ut.push(skar(a, b)); ut.push(b); } else if (inne(a)) ut.push(skar(a, b));
    }
    if (!ut.length) return [];
  }
  return ut;
};
const skarX = (a, b, x) => [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])];
const skarY = (a, b, y) => [a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y];
const r3 = x => Math.round(x * 1000) / 1000;
const g = JSON.parse(fs.readFileSync(kalla, 'utf8'));
const lander = [];
for (const ft of g.features) {
  const polys = ft.geometry.type === 'Polygon' ? [ft.geometry.coordinates] : ft.geometry.coordinates;
  const ytor = [];
  for (const p of polys) {
    const yttre = klipp(p[0].slice(0, -1));
    if (yttre.length < 3) continue;
    ytor.push([yttre].concat(p.slice(1).map(h => klipp(h.slice(0, -1))).filter(h => h.length >= 3)).map(r => r.map(q => [r3(q[0]), r3(q[1])])));
  }
  if (ytor.length) lander.push({ a3: ft.properties.ADM0_A3, namn: ft.properties.NAME, ytor });
}
const ut = path.join(__dirname, 'europa-ne50m.json');
fs.writeFileSync(ut, JSON.stringify({ kalla: 'Natural Earth, Admin 0 – Countries 1:50m (public domain), ne_50m_admin_0_countries.geojson', ruta: RUTA, lander }));
console.log(`skrev ${path.relative(process.cwd(), ut)}: ${lander.length} länder, ${(fs.statSync(ut).size / 1024).toFixed(0)} kB`);
