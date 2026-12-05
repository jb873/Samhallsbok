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

const BILDER = [
  ['beslutsfattande/sveriges-styrelseskick/bilder/makten-utgar-fran-folket.svg', maktenUtgarFranFolket],
  ['beslutsfattande/sveriges-styrelseskick/bilder/riksdagen-2026.svg', riksdagen2026],
  ['beslutsfattande/sveriges-styrelseskick/bilder/statsministeromrostning-2026.svg', statsministeromrostning2026],
  ['beslutsfattande/kommun-och-region/bilder/skatten-till-kommun-och-region.svg', skattenTillKommunOchRegion],
  ['beslutsfattande/kommun-och-region/bilder/sa-styrs-en-kommun.svg', saStyrsEnKommun]
];
for (const [fil, rita] of BILDER) {
  const ut = path.join(ROT, fil), innehall = rita();
  fs.mkdirSync(path.dirname(ut), { recursive: true });
  fs.writeFileSync(ut, innehall);
  console.log(`skrev ${fil} (${(innehall.length / 1024).toFixed(0)} kB)`);
}
