/* uppgifter-gemensamt.js – det som verktyg/md-till-uppgifter.js (Öva-boken, Del B) och verktyg/md-till-np.js
 * (Nationella prov-boken, Del A) delar, så att de två övningsböckerna byggs på samma sätt: texten ordagrant i motorns
 * märkning, skrivmodellen ur Del C, prompten ur kallor/ovningar/ai-mall.txt och spärren mot A-exemplen.
 * Inget här är ämnesspecifikt utom mallens plats och raden under kopiera-knappen. */
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.join(__dirname, '..');

const PLATSHALLARE = '[klistras in av eleven]';
const HJALP = 'Klistra in i skolans Google-AI i Classroom. Det du har skrivit i rutan följer med.';
const MALL = fs.readFileSync(path.join(ROT, 'kallor', 'ovningar', 'ai-mall.txt'), 'utf8').replace(/\r\n/g, '\n').trim();

// Felen samlas och skrivs ut på en gång; verktyget stoppar om något inte stämmer
const fel = [];
const kolla = (villkor, text) => { if (!villkor) fel.push(text); };
const stoppaVidFel = () => { if (fel.length) { console.error(fel.join('\n')); process.exit(1); } };

// Motorns märkning: **fet** blir *fet* (motorns enda markering), *kursiv* blir vanlig text. ren: utan märkning (prompten).
const stil = s => s.replace(/\*\*(.+?)\*\*/g, '\u0000$1\u0001').replace(/\*(.+?)\*/g, '$1').replace(/[\u0000\u0001]/g, '*').trim();
const ren = s => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').trim();
const celler = rad => rad.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
const tabellrader = text => text.split('\n').filter(r => /^\|/.test(r) && !/^\|[-\s|]+\|$/.test(r));

// En del av det samlade materialet, från en rubrik till nästa
const delAv = (md, fran, till) => { const a = md.indexOf(fran), b = md.indexOf(till, a + 1); kolla(a >= 0 && b > a, `hittar inte ${fran}`); return md.slice(a, b); };

/* Del C: skrivmodellen. Avsnitten "**Rubrik** (vad)" med punkter och underpunkter. Eleven ser Redogöra och Resonera,
 * inte bedömnings- och nivådelarna (Joachims beslut 6, 2026-11-23). */
function lasModell(delC) {
  const modell = [];
  for (const rad of delC.split('\n')) {
    const rubrik = rad.match(/^\*\*(.+?)\*\*\s*(\(.*\))?\s*$/);
    if (rubrik) { modell.push({ rubrik: rubrik[1], vad: rubrik[2] ? rubrik[2].slice(1, -1) : null, punkter: [] }); continue; }
    const p = rad.match(/^(\s*)- (.+)$/);
    if (p && modell.length) {
      const lista = modell[modell.length - 1].punkter;
      if (p[1].length) lista[lista.length - 1].under.push(p[2]); else lista.push({ text: p[2], under: [] });
    }
  }
  kolla(modell.length === 4 && /^Redogöra/.test(modell[0].rubrik) && /^Resonera/.test(modell[1].rubrik), 'Del C: väntade fyra avsnitt (Redogöra, Resonera, Koppling, Nivåerna)');
  return modell;
}
// Redogöra för en beskriv-uppgift, Redogöra och Resonera för en resonera-uppgift
const modellFor = (modell, elevdel) => /^Resonera /m.test(elevdel) ? modell.slice(0, 2) : modell.slice(0, 1);
const tillBok = delar => delar.map(d => ({ rubrik: d.rubrik, vad: d.vad,
  punkter: d.punkter.map(p => Object.assign({ text: stil(p.text) }, p.under.length ? { under: p.under.map(stil) } : {})) }));
const tillPrompt = delar => delar.map(d => [d.rubrik + (d.vad ? ` (${d.vad})` : ''),
  ...d.punkter.flatMap(p => [`- ${ren(p.text)}`, ...p.under.map(x => `  - ${ren(x)}`)])].join('\n')).join('\n\n');

/* En öppen uppgift: prompten är mallen ifylld med uppgiftens text, A-kriteriet och skrivmodellen (aldrig A-exemplet).
 * Uppslaget (väg 3, Joachims layout 2026-11-25, till: 'uppslag'): uppgiftstexten på en vänstersida och skrivmodellen
 * direkt efter, på högersidan bredvid – aldrig en tom sida emellan – och svarsrutan på nästa uppslag. */
