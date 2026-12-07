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
// Bilderna (Joachim 2026-12-05): avsnittets bildlista (bildlista: i AVSNITT, ordagrant i kallor/<kapitel>/) ger en bild
// per text – "## A Titel" med **Filnamn:**, **Placering:** (rubriken i Standard och i Enkel, i den ordningen, inom
// citattecken; eller en rubrik och "(Standard och Enkel)" i raden), **Bildtext:** och **Titta efter (Enkel):** med
// punkterna. Bilden står efter det sista stycket under rubriken, i Standard och Enkel (Fördjupningens bilder görs
// senare); säger placeringen "efter det första stycket" står den efter det första, och stycke: { <nivå>: nr } i bilder:
// i AVSNITT sätter stycket för en nivå (avsnitt III, B i Enkel: Joachim 2026-12-05). Blocktypen bild: {fil: 'bilder/<fil>', bredd, hojd (ur filen), beskrivning, bildtext}; i Enkel också guide: punkterna under Titta efter, som motorn ritar överst i
// bildblocket (Joachim 2026-12-05, beslut 1: guiden är en del av bildblocket, ingen egen ruta före).
// Bildlistan har ingen beskrivning (alt-text): den står i bilder: i AVSNITT. bilder: kan också byta filnamnet.
//
// Djupdykningarna (Joachim 2026-12-06): djupdykningar: i AVSNITT, två per avsnitt, ur kallor/djupdykningar/ – se
// lasDjupdykning nedan. Listan i avsnittets delkapitel.js skrivs för hand och prövas mot AVSNITT.
//
// kapitel: är källornas namn på kapitlet (metadataraden "Kapitel: …", prövas mot källan); kapitelnamn: är namnet som
// eleven ser, i elevbokens brödsmula (Joachim 2026-12-06: II Styrelseskick: demokrati och diktatur, IV Stat, region,
// kommun och EU).
//
// Verktyget prövar till sist att varje text står ordagrant i boken (orden i följd, utan markeringarna) och att inget
// "Bildförslag"/"Bildtext" står där, och stoppar annars.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');

