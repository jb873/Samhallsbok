// rita-bilder.js – ritar Samhällsbokens modeller och diagram som SVG-filer (Joachim 2026-12-05: "Code ritar modeller och
// diagram som SVG"). Siffrorna och etiketterna står här, exakt som i bildlistan (kallor/<kapitel>/bildlista-*.md), och
// filerna skrivs av verktyget – ändra här och kör igen, skriv inte i SVG:erna för hand.
//
//   node verktyg/rita-bilder.js
//
// Bilderna visas med motorns blocktyp bild (en bildfil, <img>), så de kan inte använda sidans typsnitt: EB Garamond
// (normal och halvfet) och Marcellus SC står inbäddade, som små delmängder (verktyg/bildtypsnitt/*.woff: latinska
// tecken, å ä ö, siffror och skiljetecken; SIL Open Font License, som bokens typsnitt i bokskal/typsnitt/).
// Måtten: 440 enheter breda, som motorns figurer. Texten är minst 18,5 enheter, så att den är minst 14 px på skärmen
// också i mobilen (spalten 343 px: 18,5 × 343/440 = 14,4 px). Kontrollen (verktyg/bild-svg-koll.js) mäter det i boken.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');

// Bokens färger (plattformens baspalett och samhällets accent, CLAUDE.md)
const F = { black: '#1b2a36', accent: '#5b2f4e', massing: '#b8902a', massingText: '#785b13', dampad: '#6b5e4c',
  papperLjus: '#f4ecd6', land: '#5e7a3e', blood: '#6e2e1e' };
const W = 440, TEXT = 18.5, RUBRIK = 20;

const typsnitt = n => fs.readFileSync(path.join(__dirname, 'bildtypsnitt', n)).toString('base64');
const STIL = `<style>
@font-face { font-family: 'EBG'; font-weight: 400; src: url(data:font/woff;base64,${typsnitt('ebg-400.woff')}) format('woff'); }
@font-face { font-family: 'EBG'; font-weight: 600; src: url(data:font/woff;base64,${typsnitt('ebg-600.woff')}) format('woff'); }
@font-face { font-family: 'MSC'; src: url(data:font/woff;base64,${typsnitt('msc.woff')}) format('woff'); }
text { font-family: 'EBG', 'EB Garamond', Garamond, Georgia, serif; font-size: ${TEXT}px; fill: ${F.black}; }
.fet { font-weight: 600; }
.rubrik { font-family: 'MSC', 'Marcellus SC', Georgia, serif; font-size: ${RUBRIK}px; }
.makt { fill: ${F.massingText}; }
.dampad { fill: ${F.dampad}; }
.ljus { fill: ${F.papperLjus}; }
</style>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const f = x => Math.round(x * 10) / 10;
const text = (x, y, t, klass = '', anchor = 'start', extra = '') =>
  `<text x="${f(x)}" y="${f(y)}"${klass ? ` class="${klass}"` : ''}${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${extra}>${esc(t)}</text>`;
const svg = (H, titel, inne) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">
<title>${esc(titel)}</title>
${STIL}
${inne}
</svg>
`;
// en pil med fylld spets från (x1, y1) till (x2, y2)
const pilspets = (x, y, vinkel, farg, l = 9, b = 5) => {
  const c = Math.cos(vinkel), s = Math.sin(vinkel);
  const p = [[x, y], [x - l * c + b * s, y - l * s - b * c], [x - l * c - b * s, y - l * s + b * c]];
  return `<polygon points="${p.map(q => q.map(f).join(',')).join(' ')}" fill="${farg}"/>`;
};
const rakPil = (x1, y1, x2, y2, farg) => {
  const v = Math.atan2(y2 - y1, x2 - x1), l = 8;
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2 - l * Math.cos(v))}" y2="${f(y2 - l * Math.sin(v))}" stroke="${farg}" stroke-width="2"/>` + pilspets(x2, y2, v, farg);
};

