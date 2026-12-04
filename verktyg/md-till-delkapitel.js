// md-till-delkapitel.js – för in ett avsnitts texter (tre nivåer) och elevbok ur Joachims källor (kallor/<kapitel>/)
// på avsnittssidan: innehall/<text>/<nivå>.js, data/fragor.json och elevbok.html. Som md-till-repetitionsbok.js: källan
// är texten, och filerna skrivs av verktyget. Ändra alltså källan och kör verktyget igen – skriv inte i de filerna.
//
//   node verktyg/md-till-delkapitel.js            alla avsnitt i AVSNITT
//   node verktyg/md-till-delkapitel.js --prova    skriver inget, prövar bara källorna och visar vad som skulle skrivas
//
// En text (en fil per nivå: <namn>-enkel.md, <namn>-v3.md = Standard (eller den version texten anger), <namn>-fordjupning.md), ordagrant, bara formen ändras:
//   # 1.1 Titel        textens titel, utan källans nummer (motorn kallar texterna A, B …; Joachim 2026-12-02)
//   Kapitel: / Delkapitel 1: / Nivå:   metadata – står inte i boken (Nivå prövas mot filens nivå)
//   ## Kärnpunkter     punkterna i motorns ruta "🎯 Kärnpunkter", först i texten
//   ## Brödtext        texten: ### blir påståenderubriken (rubrik), ett stycke ett textblock
//   Bildförslag: / Bildtext:   står inte i boken (Joachim gör bilderna); verktyget skriver ut dem
//   **ord**            motorns markering *ord* (fetstil i accentfärgen)
//   *ord*              kursiv finns inte i motorn: orden står som vanlig text
// Texten blir ett avsnitt med textens titel, och sist länken till Elevboken (motorns lank).
// Allt annat i en källa (en lista i brödtexten, en okänd ##-rubrik) stoppar verktyget: det finns ingen regel för det.
//
// Elevboken (avsnittets elevbok, t.ex. elevbok-demokrati-v4.md, bara avsnittets del "## Delkapitel N: …"): ### 1.1 Titel blir delen A (motorns
// bokstav, textens titel), varje "**Typ:** fråga" en fråga med typen först i frågetexten, ordagrant ("Begrepp: Förklara
// med egna ord: …"), och ### Resonera – delkapitel N den sista delen. Inledningen (texten före det första ##) står
// ordagrant överst på elevbokssidan. Plattformens schema: typ "grund" (Leveransguiden DEL 3). Frågornas id är nycklarna
// för elevernas svar – byt dem aldrig.
//
// Verktyget prövar till sist att varje text står ordagrant i boken (orden i följd, utan markeringarna) och att inget
// "Bildförslag"/"Bildtext" står där, och stoppar annars.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');