function oppenUppgift(id, nr, uppgiftText, kriterium, delar) {
  const prompt = MALL.replace('[uppgiftens text]', () => uppgiftText).replace('[A-kriteriet]', () => kriterium).replace('[skrivmodellen]', () => tillPrompt(delar));
  kolla(!/\[(uppgiftens text|A-kriteriet|skrivmodellen|A-exemplet)\]/.test(prompt) && prompt.split(PLATSHALLARE).length === 2, `uppgift ${nr}: prompten blev inte ifylld`);
  return { typ: 'uppgift', id, slag: 'oppen', skrivmodell: tillBok(delar), prompt, platshallare: PLATSHALLARE, hjalp: HJALP,
    till: 'uppslag' };
}

// Facit för Ja/Nej står som ord i bedömningen, inte radnummer: varje nyckelord ska träffa precis en rad
function facitMedNycklar(nr, rader, nycklar) {
  kolla(nycklar, `uppgift ${nr}: inga nyckelord för facit`);
  if (nycklar) [['Ja', 0], ['Nej', 1]].forEach(([kol, v]) => nycklar[kol].forEach(ord => {
    const tr = rader.map((r, k) => r.text.includes(ord) ? k : -1).filter(k => k >= 0);
    kolla(tr.length === 1, `uppgift ${nr}: nyckelordet ”${ord}” träffar ${tr.length} rader`);
    if (tr.length === 1) rader[tr[0]].svar = v;
  }));
}

/* Uppgiftens källtexter och tabeller (Media, Joachims beslut 2026-11-25; motorn: slag 'citat' och 'tabell'). Ett stycke i
 * uppgiften är
 *   ett citat:  rader som börjar med ">" – varje rad ett stycke, rader i följd som börjar med "- " en lista, och en sista
 *               rad "Källa: …" källraden. En fetstilt rad direkt före ("**Text 1**") är citatets rubrik.
 *   en tabell:  en markdowntabell utan kryssrutor (☐). Ett stycke direkt före som börjar med en fetstilt rad ("**Tabell 1**",
 *               "**Källa 2**") är tabellens rubrik och text, och ett stycke direkt efter som är en rad "Källa: …" dess källrad.
 * En tabell med kryssrutor är ett kolumn-kryss (verktygen). lasStimulus(stycken, i, …) läser stimulus som börjar i stycke i
 * och svarar med blocket, texten till prompten och antalet stycken det tog – eller null. "> **Försök att:**" är ingen
 * källtext (Öva-bokens ruta). */