// A Demokratier kan styras på olika sätt: maktkedjan uppifrån och ned, och domstolarna för sig (bildlistan, A)
function maktenUtgarFranFolket() {
  const BX = 116, BB = 120, BH = 30, CX = BX + BB / 2;           // rutorna i kedjan och deras mitt
  const ruta = (y, namn) => `<rect x="${BX}" y="${y}" width="${BB}" height="${BH}" rx="4" fill="${F.papperLjus}" stroke="${F.black}" stroke-width="1.5"/>` +
    text(CX, y + 21, namn, 'fet', 'middle');
  const yF = 2, yR = 66, yG = 192, yM = 280;                       // Folket, Riksdagen, Regeringen, Myndigheterna
  let s = '';
  s += ruta(yF, 'Folket') + ruta(yR, 'Riksdagen') + ruta(yG, 'Regeringen') + ruta(yM, 'Myndigheterna');
  // makten under rutan, med små bokstäver
  s += text(CX, yR + BH + 19, 'lagstiftande', 'makt', 'middle') + text(CX, yG + BH + 19, 'verkställande', 'makt', 'middle');
  // pilarna nedåt med sina etiketter till höger
  s += rakPil(CX, yF + BH + 2, CX, yR - 2, F.accent) + text(CX + 10, (yF + BH + yR) / 2 + 6, 'väljer');
  const y1 = yR + BH + 26, y2 = yG - 2;
  s += rakPil(CX, y1, CX, y2, F.accent);
  ['godkänner', 'statsministern', 'och kan avsätta'].forEach((t, i) => { s += text(CX + 10, y1 + 16 + i * 23, t); });
  s += rakPil(CX, yG + BH + 26, CX, yM - 2, F.accent) + text(CX + 10, (yG + BH + 26 + yM) / 2 + 6, 'styr');
  // pilen som går tillbaka från riksdagen till regeringen, i en båge till vänster: kontrollerar
  const ya = yR + BH / 2, yb = yG + BH / 2;
  s += `<path d="M ${BX - 2} ${ya} C ${BX - 30} ${ya + 20}, ${BX - 30} ${yb - 20}, ${BX - 10} ${yb}" fill="none" stroke="${F.accent}" stroke-width="2"/>` +
    pilspets(BX - 2, yb, 0, F.accent);
  s += text(BX - 28, (ya + yb) / 2 + 6, 'kontrollerar', '', 'end');
  // domstolarna till höger, avskilda med en lodrät linje
  const LX = 318, DX = 326, DB = 110, DY = 112, DH = 80;
  s += `<line x1="${LX}" y1="4" x2="${LX}" y2="${yM + BH}" stroke="${F.dampad}" stroke-width="1.2"/>`;
  s += `<rect x="${DX}" y="${DY}" width="${DB}" height="${DH}" rx="4" fill="${F.papperLjus}" stroke="${F.black}" stroke-width="1.5"/>` +
    text(DX + DB / 2, DY + 24, 'Domstolarna', 'fet', 'middle') + text(DX + DB / 2, DY + 48, 'dömer', '', 'middle') +
    text(DX + DB / 2, DY + 71, 'självständigt', '', 'middle') + text(DX + DB / 2, DY + DH + 20, 'dömande', 'makt', 'middle');
  return svg(yM + BH + 2, 'Makten går från folket till riksdagen och regeringen. Domstolarna står fria från politikerna.', s);
}

// B Riksdagen och valen: riksdagsdiagrammet, en prick per mandat (bildlistan, B)
const PARTIER = [['V', 30, '#da291c'], ['S', 99, '#e8112d'], ['MP', 22, '#83cf39'], ['C', 25, '#009933'],
  ['L', 19, '#006ab3'], ['KD', 22, '#000077'], ['M', 70, '#52bdec'], ['SD', 62, '#dddd00']];