const AVSNITT = [
  { mapp: 'demokrati/demokrati-och-diktatur', kallor: 'kallor/demokrati', del: 1, romersk: 'I',
    delkapitelId: 'sam-demokrati-demokrati-och-diktatur', titel: 'Demokrati och diktatur', kapitel: 'Demokrati', kapitelnamn: 'Styrelseskick: demokrati och diktatur',
    elevbok: 'elevbok-demokrati-v3.md', fragaPrefix: 'q_d1',
    djupdykningar: [
      { id: 'weimarrepubliken', avsnitt: ['nederlaget', 'kriserna', 'forfattningen', 'hitler', 'fullmaktslagen', 'forsvarsbar-demokrati'] },
      { id: 'nordkorea', avsnitt: ['delningen', 'familjen', 'informationen', 'songbun', 'ekonomin', 'flykten'] }
    ],
    texter: [
      { id: 'demokratins-kannetecken', fil: 'demokrati-1-1-demokratins-kannetecken', nr: '1.1' },
      { id: 'sa-skyddas-demokratin', fil: 'demokrati-1-2-sa-skyddas-demokratin', nr: '1.2' },
      { id: 'diktaturens-kannetecken', fil: 'demokrati-1-3-diktaturens-kannetecken', nr: '1.3' },
      { id: 'livet-utan-fri-och-rattigheter', fil: 'demokrati-1-4-livet-utan-fri-och-rattigheter', nr: '1.4' }
    ] },
  // Avsnitt II (Joachim 2026-12-02): Standard är v2 i 2.1 och 2.2 och v3 i 2.3 och 2.4 ("inga andra"); elevboken v4,
  // vars delkapitel 1 är detsamma som v3:s (avsnitt I byggs fortfarande ur v3).
  { mapp: 'demokrati/folkstyre-och-paverkan', kallor: 'kallor/demokrati', del: 2, romersk: 'II',
    delkapitelId: 'sam-demokrati-folkstyre-och-paverkan', titel: 'Folkstyre och påverkan', kapitel: 'Demokrati', kapitelnamn: 'Styrelseskick: demokrati och diktatur',
    elevbok: 'elevbok-demokrati-v4.md', fragaPrefix: 'q_d2',
    djupdykningar: [
      { id: 'rosa-parks', version: 'v3', avsnitt: ['segregationen', 'rosa-parks', 'bojkotten', 'domstolen', 'civil-olydnad', 'exemplet'] },   // v3 (Joachim 2026-12-06): rättade rubriker, stycket delat
      { id: 'schweiz', avsnitt: ['skillnader', 'tre-satt', 'ja-och-nej', 'kvinnornas-rostratt', 'for-och-nackdelar', 'sverige'] }
    ],
    texter: [
      { id: 'demokratins-ideer-och-framvaxt', fil: 'demokrati-2-1-demokratins-ideer-och-framvaxt', nr: '2.1', standard: 'v2' },
      { id: 'direkt-och-representativ-demokrati', fil: 'demokrati-2-2-direkt-och-representativ-demokrati', nr: '2.2', standard: 'v2' },
      { id: 'ideologier-och-partier', fil: 'demokrati-2-3-ideologier-och-partier', nr: '2.3' },
      { id: 'att-paverka-mellan-valen', fil: 'demokrati-2-4-att-paverka-mellan-valen', nr: '2.4' }
    ] },
  // Kapitlet Beslutsfattande, avsnitt I (arbetsorder 2026-12-03), byggt som Demokrati: Standard är v2 i alla fyra
  // texterna; elevboken v4, delkapitel 1. Text-id är källfilens namn, som i Demokrati.
  { mapp: 'beslutsfattande/sveriges-styrelseskick', kallor: 'kallor/beslutsfattande', del: 1, romersk: 'I',
    delkapitelId: 'sam-beslutsfattande-sveriges-styrelseskick', titel: 'Sveriges styrelseskick', kapitel: 'Beslutsfattande', kapitelnamn: 'Stat, region, kommun och EU',
    elevbok: 'elevbok-beslutsfattande-v4.md', fragaPrefix: 'q_b1',
    djupdykningar: [
      { id: 'regeringsbildningen-2018', avsnitt: ['valresultatet', 'talmannen', 'tva-nej', 'budgeten', 'januariavtalet', 'vad-den-visade'] },
      { id: 'watergate', avsnitt: ['inbrottet', 'journalisterna', 'senaten', 'banden', 'bevisen', 'maktdelningen'] }
    ],
    // Bilderna (Joachim 2026-12-05): bildlistan ordagrant; C heter lagstiftningsprocessen.webp (Joachims beslut 3, som
    // i Hämtade filer, inte fran-forslag-till-lag.webp som i listan). Beskrivningarna (alt-texten) är Codes, preliminära:
    // bildlistan har ingen (CLAUDE.md, Obeslutat).
    bildlista: 'bildlista-beslutsfattande-avsnitt1.md',
    bilder: {
      A: { beskrivning: 'Modell i fyra rutor uppifrån och ned: Folket väljer riksdagen. Riksdagen, den lagstiftande makten, godkänner statsministern och kan avsätta regeringen, och en pil i en båge visar att riksdagen kontrollerar regeringen. Regeringen, den verkställande makten, styr myndigheterna. Till höger, avskild med en lodrät linje, står Domstolarna, den dömande makten, som dömer självständigt.' },
      B: { beskrivning: 'Riksdagsdiagram: en halvcirkel med 349 prickar, en per mandat. Från vänster Vänsterpartiet 30, Socialdemokraterna 99, Miljöpartiet 22 och Centerpartiet 25, tillsammans 176, och Liberalerna 19, Kristdemokraterna 22, Moderaterna 70 och Sverigedemokraterna 62, tillsammans 173. En streckad linje i mitten markerar majoriteten, 175.' },
      C: { fil: 'lagstiftningsprocessen.webp', beskrivning: 'Illustration av en slingrande stig med sex stationer från vänster till höger: Utredning, där några personer undersöker en fråga vid ett bord; Remiss, där dokument skickas till en kommun, en myndighet och en förening; Proposition, ett dokument med sigill vid en stor stenbyggnad; Utskott, ett mötesrum med politiker runt ett bord; Beslut i kammaren, en plenisal med talmannens klubba; och Lagen gäller, en skolgård med elever som bär läroböcker.' },
      D: { beskrivning: 'Stapeldiagram över statsministeromröstningen den 30 november 2026: ja 127, nej 158 och avstod 63. En streckad lodrät linje vid 175 visar hur många nej som behövs för att stoppa förslaget, och nej-stapeln slutar före linjen. Under staplarna: 1 ledamot var frånvarande, totalt 349.' }
    },
    texter: [
      { id: 'demokratier-kan-styras', fil: 'beslutsfattande-1-1-demokratier-kan-styras', nr: '1.1', standard: 'v2' },
      { id: 'riksdagen-och-valen', fil: 'beslutsfattande-1-2-riksdagen-och-valen', nr: '1.2', standard: 'v2' },
      { id: 'fran-forslag-till-beslut', fil: 'beslutsfattande-1-3-fran-forslag-till-beslut', nr: '1.3', standard: 'v2' },
      { id: 'regeringen-och-myndigheterna', fil: 'beslutsfattande-1-4-regeringen-och-myndigheterna', nr: '1.4', standard: 'v2' }
    ] },
  // Avsnitt II (arbetsorder 2026-12-05), byggt som avsnitt I: Standard är v2 i alla fyra texterna; elevboken v5,
  // delkapitel 2 (avsnitt I byggs fortfarande ur v4). Bildlistan v2 ordagrant; filnamnen som i listan.
  { mapp: 'beslutsfattande/kommun-och-region', kallor: 'kallor/beslutsfattande', del: 2, romersk: 'II',
    delkapitelId: 'sam-beslutsfattande-kommun-och-region', titel: 'Kommun och region', kapitel: 'Beslutsfattande', kapitelnamn: 'Stat, region, kommun och EU',
    elevbok: 'elevbok-beslutsfattande-v5.md', fragaPrefix: 'q_b2',
    djupdykningar: [
      { id: 'skolan-som-skulle-laggas-ned', avsnitt: ['ekonomin', 'protesterna', 'politikerna', 'folkomrostningen', 'beslutet', 'lokala-demokratin'] },
      { id: 'gotland', avsnitt: ['historien', 'dubbla-uppdrag', 'samarbetet', 'utmaningar', 'staten', 'modellen'] }
    ],
    bildlista: 'bildlista-beslutsfattande-avsnitt2-v2.md',
    bilder: {
      A: { beskrivning: 'Infografik med rubriken "Vem ansvarar för vad?" i tre kolumner. Kommunen: invånarna väljer politikerna; en skola, ett bibliotek och en brandbil; skola och förskola, äldreomsorg och socialtjänst, vatten, sopor och räddningstjänst. Regionen: invånarna väljer politikerna; en vårdcentral, en buss vid en hållplats och ett sjukhus; sjukvård, kollektivtrafik och regional utveckling. Länsstyrelsen: regeringen utser landshövdingen; en äldre stenbyggnad med en flagga; arbetar åt staten och ser till att statens beslut följs. Nederst: Kommunen och regionen styrs av invånarnas egna politiker, men inom ramar som riksdagen sätter.' },
      B: { beskrivning: 'Liggande stapel som föreställer 100 kronor i lön: 21 kronor till kommunen, 11 kronor till regionen och 68 kronor kvar av lönen. Under stapeln: kommunal- och regionskatt, ungefär 32 kronor av 100. Till höger, avskilt: kommunen får också pengar från avgifter, till exempel för förskola, vatten och sophämtning, och statsbidrag från staten.' },
      C: { beskrivning: 'Modell uppifrån och ned: Invånarna väljer kommunfullmäktige, som motsvarar riksdagen. Fullmäktige utser kommunstyrelsen, som motsvarar regeringen, och nämnderna, som motsvarar utskott och departement. En linje mellan dem visar att kommunstyrelsen leder och samordnar. En streckad linje skiljer politikerna, som är valda, från tjänstemännen i förvaltningarna, som är anställda. Till höger om fullmäktige står revisorerna, som granskar.' },
      D: { beskrivning: 'Kollage i fyra rutor. Lämna ett förslag: en tonåring skriver i mobilen vid köksbordet, och genom fönstret syns en mörk cykelväg. Tycka till före beslutet: invånare i olika åldrar sätter lappar på en karta över en park medan en kommunanställd lyssnar. Rösta i en fråga: en person lägger en valsedel i en urna i en röstlokal. Väcka debatt: en journalist intervjuar två unga utanför en fritidsgård. Nederst: Mellan valen kan alla påverka – även du.' }
    },
    texter: [
      { id: 'kommuner-och-regioner', fil: 'beslutsfattande-2-1-kommuner-och-regioner', nr: '2.1', standard: 'v2' },
      { id: 'kommunens-pengar', fil: 'beslutsfattande-2-2-kommunens-pengar', nr: '2.2', standard: 'v2' },
      { id: 'sa-styrs-en-kommun', fil: 'beslutsfattande-2-3-sa-styrs-en-kommun', nr: '2.3', standard: 'v2' },
      { id: 'att-paverka-lokalt', fil: 'beslutsfattande-2-4-att-paverka-lokalt', nr: '2.4', standard: 'v2' }
    ] },
  { mapp: 'beslutsfattande/eu', kallor: 'kallor/beslutsfattande', del: 3, romersk: 'III',
    delkapitelId: 'sam-beslutsfattande-eu', titel: 'EU', kapitel: 'Beslutsfattande', kapitelnamn: 'Stat, region, kommun och EU',
    elevbok: 'elevbok-beslutsfattande-v6.md', fragaPrefix: 'q_b3',
    djupdykningar: [
      { id: 'brexit', avsnitt: ['tveksam-medlem', 'kampanjen', 'splittrat', 'uttradet', 'parlamentet', 'foljderna'] },
      { id: 'greklandskrisen', avsnitt: ['billiga-lan', 'skulderna', 'nodlanen', 'euron', 'folkomrostningen', 'lardomar'] }
    ],
    bildlista: 'bildlista-beslutsfattande-avsnitt3.md',
    bilder: {
      A: { beskrivning: 'Karta över Europa med rubriken "Så har EU vuxit". EU-länderna står i fyra toner efter när de gick med: 1957 Belgien, Frankrike, Italien, Luxemburg, Nederländerna och Tyskland; 1973–1986 Danmark, Irland, Grekland, Spanien och Portugal; 1995 Sverige, Finland och Österrike; 2004–2013 Estland, Lettland, Litauen, Polen, Tjeckien, Slovakien, Ungern, Slovenien, Cypern, Malta, Bulgarien, Rumänien och Kroatien. Sverige är markerat med texten "Sverige 1995". Storbritannien är streckat med texten "Lämnade 2020", och Ukraina är streckat med texten "Kandidatland". Övriga länder är grå.' },
      // B i Enkel: efter stycket om kapital och personer (det tredje), före stycket om tullunionen (Joachim 2026-12-05)
      B: { stycke: { enkel: 3 },
        beskrivning: 'Realistisk illustration: en tonåring sitter vid fönstret i ett tåg som kör över Öresundsbron, med havet och kusten i bakgrunden. Ingen gränskontroll syns. Ovanför tonåringen en tankebubbla med fyra bilder: ett paket vid en dörr, "Varor"; en mekaniker som lagar en cykel, "Tjänster"; en mobil som visar en överföring mellan två banker, "Pengar"; och en ung person med ryggsäck framför en universitetsbyggnad, "Personer".' },
      C: { beskrivning: 'Modell: Kommissionen, som arbetar för hela EU, föreslår lagar. Pilar går ned till Europaparlamentet, som väljs av medborgarna, och Ministerrådet, med ministrar från ländernas regeringar. En dubbelpil mellan dem: de förhandlar. Från båda går en pil ned till en ny EU-lag, som är antingen en förordning, som gäller direkt, eller ett direktiv, som varje land inför i sina lagar. Vid sidan: Europeiska rådet drar upp riktningen, och EU-domstolen dömer i tvister.' },
      D: { beskrivning: 'Infografik med rubriken "Vad tycker man om EU?" i två halvor. Förespråkare menar: fred mellan gamla fiender (två unga skakar hand), lättare att handla (en lastbil vid en öppen gräns) och gemensamma problem löses tillsammans (unga planterar ett träd). Kritiker menar: besluten fattas långt bort (en ung person ser mot en stor byggnad långt borta), för många detaljerade regler (en företagare bland höga travar av pärmar) och länderna har lämnat över för mycket makt (en våg där ett hus väger lättare än en stor byggnad). Nederst: Kärnan: Hur mycket ska EU bestämma, och vad ska varje land bestämma själv?' }
    },
    texter: [
      { id: 'eus-framvaxt', fil: 'beslutsfattande-3-1-eus-framvaxt', nr: '3.1', standard: 'v2' },
      { id: 'overstatligt-och-inre-marknaden', fil: 'beslutsfattande-3-2-overstatligt-och-inre-marknaden', nr: '3.2', standard: 'v2' },
      { id: 'eus-institutioner-och-lagar', fil: 'beslutsfattande-3-3-eus-institutioner-och-lagar', nr: '3.3', standard: 'v2' },
      { id: 'att-paverka-eu', fil: 'beslutsfattande-3-4-att-paverka-eu', nr: '3.4', standard: 'v2' }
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

// Bildlistan → { A: {filnamn, standard, enkel, bildtext, titta: [punkter]}, … } (A–D i textens ordning)
function lasBildlista(fil, a, titlar) {
  const namn = path.basename(fil), rader = las(fil).split('\n'), ut = {};
  let akt = null, titta = false;
  for (const r of rader) {
    const t = r.trim();
    let m;
    if ((m = t.match(/^## ([A-Z]) (.+)$/))) {
      const k = m[1].charCodeAt(0) - 65;
      if (titlar[k] !== m[2].trim()) stopp(`${namn}: "## ${m[1]} ${m[2]}" – text ${m[1]} heter "${titlar[k]}"`);
      akt = ut[m[1]] = { titta: [] }; titta = false; continue;
    }
    if (!akt) continue;
    if (/^(##|---)/.test(t)) { titta = false; continue; }
    if ((m = t.match(/^\*\*Filnamn:\*\* `([^`]+)`$/))) { akt.filnamn = m[1]; continue; }
    if ((m = t.match(/^\*\*Placering:\*\* (.+)$/))) {
      const citat = [...m[1].matchAll(/"([^"]+)"/g)].map(x => x[1]);
      // en rubrik för båda nivåerna: "…" … (Standard och Enkel) (bildlistan avsnitt 2)
      if (citat.length === 1 && /\(Standard och Enkel\)/.test(m[1])) citat.push(citat[0]);
      if (citat.length !== 2) stopp(`${namn}: Placering i ${Object.keys(ut).pop()} har ${citat.length} rubriker inom citattecken, inte två (Standard, Enkel)`);
      [akt.standard, akt.enkel] = citat; akt.forsta = /efter det första stycket/.test(m[1]); continue;
    }
    if ((m = t.match(/^\*\*Bildtext:\*\* (.+)$/))) { akt.bildtext = m[1].trim(); continue; }
    if (/^\*\*Titta efter \(Enkel\):\*\*$/.test(t)) { titta = true; continue; }
    if (titta && (m = t.match(/^- (.+)$/))) { akt.titta.push(m[1].trim()); continue; }
    if (t) titta = false;
  }
  for (const [k, b] of Object.entries(ut)) {
    for (const f of ['filnamn', 'standard', 'enkel', 'bildtext']) if (!b[f]) stopp(`${namn}: ${k} saknar ${f}`);
    if (!b.titta.length) stopp(`${namn}: ${k} saknar Titta efter`);
  }
  return ut;
}
// Bildens mått ur filen: svg – viewBox; webp – VP8/VP8L/VP8X-huvudet
function bildMatt(fil) {
  const d = fs.readFileSync(fil);
  if (/\.svg$/i.test(fil)) {
    const m = d.toString('utf8').match(/viewBox="\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)"/);
    if (m) return [+m[1], +m[2]];
  } else if (d.toString('ascii', 0, 4) === 'RIFF' && d.toString('ascii', 8, 12) === 'WEBP') {
    const typ = d.toString('ascii', 12, 16);
    if (typ === 'VP8 ') return [d.readUInt16LE(26) & 0x3fff, d.readUInt16LE(28) & 0x3fff];
    if (typ === 'VP8L') { const b = d.readUInt32LE(21); return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1]; }
    if (typ === 'VP8X') return [1 + d.readUIntLE(24, 3), 1 + d.readUIntLE(27, 3)];
  }
  stopp(`${path.relative(ROT, fil)}: bildens mått går inte att läsa`);
  return [0, 0];
}
// Bilden efter det sista stycket under rubriken, eller efter stycke nr (1 = det första) när bildlistan eller AVSNITT
// säger det (avsnitt III: "efter det första stycket" i C; stycket om kapital och personer i B, Enkel)
function placeraBild(t, kalla, rubrik, nya, nr) {
  const i = t.block.findIndex(b => b.typ === 'rubrik' && b.text === rubrik);
  if (i < 0) { stopp(`${kalla}: bildlistans rubrik "${rubrik}" finns inte i texten`); return; }
  let j = i + 1;
  while (j < t.block.length && t.block[j].typ === 'text') j++;
  if (j === i + 1) { stopp(`${kalla}: inget stycke under "${rubrik}"`); return; }
  if (nr) {
    if (nr > j - i - 1) { stopp(`${kalla}: bilden ska stå efter stycke ${nr} under "${rubrik}", som har ${j - i - 1}`); return; }
    j = i + 1 + nr;
  }
  t.block.splice(j, 0, ...nya);
}
const blockJs = x => x.typ === 'bild'
  ? `{ typ: 'bild', fil: ${q(x.fil)}, bredd: ${x.bredd}, hojd: ${x.hojd},\n          beskrivning: ${q(x.beskrivning)},\n          bildtext: ${q(x.bildtext)}` +
    (x.guide ? `,\n          guide: [\n${x.guide.map(p => '            ' + q(p)).join(',\n')}\n          ]` : '') + ' }'
  : `{ typ: '${x.typ}', text: ${q(x.text)} }`;

function skrivNiva(niva, text, t, kalla, kapitel) {
  const b = [`{ typ: 'ruta', rubrik: '🎯 Kärnpunkter', punkter: [\n${t.karnpunkter.map(p => '          ' + q(p)).join(',\n')}\n        ] }`,
    ...t.block.map(blockJs),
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
      <a href="../index.html">${a.kapitelnamn}</a><span class="skiljare" aria-hidden="true">›</span>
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
  const bok = a.block.filter(b => b.typ !== 'bild').flatMap(b => b.punkter || (b.typ === 'lank' ? [] : [b.text])).flatMap(ord);
  if (bok.join(' ') !== kallord.join(' ')) {
    const k = bok.findIndex((w, i) => w !== kallord[i]);
    stopp(`${fil}: står inte ordagrant – första skillnaden vid ord ${k + 1}: boken "${bok.slice(k, k + 5).join(' ')}", källan "${kallord.slice(k, k + 5).join(' ')}"`);
  }
  if (/Bildförslag|Bildtext/.test(innehall)) stopp(`${fil}: en bildrad står i boken`);
}

// En djupdykning (Joachim 2026-12-06): kallor/djupdykningar/djupdykning-<kapitel>-<del>-<id>-v2.md (eller version: i
// AVSNITT; Rosa Parks v3, v2 i kallor/original/), ordagrant →
// <avsnitt>/innehall/djupdykningar/<id>.js, Bok.niva('djupdykning', …) som Fysiks djupdykningar.
//   # Djupdykning: Titel           bokens titel (kortets titel i delkapitel.js, som prövas mot den)
//   Kapitel: / Avsnitt: / Nivå:    metadata – står inte i boken (prövas mot avsnittet)
//   ## Inledning                   avsnittet Inledning, onumrerat
//   ## N. Titel                    ett avsnitt (motorn numrerar: siffran står inte i titeln), N = 1, 2 … i följd
//   ### Påstående                  påståenderubriken (rubrik); ett stycke ett textblock; **ord** som i texterna
// Allt annat stoppar verktyget. Avsnittens id står i djupdykningar: i AVSNITT – nycklar för läsplatsen, byt dem aldrig.
function lasDjupdykning(a, D) {
  const kalla = `kallor/djupdykningar/djupdykning-${path.basename(a.kallor)}-${a.del}-${D.id}-${D.version || 'v2'}.md`, namn = path.basename(kalla);
  if (!fs.existsSync(path.join(ROT, kalla))) { stopp(`${kalla} finns inte`); return null; }
  let titel = null, stycke = [];
  const meta = {}, avs = [], kallord = [];
  const slutStycke = () => {
    if (!stycke.length) return;
    if (!avs.length) stopp(`${namn}: text före ## Inledning`);
    else { const t = stycke.join(' '); avs[avs.length - 1].block.push({ typ: 'text', text: inline(t) }); kallord.push(...ord(t)); }
    stycke = [];
  };
  for (const r of las(path.join(ROT, kalla)).split('\n')) {
    const t = r.trim();
    let m;
    if (!t) { slutStycke(); continue; }
    if ((m = t.match(/^# Djupdykning: (.+)$/))) { if (titel) stopp(`${namn}: två titlar`); titel = m[1].trim(); continue; }
    if (!titel) { stopp(`${namn}: "${t.slice(0, 50)}" före titeln`); continue; }
    if (!avs.length && (m = t.match(/^(Kapitel|Avsnitt|Nivå): (.+)$/))) { meta[m[1]] = m[2].trim(); continue; }
    if (/^## Inledning$/.test(t)) {
      slutStycke();
      if (avs.length) stopp(`${namn}: ## Inledning är inte först`);
      avs.push({ id: 'inledning', titel: 'Inledning', numrerad: false, block: [] }); kallord.push('Inledning'); continue;
    }
    if ((m = t.match(/^## (\d+)\. (.+)$/))) {
      slutStycke();
      if (+m[1] !== avs.length) stopp(`${namn}: ## ${m[1]}. efter ${avs.length - 1} numrerade avsnitt`);
      avs.push({ id: D.avsnitt[avs.length - 1], titel: m[2].trim(), block: [] }); kallord.push(...ord(m[2])); continue;
    }
    if ((m = t.match(/^### (.+)$/))) {
      slutStycke();
      if (!avs.length) { stopp(`${namn}: ### före ## Inledning`); continue; }
      avs[avs.length - 1].block.push({ typ: 'rubrik', text: inline(m[1].trim()) }); kallord.push(...ord(m[1])); continue;
    }
    if (/^(#|- |\d+\. |[>|])/.test(t)) { stopp(`${namn}: okänt format "${t.slice(0, 50)}"`); continue; }
    stycke.push(t);
  }
  slutStycke();
  if (meta.Kapitel !== a.kapitel || meta.Avsnitt !== `${a.romersk} ${a.titel}` || meta.Nivå !== 'Djupdykning')
    stopp(`${namn}: metadata ${JSON.stringify(meta)} hör inte till avsnitt ${a.romersk} ${a.titel}`);
  if (!avs.length || avs[0].id !== 'inledning') stopp(`${namn}: ingen inledning`);
  if (avs.length - 1 !== D.avsnitt.length) stopp(`${namn}: ${avs.length - 1} numrerade avsnitt, ${D.avsnitt.length} id i AVSNITT`);
  avs.forEach(x => { if (!x.block.some(b => b.typ === 'text')) stopp(`${namn}: avsnittet "${x.titel}" har ingen text`); });
  return { kalla, titel, avs, kallord };
}
function skrivDjupdykning(a, D, d) {
  return `/* Avsnitt ${a.romersk} ${a.titel} – djupdykningen "${d.titel}". Skriven av verktyg/md-till-delkapitel.js ur
 * ${d.kalla}.
 * Ändra inte här: ändra källan och kör verktyget. Källan är Joachims text, ordagrant (CLAUDE.md, Djupdykningar):
 * Inledningen och sex numrerade avsnitt med påståenderubriker; ingen Sammanfattning och inget länkblock. */
Bok.niva('djupdykning', {
  avsnitt: [
${d.avs.map(x => `    {
      id: ${q(x.id)}, titel: ${q(x.titel)}${x.numrerad === false ? ', numrerad: false' : ''},
      block: [
${x.block.map(b => '        ' + blockJs(b)).join(',\n')}
      ]
    }`).join(',\n')}
  ]
});
`;
}
// Ordagrant: avsnittens titlar, rubrikerna och styckena i boken, i samma följd som i källan
function provaDjupdykning(d, innehall) {
  let x;
  global.Bok = { niva: (_, v) => { x = v; } };
  new Function(innehall)();
  const bok = x.avsnitt.flatMap(av => [av.titel, ...av.block.map(b => b.text)]).flatMap(ord);
  if (bok.join(' ') !== d.kallord.join(' ')) {
    const k = bok.findIndex((w, i) => w !== d.kallord[i]);
    stopp(`${d.kalla}: står inte ordagrant – första skillnaden vid ord ${k + 1}: boken "${bok.slice(k, k + 5).join(' ')}", källan "${d.kallord.slice(k, k + 5).join(' ')}"`);
  }
}
// Listan djupdykningar i avsnittets delkapitel.js (skriven för hand, som i Fysik) ska ha samma id, titlar och filer i
// samma ordning som AVSNITT
function provaDelkapitel(a, dd) {
  let info;
  global.Bok = { delkapitel: v => { info = v; } };
  new Function(las(path.join(ROT, a.mapp, 'delkapitel.js')))();
  const lista = (info.djupdykningar || []).map(x => `${x.id} | ${x.titel} | ${x.fil}`);
  const vant = dd.map(d => `${d.id} | ${d.titel} | innehall/djupdykningar/${d.id}.js`);
  if (lista.join('\n') !== vant.join('\n')) stopp(`${a.mapp}/delkapitel.js: djupdykningar är\n  ${lista.join('\n  ') || '(inga)'}\n  väntade\n  ${vant.join('\n  ')}`);
}

const prova = process.argv.includes('--prova');
const skrivna = [];
for (const a of AVSNITT) {
  const ut = path.join(ROT, a.mapp), titlar = [], bilder = [];
  // bildlistan prövas mot textens titlar (Standard-filens # 1.1 Titel)
  const bildlista = a.bildlista ? lasBildlista(path.join(ROT, a.kallor, a.bildlista), a,
    a.texter.map(text => (las(path.join(ROT, a.kallor, `${text.fil}-${text.standard || 'v3'}.md`)).match(/^# \d+\.\d+ (.+)$/m) || [])[1])) : {};
  for (const [k, text] of a.texter.entries()) {
    let titel = null;
    for (const niva of NIVAER) {
      const version = (niva.id === 'standard' && text.standard) || niva.fil;
      const kalla = `${a.kallor}/${text.fil}-${version}.md`, t = lasText(path.join(ROT, kalla), niva, text.nr);
      const bl = bildlista[String.fromCharCode(65 + k)];
      if (bl && niva.id !== 'fordjupning') {
        const extra = (a.bilder || {})[String.fromCharCode(65 + k)] || {}, filnamn = extra.fil || bl.filnamn;
        const bildfil = path.join(ut, 'bilder', filnamn);
        if (!fs.existsSync(bildfil)) stopp(`${a.mapp}/bilder/${filnamn} finns inte`);
        if (!extra.beskrivning) stopp(`${a.mapp}: bilden ${filnamn} har ingen beskrivning (bilder: i AVSNITT)`);
        const [bredd, hojd] = fs.existsSync(bildfil) ? bildMatt(bildfil) : [0, 0];
        const bild = { typ: 'bild', fil: 'bilder/' + filnamn, bredd, hojd, beskrivning: extra.beskrivning || '', bildtext: bl.bildtext };
        if (niva.id === 'enkel') bild.guide = bl.titta;
        placeraBild(t, kalla, niva.id === 'enkel' ? bl.enkel : bl.standard, [bild], (extra.stycke || {})[niva.id] || (bl.forsta ? 1 : 0));
      }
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
  const dd = [];
  for (const D of a.djupdykningar || []) {
    const d = lasDjupdykning(a, D);
    if (!d) continue;
    const innehall = skrivDjupdykning(a, D, d);
    provaDjupdykning(d, innehall);
    skrivna.push([path.join(ut, 'innehall', 'djupdykningar', D.id + '.js'), innehall]);
    dd.push({ id: D.id, titel: d.titel });
    const n = d.avs.flatMap(x => x.block.filter(b => b.typ === 'text')).flatMap(b => ord(b.text)).length;
    console.log(`  djupdykning ${D.id}: "${d.titel}", Inledningen + ${d.avs.length - 1} avsnitt, ` +
      `${d.avs.reduce((s, x) => s + x.block.filter(b => b.typ === 'rubrik').length, 0)} rubriker, ${n} ord i styckena`);
  }
  provaDelkapitel(a, dd);
}
if (fel.length) { fel.forEach(f => console.error('STOPP: ' + f)); process.exit(1); }
for (const [fil, innehall] of skrivna) {
  if (prova) { console.log('  (skulle skriva) ' + path.relative(ROT, fil).replace(/\\/g, '/')); continue; }
  fs.mkdirSync(path.dirname(fil), { recursive: true });
  fs.writeFileSync(fil, innehall);
  console.log('  skrev ' + path.relative(ROT, fil).replace(/\\/g, '/'));
}