const raderAv = s => s.split('\n').map(x => x.trim());
const fetRad = x => /^\*\*[^*]+\*\*$/.test(x);
const arTabell = s => raderAv(s).every(x => /^\|/.test(x));
const arKryssTabell = s => arTabell(s) && /☐/.test(s);
const arStimTabell = s => arTabell(s) && !/☐/.test(s);
const citatRader = s => { const r = raderAv(s); return fetRad(r[0]) && r.length > 1 ? r.slice(1) : r; };
const arCitat = s => citatRader(s).every(x => /^>/.test(x)) && !/^>\s*\*\*Försök att:\*\*/.test(citatRader(s)[0]);
const listText = x => Array.isArray(x) ? x.map(p => `- ${ren(p)}`).join('\n') : ren(x);
function lasStimulus(stycken, i, id, raknare) {
  const s = stycken[i], nytt = (slag, k = ++raknare[slag]) => `${id}-${slag}${k > 1 ? k : ''}`;
  if (arCitat(s)) {
    const r = raderAv(s), rubrik = fetRad(r[0]) && r.length > 1 ? r[0].slice(2, -2) : null, st = [];
    for (const x of citatRader(s).map(y => y.replace(/^>\s?/, '').trim()).filter(Boolean)) {
      if (/^- /.test(x)) { if (Array.isArray(st[st.length - 1])) st[st.length - 1].push(x.slice(2)); else st.push([x.slice(2)]); }
      else st.push(x);
    }
    const kalla = st.length > 1 && typeof st[st.length - 1] === 'string' && /^Källa: /.test(st[st.length - 1]) ? st.pop() : null;
    kolla(st.length, `${id}: ett citat utan text`);
    return { steg: 1, block: Object.assign({ typ: 'uppgift', id: nytt('citat'), slag: 'citat' }, rubrik ? { rubrik: stil(rubrik) } : {},
      { rader: st.map(x => Array.isArray(x) ? x.map(stil) : stil(x)) }, kalla ? { kalla: stil(kalla) } : {}),
      prompt: [].concat(rubrik ? [ren(rubrik)] : [], st.map(listText), kalla ? [ren(kalla)] : []).join('\n') };
  }
  const fore = !arTabell(s) && fetRad(raderAv(s)[0]) && stycken[i + 1] && arStimTabell(stycken[i + 1]);
  if (!fore && !arStimTabell(s)) return null;
  const t = fore ? i + 1 : i, rader = tabellrader(stycken[t]).map(celler);
  const efter = stycken[t + 1] && raderAv(stycken[t + 1]).length === 1 && /^Källa: /.test(stycken[t + 1].trim()) ? stycken[t + 1].trim() : null;
  const huvud = fore ? raderAv(s) : [], rubrik = huvud.length ? huvud[0].slice(2, -2) : null, text = huvud.slice(1);
  kolla(rader.length > 1 && rader.every(x => x.length === rader[0].length), `${id}: tabellens rader har olika många celler`);
  return { steg: t - i + 1 + (efter ? 1 : 0),
    block: Object.assign({ typ: 'uppgift', id: nytt('tabell'), slag: 'tabell' }, rubrik ? { rubrik: stil(rubrik) } : {},
      text.length ? { text: text.map(stil) } : {}, { rubriker: rader[0].map(stil), rader: rader.slice(1).map(x => x.map(stil)) },
      efter ? { kalla: stil(efter) } : {}),
    prompt: [].concat(rubrik ? [ren(rubrik)] : [], text.map(ren), rader.map(x => x.map(ren).join(' | ')), efter ? [ren(efter)] : []).join('\n') };
}

/* Flervalet (NP 2018 A3, Joachims beslut 2026-11-25): ett stycke "a) Begrepp" med alternativen som punkter under. Facit:
 * "- a) <alternativet>" eller "- a) Begrepp: <alternativet>" – svaret är det alternativ som facitraden är eller slutar med
 * (precis ett). Facitraderna står efter "**Facit" eller "**Rätta svar". */
/* Livskunskap (2026-11-29): etiketten kan vara fetstilt ("**a)** En anställning … kallas…"), en siffra ("**1.** Om en
 * person …", facit "- 1. <alternativet>") och alternativen kan ha en kryssruta ("- ☐ provanställning"); rutan förs inte
 * in. Flervalet med alternativen på samma rad ("a) … betalas av... 15-åringen själv; EU; kommunen", NP 2018 B10, där
 * alternativen står i spalter i provet): frågan till och med den första "..." eller "…", alternativen åtskilda av "; "
 * (arFlervalRad, flervalRadPaRad). */
