// md-till-temasidor.js – för in temasidornas inledning (Joachim 2026-12-07) ur kallor/temasidor-inledning.md i varje
// temasidas delkapitel.js i Inför slutprovet, som fältet inledning (bokskal/bok.js ritar det i Läs, direkt efter korten).
// Källan är Joachims text, ordagrant; ändra källan och kör verktyget igen – skriv inte i blocket för hand.
//
//   node verktyg/md-till-temasidor.js            skriver alla sju
//   node verktyg/md-till-temasidor.js --prova    skriver inget, visar vad som skulle skrivas
//
// Källans form:
//   > mening            inledningsmeningen, densamma på alla sidor (den första raden som börjar med "> ")
//   ## <romersk> Titel  ett tema: numret är temasidans nummer, och titeln ska vara temasidans titel
//   **N. Rubrik**       en del, med rubriken ordagrant; raderna efter den är ett stycke, "- punkt" en punktlista
// Rubriker som inte är ett tema (texten före det första temat, "## Att stämma av …") står inte i boken. Allt annat i
// ett tema stoppar verktyget: det finns ingen regel för det.
// Blocket i delkapitel.js står mellan raderna "// INLEDNING …" och "// /INLEDNING" och läggs annars in före
// repetitionsbocker.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..'), KALLA = 'kallor/temasidor-inledning.md', PROVA = process.argv.includes('--prova');
const ROMERSKA = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const stopp = m => { console.error('STOPP: ' + m); process.exit(1); };

const kalla = fs.readFileSync(path.join(ROT, KALLA), 'utf8').replace(/\r\n/g, '\n');
const rader = kalla.split('\n');
const meningRad = rader.find(r => r.startsWith('> '));
if (!meningRad) stopp('ingen inledningsmening ("> …")');
const mening = meningRad.slice(2).trim();

// temana
const teman = [];
let tema = null, del = null, block = null;
for (const r0 of rader) {
  const r = r0.trimEnd();
  let m;
  if ((m = /^## (\S+) (.+)$/.exec(r))) {
    tema = ROMERSKA.includes(m[1]) ? { nr: ROMERSKA.indexOf(m[1]) + 1, romersk: m[1], titel: m[2].trim(), delar: [] } : null;
    if (tema) teman.push(tema);
    del = block = null; continue;
  }
  if (/^#/.test(r)) { tema = del = block = null; continue; }
  if (!tema) continue;
  if (r === '' || r === '---') { block = null; continue; }
  if ((m = /^\*\*(\d+\. [^*]+)\*\*$/.exec(r))) { del = { rubrik: m[1], block: [] }; tema.delar.push(del); block = null; continue; }
  if (!del) stopp(`${tema.romersk}: text före den första delen: "${r}"`);
  if ((m = /^- (.+)$/.exec(r))) {
    if (!block || block.typ !== 'lista') { block = { typ: 'lista', punkter: [] }; del.block.push(block); }
    block.punkter.push(m[1].trim()); continue;
  }
  if (/^[-*>|]|\*\*/.test(r)) stopp(`${tema.romersk}: okänd form: "${r}"`);
  if (!block || block.typ !== 'text') { block = { typ: 'text', text: r.trim() }; del.block.push(block); }
  else block.text += ' ' + r.trim();
}
if (teman.length !== 7) stopp(`${teman.length} teman, väntade 7`);

// ordagrant: varje sträng som skrivs står i källan
const ord = s => s.replace(/\s+/g, ' ');
const kallText = ord(kalla);
const strangar = t => [t.titel, ...t.delar.flatMap(d => [d.rubrik, ...d.block.flatMap(b => b.typ === 'lista' ? b.punkter : [b.text])])];
for (const t of teman) for (const s of strangar(t)) if (!kallText.includes(ord(s))) stopp(`${t.romersk}: står inte ordagrant i källan: "${s}"`);
if (!kallText.includes(mening)) stopp('meningen står inte ordagrant i källan');

const js = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const blockJs = b => b.typ === 'lista'
  ? `{ typ: 'lista', punkter: [\n${b.punkter.map(p => '          ' + js(p)).join(',\n')}\n        ] }`
  : `{ typ: 'text', text: ${js(b.text)} }`;

const mapp = path.join(ROT, 'infor-slutprovet');
const sidor = fs.readdirSync(mapp).filter(d => fs.existsSync(path.join(mapp, d, 'delkapitel.js')));
for (const t of teman) {
  const sida = sidor.find(d => new RegExp(`^  nummer: ${t.nr},`, 'm').test(fs.readFileSync(path.join(mapp, d, 'delkapitel.js'), 'utf8')));
  if (!sida) stopp(`${t.romersk}: ingen temasida med nummer ${t.nr}`);
  const fil = path.join(mapp, sida, 'delkapitel.js');
  let s = fs.readFileSync(fil, 'utf8');
  const titel = /^  titel: '([^']+)',/m.exec(s);
  if (!titel || titel[1] !== t.titel) stopp(`${t.romersk}: temasidans titel "${titel && titel[1]}" är inte källans "${t.titel}"`);
  const delar = t.delar.map(d => `      { rubrik: ${js(d.rubrik)}, block: [\n        ${d.block.map(blockJs).join(',\n        ')}\n      ] }`).join(',\n');
  const nytt = `  // INLEDNING – skriven av verktyg/md-till-temasidor.js ur ${KALLA} (Joachim 2026-12-07). Ändra inte här: ändra källan
  // och kör verktyget. Motorn ritar den i Läs, direkt efter korten.
  inledning: {
    mening: ${js(mening)},
    delar: [
${delar}
    ]
  },
  // /INLEDNING
`;
  const re = /  \/\/ INLEDNING[\s\S]*?  \/\/ \/INLEDNING\n/;
  if (re.test(s)) s = s.replace(re, nytt);
  else { if (!/^  repetitionsbocker: \[/m.test(s)) stopp(`${sida}: ingen repetitionsbocker`); s = s.replace(/^(  \/\/ Temasidan är ingången)/m, nytt + '\n$1'); }
  if (!s.includes(nytt)) stopp(`${sida}: hittade ingen plats för inledningen`);
  const antal = t.delar.map(d => `${d.rubrik.split('.')[0]}: ${d.block.map(b => b.typ === 'lista' ? b.punkter.length + ' punkter' : 'stycke').join(' + ')}`).join(', ');
  console.log(`${t.romersk} ${t.titel} → infor-slutprovet/${sida}/delkapitel.js (${antal})`);
  if (!PROVA) fs.writeFileSync(fil, s);
}
