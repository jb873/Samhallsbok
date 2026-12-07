/* Kapitlet Demokrati, avsnitt II Folkstyre och påverkan (Joachim 2026-12-02, byggt som avsnitt I): texterna A–D, en bok
 * per text och nivå (källornas 2.1–2.4), och plattformens elevbok. Texterna och elevboken skrivs av
 * verktyg/md-till-delkapitel.js ur kallor/demokrati/. Bara data; motorn är bokskal/. Fälten beskrivs i bokskal/README.md.
 * ELEVTEXT: titel och undertitel sätter Joachim – skriv aldrig en beskrivning själv. */
Bok.delkapitel({
  id: 'sam-demokrati-folkstyre-och-paverkan',    // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },   // brödsmulorna länkar till startsidan
           { text: 'Styrelseskick: demokrati och diktatur', href: '../index.html' }],           // och till kapitelindexet
  nummer: 2,                                     // brödsmulan "2. Folkstyre och påverkan" och etiketten "Avsnitt II"
  titel: 'Folkstyre och påverkan',
  undertitel: 'demokratins idéer och framväxt, direkt och representativ demokrati, ideologier och påverkan',   // Joachim 2026-12-02
  overrad: 'Samhällskunskap · Styrelseskick: demokrati och diktatur',        // över titeln på bokens första sida
  upphov: { namn: 'Joachim Björkman', ar: 2026 },

  // Texterna A–D (Joachim 2026-12-02: motorns bokstäver; källornas 2.1–2.4), var och en en egen bok per nivå, i
  // innehall/<text-id>/<nivå>.js. id är nyckeln för det eleven sparat – byt det aldrig.
  texter: [
    { id: 'demokratins-ideer-och-framvaxt', titel: 'Demokratins idéer och framväxt' },
    { id: 'direkt-och-representativ-demokrati', titel: 'Direkt och representativ demokrati' },
    { id: 'ideologier-och-partier', titel: 'Ideologier och partier' },
    { id: 'att-paverka-mellan-valen', titel: 'Att påverka mellan valen' }
  ],

  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],

  // Djupdykningarna (Joachim 2026-12-06): två per avsnitt, egna böcker längst ned i Läs ("Vill du veta mer?"), utan
  // nivåväljare, som i Fysik. Innehållet skrivs av verktyg/md-till-delkapitel.js ur kallor/djupdykningar/; titlarna är
  // källornas. id är nyckeln för det eleven sparat – byt det aldrig.
  djupdykningar: [
    { id: 'rosa-parks', titel: 'Rosa Parks och bussbojkotten – så upphörde segregationen på Montgomerys bussar', fil: 'innehall/djupdykningar/rosa-parks.js' },
    { id: 'schweiz', titel: 'Schweiz – landet som folkomröstar om nästan allt', fil: 'innehall/djupdykningar/schweiz.js' }
  ],

  // Plattformens hjälpmedel – länkas, byggs aldrig här. Elevboken är plattformens (plattform/, Fysikbok 0c26430) med
  // frågorna i data/fragor.json och prefixet sam-elev-. De andra finns inte än: synliga, märkta "kommer".
  hjalpmedel: {
    forelasning:    { href: null },
    ova:            { href: null },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: 'elevbok.html' }
  }
});