const AVSNITT = [
  { mapp: 'demokrati/demokrati-och-diktatur', kallor: 'kallor/demokrati', del: 1, romersk: 'I',
    delkapitelId: 'sam-demokrati-demokrati-och-diktatur', titel: 'Demokrati och diktatur', kapitel: 'Demokrati',
    elevbok: 'elevbok-demokrati-v3.md', fragaPrefix: 'q_d1',
    texter: [
      { id: 'demokratins-kannetecken', fil: 'demokrati-1-1-demokratins-kannetecken', nr: '1.1' },
      { id: 'sa-skyddas-demokratin', fil: 'demokrati-1-2-sa-skyddas-demokratin', nr: '1.2' },
      { id: 'diktaturens-kannetecken', fil: 'demokrati-1-3-diktaturens-kannetecken', nr: '1.3' },
      { id: 'livet-utan-fri-och-rattigheter', fil: 'demokrati-1-4-livet-utan-fri-och-rattigheter', nr: '1.4' }
    ] },
  // Avsnitt II (Joachim 2026-12-02): Standard är v2 i 2.1 och 2.2 och v3 i 2.3 och 2.4 ("inga andra"); elevboken v4,
  // vars delkapitel 1 är detsamma som v3:s (avsnitt I byggs fortfarande ur v3).
  { mapp: 'demokrati/folkstyre-och-paverkan', kallor: 'kallor/demokrati', del: 2, romersk: 'II',
    delkapitelId: 'sam-demokrati-folkstyre-och-paverkan', titel: 'Folkstyre och påverkan', kapitel: 'Demokrati',
    elevbok: 'elevbok-demokrati-v4.md', fragaPrefix: 'q_d2',
    texter: [
      { id: 'demokratins-ideer-och-framvaxt', fil: 'demokrati-2-1-demokratins-ideer-och-framvaxt', nr: '2.1', standard: 'v2' },
      { id: 'direkt-och-representativ-demokrati', fil: 'demokrati-2-2-direkt-och-representativ-demokrati', nr: '2.2', standard: 'v2' },
      { id: 'ideologier-och-partier', fil: 'demokrati-2-3-ideologier-och-partier', nr: '2.3' },
      { id: 'att-paverka-mellan-valen', fil: 'demokrati-2-4-att-paverka-mellan-valen', nr: '2.4' }
    ] },
  // Kapitlet Beslutsfattande, avsnitt I (arbetsorder 2026-12-03), byggt som Demokrati: Standard är v2 i alla fyra
  // texterna; elevboken v4, delkapitel 1. Text-id är källfilens namn, som i Demokrati.
  { mapp: 'beslutsfattande/sveriges-styrelseskick', kallor: 'kallor/beslutsfattande', del: 1, romersk: 'I',
    delkapitelId: 'sam-beslutsfattande-sveriges-styrelseskick', titel: 'Sveriges styrelseskick', kapitel: 'Beslutsfattande',
    elevbok: 'elevbok-beslutsfattande-v4.md', fragaPrefix: 'q_b1',
    texter: [
      { id: 'demokratier-kan-styras', fil: 'beslutsfattande-1-1-demokratier-kan-styras', nr: '1.1', standard: 'v2' },
      { id: 'riksdagen-och-valen', fil: 'beslutsfattande-1-2-riksdagen-och-valen', nr: '1.2', standard: 'v2' },
      { id: 'fran-forslag-till-beslut', fil: 'beslutsfattande-1-3-fran-forslag-till-beslut', nr: '1.3', standard: 'v2' },
      { id: 'regeringen-och-myndigheterna', fil: 'beslutsfattande-1-4-regeringen-och-myndigheterna', nr: '1.4', standard: 'v2' }
    ] }
];
// Standard är <namn>-v3.md, om inte texten anger en annan version (standard: 'v2')
const NIVAER = [{ id: 'enkel', namn: 'Enkel', fil: 'enkel' }, { id: 'standard', namn: 'Standard', fil: 'v3' },
  { id: 'fordjupning', namn: 'Fördjupning', fil: 'fordjupning' }];

const fel = [];
const stopp = m => fel.push(m);
const inline = s => s.replace(/(?<!\*)\*(?!\*)([^*]+?)(?<!\*)\*(?!\*)/g, '$1').replace(/\*\*([^*]+?)\*\*/g, '*$1*');
const ren = s => s.replace(/\*/g, '');
const q = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const ord = s => s.replace(/\*/g, '').split(/\s+/).filter(Boolean);
const las = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');