const ETIKETT = /^(?:\*\*)?([a-z]|\d+)([).])(?:\*\*)? (.+)$/;
const alternativ = x => x.replace(/^- (☐ )?/, '');
const arFlerval = s => { const r = raderAv(s); return ETIKETT.test(r[0]) && r.length > 2 && r.slice(1).every(x => /^- /.test(x)); };
function flervalRad(s) {
  const r = raderAv(s), m = r[0].match(ETIKETT);
  return { etikett: m[1] + m[2], text: stil(m[3]), alternativ: r.slice(1).map(x => stil(alternativ(x))), nyckel: m[1], skilje: m[2], kallrader: r.slice(1).map(alternativ) };
}
// (VI, 2026-11-29: frågan kan också sluta med ":" – "a) Pil 1 står för: Avgifter/skatt; Bidrag; …", 2016 A1 – och raden
// kan vara numrerad, "1. Om inkomstskatten sänks kan det leda till… fler jobb …; …", 2017 A8. En rad utan fråga är en
// grupp att välja ur, "a) Disponibel inkomst; Hushållsekonomi; Nettolön; Proposition", 2016 B10: texten är tom.)
const PA_RAD = /^(?:([a-z])\)|(\d+)\.) (.+?(?:\.\.\.|…|:)) (.+; .+)$/;
const GRUPP = /^(?:([a-z])\)|(\d+)\.) ([^;]+(?:; [^;]+)+)$/;
const arFlervalRad = x => PA_RAD.test(x) || GRUPP.test(x);
function flervalRadPaRad(x) {
  const m = x.match(PA_RAD), g = m ? null : x.match(GRUPP), r = m || g;
  const alt = (m ? m[4] : g[3]).split('; ').map(a => a.trim()), nyckel = r[1] || r[2], skilje = r[1] ? ')' : '.';
  return { etikett: nyckel + skilje, text: m ? stil(m[3]) : '', alternativ: alt.map(stil), nyckel, skilje, kallrader: alt };
}
function flervalRader(nr, fler, bedom) {
  const fi = bedom.search(/\*\*(Facit|Rätta svar)/);
  kolla(fi >= 0, `uppgift ${nr}: inget facit`);
  // (numrerat facit kan stå utan "- ": "1. ökad konsumtion", 2017 A8)
  const facitrader = fi >= 0 ? bedom.slice(fi).split('\n').filter(x => /^- ([a-z]\)|\d+\.) |^\d+\. /.test(x)).map(x => x.replace(/^- /, '')) : [];
  kolla(facitrader.length === fler.length, `uppgift ${nr}: ${fler.length} rader men ${facitrader.length} facitrader`);
  return fler.map(r => {
    const f = facitrader.find(x => x.startsWith(`${r.nyckel}${r.skilje} `)), rest = f ? f.slice(r.nyckel.length + 2) : null;
    const tr = f ? r.kallrader.map((a, i) => rest === a || f.endsWith(': ' + a) ? i : -1).filter(i => i >= 0) : [];
    kolla(tr.length === 1, `uppgift ${nr}: rad ${r.etikett} – facit träffar ${tr.length} alternativ`);
    return { etikett: r.etikett, text: r.text, alternativ: r.alternativ, svar: tr.length === 1 ? tr[0] : -1 };
  });
}

// Inget som citeras i en bedömningsanvisning (A-exemplen och andra exempelsvar, t.ex. 2016 B9:s "Exempel på förklaring
// med förtydligande") får stå i boken: ingen citerad rad (de första 40 tecknen)
function citatSparr(bedomningar, ut) {
  bedomningar.forEach(b => b.split('\n').filter(r => /^>/.test(r)).map(r => r.replace(/^>\s?/, '').trim()).filter(r => r.length > 30)
    .forEach(r => kolla(!ut.includes(r.slice(0, 40)), `ett citat ur bedömningen står i boken: ”${r.slice(0, 40)}…”`)));
}

// A-exemplen får aldrig följa med: ingen rad ur ett A-exempel i källan (de första 40 tecknen) får stå i boken
function aExempelSparr(exempel, ut, vantat) {
  exempel.forEach((ex, k) => ex.split('\n').map(r => r.replace(/^>\s?/, '').trim()).filter(r => r.length > 30)
    .forEach(r => kolla(!ut.includes(r.slice(0, 40)), `A-exempel ${k + 1} står i boken: ”${r.slice(0, 40)}…”`)));
  kolla(exempel.length === vantat, `väntade ${vantat} A-exempel i källan (för kontrollen), fick ${exempel.length}`);
}

function skrivBok(ut, huvud, avsnitt) {
  const json = JSON.stringify({ avsnitt }, null, 1);
  return { json, skriv: () => fs.writeFileSync(ut, `${huvud}\nBok.niva('repetitionsbok', ${json});\n`) };
}

// Skrivmodellen (Del C ur Joachims samlade material, ordagrant): samma för alla teman och båda böckerna
const SKRIVMODELL = fs.readFileSync(path.join(ROT, 'kallor', 'ovningar', 'skrivmodell.md'), 'utf8').replace(/\r\n/g, '\n');

module.exports = { ROT, PLATSHALLARE, HJALP, MALL, SKRIVMODELL, fel, kolla, stoppaVidFel, stil, ren, celler, tabellrader, delAv,
  lasModell, modellFor, tillBok, tillPrompt, oppenUppgift, facitMedNycklar, aExempelSparr, skrivBok,
  arTabell, arKryssTabell, arStimTabell, arCitat, lasStimulus, arFlerval, flervalRad, arFlervalRad, flervalRadPaRad, flervalRader, citatSparr };