const VANSTERBLOCK = 4;                                             // V, S, MP, C | L, KD, M, SD
function riksdagen2026() {
  const N = PARTIER.reduce((a, p) => a + p[1], 0);
  if (N !== 349) throw new Error(`riksdagen: ${N} mandat, inte 349`);
  const CX = W / 2, CY = 254, R = 164, R0 = 74, RADER = 11;
  // platserna: rader med lika avstånd, antalet per rad i proportion till radien (största resten), varje rad från 180° till 0°
  const radier = Array.from({ length: RADER }, (_, i) => R0 + i * (R - R0) / (RADER - 1));
  const summa = radier.reduce((a, r) => a + r, 0), exakt = radier.map(r => N * r / summa);
  const antal = exakt.map(Math.floor);
  exakt.map((x, i) => [x - antal[i], i]).sort((a, b) => b[0] - a[0]).slice(0, N - antal.reduce((a, x) => a + x, 0)).forEach(([, i]) => antal[i]++);
  const platser = [];
  radier.forEach((r, i) => { for (let k = 0; k < antal[i]; k++) platser.push({ v: Math.PI * (1 - k / (antal[i] - 1)), r }); });
  platser.sort((a, b) => b.v - a.v || a.r - b.r);                   // från vänster, inifrån och ut
  const prick = 0.42 * Math.min((R - R0) / (RADER - 1), Math.PI * R0 / (antal[0] - 1));
  let s = text(CX, 22, 'Riksdagen efter valet 2026', 'rubrik', 'middle');
  let n = 0;
  const grupper = PARTIER.map(([namn, m, farg]) => {
    const del = platser.slice(n, n + m); n += m;
    del.forEach(p => { s += `<circle cx="${f(CX + p.r * Math.cos(p.v))}" cy="${f(CY - p.r * Math.sin(p.v))}" r="${f(prick)}" fill="${farg}"${farg === '#dddd00' ? ` stroke="${F.dampad}" stroke-width=".6"` : ''}/>`; });
    return { namn, m, mitt: (del[0].v + del[del.length - 1].v) / 2 };
  });
  // partiernas namn och mandat vid gruppen, utanför bågen; de fyra små grupperna högst upp i två höjder
  const etikett = { V: [CX - R - 2, CY + 22, 'start'], S: [CX - R * 0.78 - 14, CY - R * 0.72 - 10, 'end'],
    MP: [CX - 60, CY - R - 34, 'end'], C: [CX - 16, CY - R - 12, 'end'], L: [CX + 16, CY - R - 12, 'start'],
    KD: [CX + 60, CY - R - 34, 'start'], M: [CX + R * 0.74 + 14, CY - R * 0.74 - 8, 'start'], SD: [CX + R + 2, CY + 22, 'end'] };
  grupper.forEach(g => { const [x, y, a] = etikett[g.namn]; s += text(x, y, `${g.namn} ${g.m}`, 'fet', a); });
  // majoriteten: en streckad linje mitt i (plats 175 av 349 står i mitten), med texten i bågens tomma mitt
  s += `<line x1="${CX}" y1="${CY - 34}" x2="${CX}" y2="${CY - R - 6}" stroke="${F.black}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  s += text(CX, CY - 12, 'majoritet: 175', '', 'middle');
  // blocken under bågen: en klammer per block med summan
  const vanster = PARTIER.slice(0, VANSTERBLOCK).reduce((a, p) => a + p[1], 0), hoger = N - vanster;
  const klammer = (x1, x2, y) => `<path d="M ${f(x1)} ${y - 6} V ${y} H ${f(x2)} V ${y - 6}" fill="none" stroke="${F.dampad}" stroke-width="1.5"/>`;
  s += klammer(CX - R + 40, CX - 6, CY + 34) + text((CX - R + 40 + CX - 6) / 2, CY + 56, String(vanster), 'fet', 'middle');
  s += klammer(CX + 6, CX + R - 40, CY + 34) + text((CX + 6 + CX + R - 40) / 2, CY + 56, String(hoger), 'fet', 'middle');
  return svg(CY + 64, 'Riksdagen efter valet 2026: 349 mandat i två block, 176 och 173.', s);
}

// D Regeringen och myndigheterna: statsministeromröstningen, tre staplar i samma skala och gränsen 175 (bildlistan, D)
function statsministeromrostning2026() {
  const rader = [['Ja', 127, F.land], ['Nej', 158, F.blood], ['Avstod', 63, F.dampad]];
  const franvarande = 1, totalt = rader.reduce((a, r) => a + r[1], 0) + franvarande;
  if (totalt !== 349) throw new Error(`omröstningen: ${totalt}, inte 349`);
  const X0 = 74, k = 1.52, X = v => X0 + v * k, GRANS = 175;
  let s = text(W / 2, 22, 'Statsministeromröstningen', 'rubrik', 'middle') + text(W / 2, 46, '30 november 2026', 'rubrik', 'middle');
  s += text(X(GRANS), 75, '175 nej behövs', '', 'middle') + text(X(GRANS), 98, 'för att stoppa', '', 'middle');
  const Y0 = 112, BH = 30, STEG = 42;
  rader.forEach(([namn, v, farg], i) => {
    const y = Y0 + i * STEG;
    s += text(X0 - 8, y + 21, namn, 'fet', 'end') +
      `<rect x="${X0}" y="${y}" width="${f(v * k)}" height="${BH}" fill="${farg}"/>` +
      text(X(v) - 8, y + 21, String(v), 'fet ljus', 'end');
  });
  const yS = Y0 + 2 * STEG + BH;
  s += `<line x1="${f(X(GRANS))}" y1="${Y0 - 8}" x2="${f(X(GRANS))}" y2="${yS + 8}" stroke="${F.black}" stroke-width="1.8" stroke-dasharray="6 4"/>`;
  s += text(W / 2, yS + 36, `${franvarande} ledamot var frånvarande. Totalt ${totalt}.`, 'dampad', 'middle');
  return svg(yS + 44, 'Statsministeromröstningen 30 november 2026: ja 127, nej 158, avstod 63. Gränsen är 175 nej.', s);
}

// Avsnitt II, B Kommunens pengar: 100 kronor i lön som en liggande stapel, 21 + 11 + 68 (bildlistan avsnitt 2, B).
// Kommunen och regionen i två toner av samhällets färg, resten neutral grå; till höger, avskilt, de andra inkomsterna.
function skattenTillKommunOchRegion() {
  const delar = [['Kommunen', 21, F.accent], ['Regionen', 11, '#9b6f8e'], ['Kvar av lönen', 68, '#cdc8bf']];
  if (delar.reduce((a, d) => a + d[1], 0) !== 100) throw new Error('skatten: delarna är inte 100');
  const K = 2.5, Y = 40, BH = 38;                                    // 100 kr = 250 enheter
  let s = text(2, 26, 'Av 100 kronor i lön', 'rubrik'), x = 0;
  delar.forEach(([, v, farg]) => { s += `<rect x="${f(x)}" y="${Y}" width="${f(v * K)}" height="${BH}" fill="${farg}"/>`; x += v * K; });
  // tunna papperslinjer mellan delarna
  s += [21, 32].map(v => `<line x1="${f(v * K)}" y1="${Y}" x2="${f(v * K)}" y2="${Y + BH}" stroke="${F.papperLjus}" stroke-width="1.5"/>`).join('');
  // förklaringen under stapeln: färgen, delen och kronorna
  delar.forEach(([namn, v, farg], i) => {
    const y = Y + BH + 28 + i * 24;
    s += `<rect x="0" y="${y - 14}" width="16" height="16" fill="${farg}"/>` + text(24, y, `${namn}: ${v} kr`);
  });
  // till höger, avskilt med en lodrät linje
  const LX = 260, RX = 272;
  s += `<line x1="${LX}" y1="8" x2="${LX}" y2="154" stroke="${F.dampad}" stroke-width="1.2"/>`;
  s += text(RX, 26, 'Kommunen får också', 'fet') + text(RX, 49, 'pengar från', 'fet') +
    text(RX, 84, 'avgifter (förskola,') + text(RX, 107, 'vatten, sophämtning)') + text(RX, 140, 'statsbidrag från staten');
  s += text(0, 190, 'Kommunal- och regionskatt: ungefär 32 kronor av 100');
  return svg(198, 'Av 100 kronor i lön går ungefär 21 kronor till kommunen och 11 kronor till regionen.', s);
}

// Avsnitt II, C Så styrs en kommun: rutorna uppifrån och ned, gränsen mellan politiker och tjänstemän, revisorerna
// för sig, och motsvarigheten nationellt under rutan (bildlistan avsnitt 2, C)
function saStyrsEnKommun() {
  const BH = 30;
  const ruta = (x, y, b, namn) => `<rect x="${x}" y="${y}" width="${b}" height="${BH}" rx="4" fill="${F.papperLjus}" stroke="${F.black}" stroke-width="1.5"/>` +
    text(x + b / 2, y + 21, namn, 'fet', 'middle');
  let s = '';
  // Invånarna väljer fullmäktige
  s += ruta(110, 2, 120, 'Invånarna') + rakPil(170, 34, 170, 64, F.accent) + text(180, 55, 'väljer');
  // Kommunfullmäktige (riksdagen) och revisorerna till höger, avskilda
  s += ruta(75, 66, 190, 'Kommunfullmäktige') + text(170, 115, 'riksdagen', 'makt', 'middle');
  s += `<rect x="300" y="56" width="132" height="56" rx="4" fill="${F.papperLjus}" stroke="${F.black}" stroke-width="1.5"/>` +
    text(366, 78, 'Revisorerna', 'fet', 'middle') + text(366, 101, 'granskar', '', 'middle');
  // fullmäktige utser kommunstyrelsen och nämnderna
  s += rakPil(130, 98, 75, 148, F.accent) + rakPil(210, 98, 366, 148, F.accent) + text(170, 146, 'utser', '', 'middle');
  s += ruta(0, 150, 150, 'Kommunstyrelsen') + text(75, 199, 'regeringen', 'makt', 'middle');
  s += ruta(306, 150, 120, 'Nämnderna') + text(366, 199, 'utskott och', 'makt', 'middle') + text(366, 222, 'departement', 'makt', 'middle');
  // en tunn linje mellan kommunstyrelsen och nämnderna: leder och samordnar
  s += `<line x1="150" y1="168" x2="306" y2="168" stroke="${F.dampad}" stroke-width="1.2"/>` + text(228, 190, 'leder och samordnar', '', 'middle');
  // gränsen mellan politiker och tjänstemän, och förvaltningarna under den
  s += `<line x1="0" y1="240" x2="${W}" y2="240" stroke="${F.black}" stroke-width="1.5" stroke-dasharray="6 4"/>` +
    text(0, 232, 'Politiker (valda)', 'dampad') + text(0, 262, 'Tjänstemän (anställda)', 'dampad');
  s += rakPil(130, 182, 215, 270, F.accent) + rakPil(320, 182, 300, 270, F.accent);
  s += ruta(190, 272, 140, 'Förvaltningarna');
  return svg(304, 'Invånarna väljer fullmäktige, som utser kommunstyrelsen och nämnderna. Politikerna beslutar, och tjänstemännen i förvaltningen genomför.', s);
}

// Avsnitt III, A EU:s framväxt: kartan över Europa i fyra toner efter året landet gick med, Storbritannien som
// lämnade, Ukraina som kandidatland och Sverige markerat (bildlistan avsnitt 3, A). Geodata: Natural Earth, Admin 0 –
// Countries 1:50 milj. (public domain), utdraget i verktyg/kartdata/europa-ne50m.json (verktyg/kartdata/hamta-europa.js).
// Lambertprojektion med lika ytor kring 10° Ö, 52° N (som EU:s egna kartor, ETRS89-LAEA), klippt till rutan.
const EU_GRUPPER = [                                                 // mörkast först; årtalen i förklaringen
  ['1957', ['BEL', 'FRA', 'ITA', 'LUX', 'NLD', 'DEU']],
  ['1973–1986', ['DNK', 'IRL', 'GRC', 'ESP', 'PRT']],
  ['1995', ['SWE', 'FIN', 'ALD', 'AUT']],                            // Åland är ett eget område i Natural Earth
  ['2004–2013', ['EST', 'LVA', 'LTU', 'POL', 'CZE', 'SVK', 'HUN', 'SVN', 'CYP', 'CYN', 'MLT', 'BGR', 'ROU', 'HRV']]
];
const EU_TONER = ['#5b2f4e', '#86587a', '#b28aa7', '#dbbfd2'];       // accenten och tre ljusare toner av den
function euVaxerFram() {
  const antal = EU_GRUPPER.reduce((a, g) => a + g[1].filter(x => !['ALD', 'CYN'].includes(x)).length, 0);
  if (antal !== 27) throw new Error(`kartan: ${antal} EU-länder, inte 27`);
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'kartdata', 'europa-ne50m.json'), 'utf8'));
  const R = Math.PI / 180, L0 = 10 * R, P0 = 52 * R;
  // rutan i km från projektionens mitt: Finlands nordspets till Malta och Kreta, Atlanten till vänster för förklaringen
  const KM = { x0: -3539, y0: -2105, skala: 0.0765 }, TOPP = 26, H = 330, KH = H - TOPP;
  const proj = ([l, p]) => { l *= R; p *= R;
    const k = Math.sqrt(2 / (1 + Math.sin(P0) * Math.sin(p) + Math.cos(P0) * Math.cos(p) * Math.cos(l - L0))) * 6371;
    return [(k * Math.cos(p) * Math.sin(l - L0) - KM.x0) * KM.skala,
      TOPP + (-k * (Math.cos(P0) * Math.sin(p) - Math.sin(P0) * Math.cos(p) * Math.cos(l - L0)) - KM.y0) * KM.skala]; };
  // klipp till kartans ruta (lite utanför, så att kanterna inte syns) och gallra punkter tätare än 0,35 enheter
  const M = 4, sx = (a, b, x) => [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])], sy = (a, b, y) => [a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y];
  const klippRing = ring => {
    const kanter = [[p => p[0] >= -M, (a, b) => sx(a, b, -M)], [p => p[0] <= W + M, (a, b) => sx(a, b, W + M)],
      [p => p[1] >= TOPP - M, (a, b) => sy(a, b, TOPP - M)], [p => p[1] <= H + M, (a, b) => sy(a, b, H + M)]];
    let ut = ring;
    for (const [inne, skar] of kanter) { const in_ = ut; ut = [];
      for (let i = 0; i < in_.length; i++) { const a = in_[i], b = in_[(i + 1) % in_.length];
        if (inne(b)) { if (!inne(a)) ut.push(skar(a, b)); ut.push(b); } else if (inne(a)) ut.push(skar(a, b)); } }
    return ut;
  };
  const gallra = ring => ring.filter((p, i) => i === 0 || Math.hypot(p[0] - ring[i - 1][0], p[1] - ring[i - 1][1]) >= 0.35);
  const yta = ring => Math.abs(ring.reduce((a, p, i) => { const q = ring[(i + 1) % ring.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
  const land = a3 => { const l = data.lander.find(x => x.a3 === a3); if (!l) throw new Error('kartan: ' + a3 + ' saknas'); return l; };
  const d = l => l.ytor.map(y => y.map(r => gallra(klippRing(r.map(proj)))).filter(r => r.length >= 3 && (yta(r) >= 0.6 || l.a3 === 'MLT')))
    .filter(y => y.length).map(y => y.map(r => 'M' + r.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z').join('')).join('');
  const ton = {}; EU_GRUPPER.forEach(([, l], i) => l.forEach(a3 => { ton[a3] = EU_TONER[i]; }));
  const GRA = '#cfcbc4', HAV = '#e2eaec', GRANS = '#f8f5ee';
  let s = `<defs><clipPath id="ruta"><rect y="${TOPP}" width="${W}" height="${KH}"/></clipPath>` +
    `<pattern id="lamnat" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="${GRA}"/><line x1="0" y1="0" x2="0" y2="6" stroke="#8d877e" stroke-width="2"/></pattern></defs>`;
  s += text(2, 20, 'Så har EU vuxit', 'rubrik');
  s += `<g clip-path="url(#ruta)"><rect y="${TOPP}" width="${W}" height="${KH}" fill="${HAV}"/>`;
  for (const l of data.lander) {
    const vd = d(l); if (!vd || l.a3 === 'MLT') continue;
    s += `<path d="${vd}" fill="${l.a3 === 'GBR' ? 'url(#lamnat)' : ton[l.a3] || GRA}" stroke="${GRANS}" stroke-width=".6" stroke-linejoin="round"/>`;
  }
  // Storbritannien och Ukraina streckade, Sverige med en markerad kontur
  s += `<path d="${d(land('GBR'))}" fill="none" stroke="${F.black}" stroke-width="1.1" stroke-dasharray="3 2"/>`;
  s += `<path d="${d(land('UKR'))}" fill="none" stroke="${F.black}" stroke-width=".9" stroke-dasharray="3 2"/>`;
  // Malta är för litet för kartan: ön utan gränslinje och en tunn ring runt den
  const mt = proj([14.42, 35.9]);
  s += `<path d="${d(land('MLT'))}" fill="${ton.MLT}"/><circle cx="${f(mt[0])}" cy="${f(mt[1])}" r="4.5" fill="none" stroke="${F.dampad}" stroke-width=".9"/>`;
  s += `<path d="${d(land('SWE'))}" fill="none" stroke="${F.massing}" stroke-width="1.4" stroke-linejoin="round"/>`;
  s += '</g>';
  // texterna, med en ljus kant mot kartan
  const halo = ` stroke="${GRANS}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"`;
  const [ux, uy] = proj([31.5, 49.1]); s += text(ux, uy + 6, 'Kandidatland', '', 'middle', halo);
  const [gx, gy] = proj([-8.4, 57.4]); s += text(gx, gy, 'Lämnade 2020', '', 'end', halo);
  const [sx0, sy0] = proj([14.6, 61.4]), tx = 206, ty = 86;
  s += `<line x1="${tx + 3}" y1="${ty - 5}" x2="${f(sx0)}" y2="${f(sy0)}" stroke="${F.black}" stroke-width="1"/>`;
  s += text(tx, ty, 'Sverige 1995', 'fet', 'end', halo);
  // förklaringen i Atlanten, till vänster
  EU_GRUPPER.forEach(([ar], i) => { const y = 186 + i * 25;
    s += `<rect x="4" y="${y - 14}" width="18" height="16" fill="${EU_TONER[i]}" stroke="${F.dampad}" stroke-width=".6"/>` + text(28, y, ar, '', 'start', halo); });
  return svg(H, 'Karta över Europa: EU har vuxit i steg från sex länder 1957 till 27. Sverige blev medlem 1995, Storbritannien lämnade 2020 och Ukraina är kandidatland.', s);
}

// Avsnitt III, C EU:s institutioner och lagar: kommissionen föreslår, parlamentet och ministerrådet förhandlar och
// beslutar, och lagen är en förordning eller ett direktiv; Europeiska rådet och EU-domstolen vid sidan, var och en
// avskild med en lodrät linje (bildlistan avsnitt 3, C). Mittraden behöver hela bredden (rutornas namn och
// "förhandlar" mellan dem), så sidan står bredvid kommissionen överst och bredvid den nya lagen nederst.
function saBlirEnEuLagTill() {
  const ruta = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="4" fill="${F.papperLjus}" stroke="${F.black}" stroke-width="1.5"/>`;
  const dubbelPil = (x1, x2, y, farg) => `<line x1="${x1 + 8}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="${farg}" stroke-width="2"/>` +
    pilspets(x1, y, Math.PI, farg) + pilspets(x2, y, 0, farg);
  let s = '';
  // kommissionen överst
  s += ruta(55, 2, 200, 76) + text(155, 25, 'Kommissionen', 'fet', 'middle') + text(155, 48, 'föreslår lagar', '', 'middle') +
    text(155, 70, 'arbetar för hela EU', 'dampad', 'middle');
  // två pilar ned till parlamentet och ministerrådet
  s += rakPil(115, 80, 80, 116, F.accent) + rakPil(205, 80, 345, 116, F.accent);
  s += ruta(0, 118, 160, 66) + text(80, 143, 'Europaparlamentet', 'fet', 'middle') + text(80, 170, 'väljs av medborgarna', 'dampad', 'middle');
  s += ruta(270, 118, 170, 78) + text(355, 141, 'Ministerrådet', 'fet', 'middle') + text(355, 164, 'ministrar från', 'dampad', 'middle') +
    text(355, 187, 'ländernas regeringar', 'dampad', 'middle');
  s += dubbelPil(162, 268, 158, F.accent) + text(215, 148, 'förhandlar', '', 'middle');
  // från båda ned till den nya lagen, som delar sig i två rader
  s += rakPil(80, 186, 105, 216, F.accent) + rakPil(330, 198, 220, 216, F.accent);
  s += ruta(40, 218, 220, 110) + text(150, 240, 'Ny EU-lag', 'fet', 'middle');
  s += `<line x1="40" y1="249" x2="260" y2="249" stroke="${F.black}" stroke-width="1"/><line x1="40" y1="276" x2="260" y2="276" stroke="${F.dampad}" stroke-width=".8"/>`;
  s += text(150, 268, 'Förordning: gäller direkt', '', 'middle') + text(150, 297, 'Direktiv: varje land', '', 'middle') + text(150, 320, 'inför i sina lagar', '', 'middle');
  // vid sidan: Europeiska rådet överst och EU-domstolen nederst, avskilda med en lodrät linje
  s += `<line x1="298" y1="4" x2="298" y2="76" stroke="${F.dampad}" stroke-width="1.2"/>` +
    text(310, 25, 'Europeiska rådet', 'fet') + text(310, 48, 'drar upp', '') + text(310, 70, 'riktningen', '');
  s += `<line x1="298" y1="224" x2="298" y2="324" stroke="${F.dampad}" stroke-width="1.2"/>` +
    text(310, 262, 'EU-domstolen', 'fet') + text(310, 285, 'dömer i tvister', '');
  return svg(330, 'Kommissionen föreslår en lag. Europaparlamentet och ministerrådet förhandlar och beslutar. Lagen blir en förordning eller ett direktiv.', s);
}

const BILDER = [
  ['beslutsfattande/sveriges-styrelseskick/bilder/makten-utgar-fran-folket.svg', maktenUtgarFranFolket],
  ['beslutsfattande/sveriges-styrelseskick/bilder/riksdagen-2026.svg', riksdagen2026],
  ['beslutsfattande/sveriges-styrelseskick/bilder/statsministeromrostning-2026.svg', statsministeromrostning2026],
  ['beslutsfattande/kommun-och-region/bilder/skatten-till-kommun-och-region.svg', skattenTillKommunOchRegion],
  ['beslutsfattande/kommun-och-region/bilder/sa-styrs-en-kommun.svg', saStyrsEnKommun],
  ['beslutsfattande/eu/bilder/eu-vaxer-fram.svg', euVaxerFram],
  ['beslutsfattande/eu/bilder/sa-blir-en-eu-lag-till.svg', saBlirEnEuLagTill]
];
for (const [fil, rita] of BILDER) {
  const ut = path.join(ROT, fil), innehall = rita();
  fs.mkdirSync(path.dirname(ut), { recursive: true });
  fs.writeFileSync(ut, innehall);
  console.log(`skrev ${fil} (${(innehall.length / 1024).toFixed(0)} kB)`);
}