// En text på en nivå → { titel, karnpunkter, block, bilder, kallord }
function lasText(fil, niva, nr) {
  const rader = las(fil).split('\n'), namn = path.basename(fil);
  let titel = null, del = null, stycke = [];
  const karnpunkter = [], block = [], bilder = [], kallord = [];
  const slutStycke = () => { if (stycke.length) { const t = stycke.join(' '); block.push({ typ: 'text', text: inline(t) }); kallord.push(...ord(t)); } stycke = []; };
  for (const r of rader) {
    const t = r.trim();
    let m;
    if (!t) { slutStycke(); continue; }
    if ((m = t.match(/^# (\d+\.\d+) (.+)$/))) {
      if (m[1] !== nr) stopp(`${namn}: rubriken har numret ${m[1]}, inte ${nr}`);
      titel = m[2].trim(); continue;
    }
    if (/^Kapitel: /.test(t) || /^Delkapitel \d+: /.test(t)) continue;
    if ((m = t.match(/^Nivå: (.+)$/))) { if (m[1].trim() !== niva.namn) stopp(`${namn}: Nivå: ${m[1]}, filen är ${niva.namn}`); continue; }
    if ((m = t.match(/^## (.+)$/))) {
      slutStycke();
      del = m[1].trim();
      if (!['Kärnpunkter', 'Brödtext'].includes(del)) stopp(`${namn}: okänd rubrik "## ${del}" – ingen regel`);
      continue;
    }
    if (del === 'Kärnpunkter') {
      if ((m = t.match(/^- (.+)$/))) { karnpunkter.push(inline(m[1].trim())); kallord.push(...ord(m[1])); }
      else stopp(`${namn}: en rad under Kärnpunkter som inte är en punkt: "${t.slice(0, 60)}"`);
      continue;
    }
    if (del !== 'Brödtext') { stopp(`${namn}: text före ## Kärnpunkter/## Brödtext: "${t.slice(0, 60)}"`); continue; }
    if ((m = t.match(/^(Bildförslag|Bildtext): (.+)$/))) { slutStycke(); bilder.push({ slag: m[1], text: m[2].trim(), efter: [...block].reverse().find(b => b.typ === 'rubrik') }); continue; }
    if ((m = t.match(/^### (.+)$/))) { slutStycke(); block.push({ typ: 'rubrik', text: m[1].trim() }); kallord.push(...ord(m[1])); continue; }
    if (/^([-*] |\d+\. |#|>|\|)/.test(t)) { stopp(`${namn}: "${t.slice(0, 40)}" – listor, tabeller och citat i brödtexten har ingen regel`); continue; }
    stycke.push(t);
  }
  slutStycke();
  if (!titel) stopp(`${namn}: ingen rubrik "# ${nr} Titel"`);
  if (!karnpunkter.length) stopp(`${namn}: inga kärnpunkter`);
  if (!block.some(b => b.typ === 'rubrik')) stopp(`${namn}: inga ###-rubriker`);
  return { titel, karnpunkter, block, bilder, kallord };
}

function skrivNiva(niva, text, t, kalla, kapitel) {
  const b = [`{ typ: 'ruta', rubrik: '🎯 Kärnpunkter', punkter: [\n${t.karnpunkter.map(p => '          ' + q(p)).join(',\n')}\n        ] }`,
    ...t.block.map(x => `{ typ: '${x.typ}', text: ${q(x.text)} }`),
    `{ typ: 'lank', till: ['elevbok'] }`];
  return `/* ${text.nr} ${t.titel}, ${niva.namn} – skriven av verktyg/md-till-delkapitel.js ur ${kalla}. Ändra inte här: ändra
 * källan och kör verktyget. Källan är Joachims text, ordagrant (CLAUDE.md, Kapitlet ${kapitel}). */
Bok.niva('${niva.id}', {
  avsnitt: [
    {
      id: ${q(text.id)}, titel: ${q(t.titel)},
      block: [
${b.map(x => '        ' + x).join(',\n')}
      ]
    }
  ]
});
`;
}

// Elevboken: inledningen och avsnittets del
function lasElevbok(fil, a, titlar) {
  const namn = path.basename(fil), rader = las(fil).split('\n');
  const inledning = [], delar = [];
  let i = 0, iDel = false, forbiInledning = false, akt = null, stycke = [];
  for (; i < rader.length; i++) {
    const t = rader[i].trim();
    let m;
    if (/^# /.test(t)) continue;
    if ((m = t.match(/^## (.+)$/))) {
      if (iDel) break;                                   // nästa delkapitel: klart
      forbiInledning = true;                             // inledningen slutar vid det första ##, vilket delkapitel det än är
      iDel = m[1].trim().startsWith(`Delkapitel ${a.del}:`);
      if (iDel && m[1].trim() !== `Delkapitel ${a.del}: ${a.titel}`) stopp(`${namn}: "${m[1]}" – väntade "Delkapitel ${a.del}: ${a.titel}"`);
      continue;
    }
    if (!forbiInledning) {                               // inledningen: före det första ##
      if (!t) { if (stycke.length) inledning.push({ typ: 'p', text: stycke.join(' ') }); stycke = []; continue; }
      if ((m = t.match(/^- (.+)$/))) {
        if (stycke.length) inledning.push({ typ: 'p', text: stycke.join(' ') }); stycke = [];
        const sista = inledning[inledning.length - 1];
        if (sista && sista.typ === 'ul') sista.punkter.push(m[1].trim()); else inledning.push({ typ: 'ul', punkter: [m[1].trim()] });
        continue;
      }
      stycke.push(t); continue;
    }
    if (!iDel) continue;
    if ((m = t.match(/^### (\d+\.\d+) (.+)$/))) {
      const k = a.texter.findIndex(x => x.nr === m[1]);
      if (k < 0) { stopp(`${namn}: ### ${m[1]} hör inte till avsnittets texter`); continue; }
      if (m[2].trim() !== titlar[k]) stopp(`${namn}: ### ${m[1]} "${m[2]}" – texten heter "${titlar[k]}"`);
      akt = { bokstav: String.fromCharCode(65 + k), titel: titlar[k], text: a.texter[k], fragor: [] }; delar.push(akt); continue;
    }
    if ((m = t.match(/^### Resonera – delkapitel (\d+)$/))) {
      if (+m[1] !== a.del) stopp(`${namn}: Resonera – delkapitel ${m[1]} i delkapitel ${a.del}`);
      akt = { resonera: true, fragor: [] }; delar.push(akt); continue;
    }
    if (/^###/.test(t)) { stopp(`${namn}: okänd rubrik "${t}"`); continue; }
    if (!t) continue;
    if (!akt) { stopp(`${namn}: "${t.slice(0, 50)}" före den första delen`); continue; }
    if ((m = t.match(/^\*\*(Begrepp|Beskriv|Redogör):\*\* (.+)$/))) { akt.fragor.push(`${m[1]}: ${ren(m[2].trim())}`); continue; }
    if (akt.resonera && !/^\*\*/.test(t)) { akt.fragor.push(ren(t)); continue; }
    stopp(`${namn}: "${t.slice(0, 60)}" – ingen frågetyp`);
  }
  if (stycke.length) inledning.push({ typ: 'p', text: stycke.join(' ') });
  const texter = delar.filter(d => !d.resonera);
  if (texter.map(d => d.bokstav).join('') !== a.texter.map((_, k) => String.fromCharCode(65 + k)).join('')) stopp(`${namn}: delarna ${texter.map(d => d.bokstav).join(', ')} – väntade alla texter i ordning`);
  if (!delar.length || !delar[delar.length - 1].resonera) stopp(`${namn}: Resonera står inte sist i delkapitel ${a.del}`);
  if (delar.some(d => !d.fragor.length)) stopp(`${namn}: en del utan frågor`);
  return { inledning, delar };
}

function fragorJson(a, eb) {
  const avsnitt = eb.delar.map((d, k) => {
    const id = d.resonera ? `a${k + 1}_resonera` : `a${k + 1}_${d.text.id.replace(/-/g, '_')}`;
    const del = d.resonera ? 'resonera' : d.bokstav.toLowerCase();
    return { id, nummer: k + 1, titel: d.resonera ? 'Resonera' : d.titel,
      fragor: d.fragor.map((f, j) => ({ id: `${a.fragaPrefix}_${del}_${String(j + 1).padStart(2, '0')}`, typ: 'grund', fraga: f })) };
  });
  return JSON.stringify({ delkapitel: a.delkapitelId,
    _kommentar: `Elevboken för avsnitt ${a.romersk} ${a.titel}, skriven av verktyg/md-till-delkapitel.js ur ${a.kallor}/${a.elevbok} (bara "Delkapitel ${a.del}"). Delarna A–D är källans ${a.texter.map(t => t.nr).join(', ')} (Joachim 2026-12-02), Resonera sist. Frågetypen står först i frågetexten, ordagrant. Id:na är nycklarna för elevernas svar – byt dem aldrig.`,
    avsnitt }, null, 2) + '\n';
}

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **ord** i inledningen: fetstil (<strong>) som i källan; *ord*: vanlig text
const html = s => esc(s).replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+?)\*/g, '$1');

function elevbokHtml(a, eb) {
  const json = JSON.parse(fragorJson(a, eb));
  const inledning = eb.inledning.map(x => x.typ === 'p' ? `    <p>${html(x.text)}</p>`
    : `    <ul>\n${x.punkter.map(p => `      <li>${html(p)}</li>`).join('\n')}\n    </ul>`).join('\n');
  // varje del: startsidans avgränsare (.sektion-avgransare med ✦ och etiketten), plattformens .underdel för frågorna
  const delar = eb.delar.map((d, k) => `  <section class="underdel sektion-avgransare" data-underdel-id="${json.avsnitt[k].id}">
    <div class="litet-ornament" aria-hidden="true">✦</div>
    <h2 class="sektion-label">${d.resonera ? `Resonera – avsnitt ${a.romersk}` : `<span class="underdel-bokstav">${d.bokstav}</span> ${esc(d.titel)}`}</h2>
    <div class="elevbok-fragor">
      <p class="laddar-fragor">Laddar frågor …</p>
    </div>
  </section>`).join('\n');
  return `<!DOCTYPE html>
<html lang="sv">
<!-- Elevboken för avsnitt ${a.romersk}. ${a.titel}: plattformens elevbok (plattform/, ordagrant ur Fysikbok 0c26430, som är
     Geografibok cd9251d med prefixet som parameter – se bokskal/README.md, "Elevboken") med frågorna i data/fragor.json.
     SKRIVEN AV verktyg/md-till-delkapitel.js ur ${a.kallor}/${a.elevbok} – ändra inte här. Inledningen ordagrant
     överst, sedan delarna A–D (källans ${a.texter.map(t => t.nr).join('–')}) och sist Resonera. Fliken Elevboken och länken
     inifrån boken öppnar sidan inbäddad (?embed=1): då visas inte bannern. Svaren sparas under prefixet sam-elev-.
     PILOT (2026-12-03, v2 2026-12-04): js/elevbok-bok.js visar frågorna i läsbokens bokformat, uppslag med en fråga
     per blad och ✦ AI-hjälp vid frågan. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Elevboken – ${a.titel}</title>
<script>
  // Inbäddad (fliken och länken inifrån boken): bara frågorna – klassen sätts innan sidan ritas
  if (/[?&]embed=1(&|$)/.test(location.search)) document.documentElement.classList.add('inbaddad');
</script>
<link rel="stylesheet" href="../../bokskal/bok.css">
<link rel="stylesheet" href="../../plattform/css/elevbok.css">
<link rel="stylesheet" href="../../css/bok-samhalle.css">
<link rel="stylesheet" href="../../css/elevbok-bok.css">
</head>
<body>
<header class="hero-banner">
  <div class="hero-inner">
    <nav class="brodsmulor" aria-label="Brödsmulor">
      <a href="../../index.html">Samhällskunskap</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="../index.html">${a.kapitel}</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="index.html"><span class="nr">${a.del}</span>. ${a.titel}</a><span class="skiljare" aria-hidden="true">›</span>
      <span class="aktuell" aria-current="page">Elevboken</span>
    </nav>
    <span class="avsnitt-label">Avsnitt ${a.romersk}</span>
    <h1>Elevboken</h1>
    <p class="subtitel">— ${a.titel} —</p>
  </div>
</header>
<main class="sida elevbok-sida">
  <div id="elevdata-verktyg"></div>
  <section class="elevbok-inledning">
${inledning}
  </section>
${delar}
  <p class="footnote">© 2026 Joachim Björkman</p>
</main>
<script>
  // Plattformens parametrar. Samhällets prefix (sam-elev-), så att svaren inte blandas med geografins och fysikens på
  // samma ursprung (jb873.github.io). ?prova=prefix är grindens negativa prov: då används plattformens standard.
  window.ELEVBOK_PREFIX = /[?&]prova=prefix(&|$)/.test(location.search) ? 'geo-elev-' : 'sam-elev-';
  const AVSNITT_ID = '${json.avsnitt[0].id}';
  const DELKAPITEL_ID = '${a.delkapitelId}';
</script>
<script src="../../plattform/js/elevbok.js"></script>
<script src="../../plattform/js/avsnitt.js"></script>
<script src="../../plattform/js/egna-fragor.js" defer></script>
<script src="../../plattform/js/avsnitt-elevbok.js" defer></script>
<script src="../../plattform/js/elevdata-overforing.js" defer></script>
<!-- PILOT (Joachim 2026-12-03, v2 2026-12-04): elevboken i läsbokens bokformat, uppslag med en fråga per blad
     (js/elevbok-bok.js); motorn laddas för AI-återkopplingen (Bok.kopieraTillAI), den bygger ingen bok här -->
<script src="../../bokskal/bok.js" defer></script>
<script src="../../js/elevbok-bok.js" defer></script>
<script>
  // Spara mitt arbete / Ladda från fil: bara samhällets nycklar för det här avsnittet
  addEventListener('DOMContentLoaded', () => ElevdataOverforing.montera(document.getElementById('elevdata-verktyg'),
    { scope: 'kapitel', scopeId: DELKAPITEL_ID, amne: 'samhallskunskap' }));
</script>
</body>
</html>
`;
}

// Ordagrant: orden i boken, utan markeringarna, i samma följd som i källan
function provaOrdagrant(fil, kallord, innehall) {
  let d;
  global.Bok = { niva: (_, x) => { d = x; } };
  new Function(innehall)();
  const a = d.avsnitt[0];
  const bok = a.block.flatMap(b => b.punkter || (b.typ === 'lank' ? [] : [b.text])).flatMap(ord);
  if (bok.join(' ') !== kallord.join(' ')) {
    const k = bok.findIndex((w, i) => w !== kallord[i]);
    stopp(`${fil}: står inte ordagrant – första skillnaden vid ord ${k + 1}: boken "${bok.slice(k, k + 5).join(' ')}", källan "${kallord.slice(k, k + 5).join(' ')}"`);
  }
  if (/Bildförslag|Bildtext/.test(innehall)) stopp(`${fil}: en bildrad står i boken`);
}

const prova = process.argv.includes('--prova');
const skrivna = [];
for (const a of AVSNITT) {
  const ut = path.join(ROT, a.mapp), titlar = [], bilder = [];
  for (const text of a.texter) {
    let titel = null;
    for (const niva of NIVAER) {
      const version = (niva.id === 'standard' && text.standard) || niva.fil;
      const kalla = `${a.kallor}/${text.fil}-${version}.md`, t = lasText(path.join(ROT, kalla), niva, text.nr);
      if (titel && t.titel !== titel) stopp(`${kalla}: titeln "${t.titel}", på andra nivåer "${titel}"`);
      titel = titel || t.titel;
      t.bilder.forEach(b => bilder.push({ text: `${text.nr} ${niva.namn}`, rubrik: b.efter && b.efter.text, slag: b.slag, rad: b.text }));
      const innehall = skrivNiva(niva, text, t, kalla, a.kapitel), fil = path.join(ut, 'innehall', text.id, niva.id + '.js');
      provaOrdagrant(kalla, t.kallord, innehall);
      skrivna.push([fil, innehall]);
    }
    titlar.push(titel);
  }
  const eb = lasElevbok(path.join(ROT, a.kallor, a.elevbok), a, titlar);
  skrivna.push([path.join(ut, 'data', 'fragor.json'), fragorJson(a, eb)], [path.join(ut, 'elevbok.html'), elevbokHtml(a, eb)]);
  console.log(`${a.mapp}: texterna ${a.texter.map((t, k) => String.fromCharCode(65 + k) + ' ' + titlar[k]).join(', ')}`);
  console.log(`  elevboken: ${eb.delar.map(d => (d.resonera ? 'Resonera' : d.bokstav) + ' ' + d.fragor.length).join(', ')} frågor`);
  bilder.forEach(b => console.log(`  ${b.slag} (${b.text}, efter "${b.rubrik}"): ${b.rad}`));
}
if (fel.length) { fel.forEach(f => console.error('STOPP: ' + f)); process.exit(1); }
for (const [fil, innehall] of skrivna) {
  if (prova) { console.log('  (skulle skriva) ' + path.relative(ROT, fil).replace(/\\/g, '/')); continue; }
  fs.mkdirSync(path.dirname(fil), { recursive: true });
  fs.writeFileSync(fil, innehall);
  console.log('  skrev ' + path.relative(ROT, fil).replace(/\\/g, '/'));
}
