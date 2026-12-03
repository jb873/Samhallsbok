/* Kapitlet Beslutsfattande, avsnitt I Sveriges styrelseskick (arbetsorder 2026-12-03, byggt som kapitlet Demokrati):
 * texterna A–D, en bok per text och nivå (källornas 1.1–1.4), och plattformens elevbok. Texterna och elevboken skrivs av
 * verktyg/md-till-delkapitel.js ur kallor/beslutsfattande/. Bara data; motorn är bokskal/. Fälten beskrivs i
 * bokskal/README.md.
 * ELEVTEXT: titel och undertitel sätter Joachim – skriv aldrig en beskrivning själv. */
Bok.delkapitel({
  id: 'sam-beslutsfattande-sveriges-styrelseskick',   // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },   // brödsmulorna länkar till startsidan
           { text: 'Beslutsfattande', href: '../index.html' }],     // och till kapitelindexet
  nummer: 1,                                     // brödsmulan "1. Sveriges styrelseskick" och etiketten "Avsnitt I"
  titel: 'Sveriges styrelseskick',
  undertitel: 'styrelseformer och maktdelning, riksdagen och valen, lagstiftning och budget, regeringen och myndigheterna',   // Joachim 2026-12-03
  overrad: 'Samhällskunskap · Beslutsfattande',  // över titeln på bokens första sida
  upphov: { namn: 'Joachim Björkman', ar: 2026 },

  // Texterna A–D (arbetsordern 2026-12-03: motorns bokstäver; källornas 1.1–1.4), var och en en egen bok per nivå, i
  // innehall/<text-id>/<nivå>.js. id är nyckeln för det eleven sparat – byt det aldrig.
  texter: [
    { id: 'demokratier-kan-styras', titel: 'Demokratier kan styras på olika sätt' },
    { id: 'riksdagen-och-valen', titel: 'Riksdagen och valen' },
    { id: 'fran-forslag-till-beslut', titel: 'Från förslag till beslut' },
    { id: 'regeringen-och-myndigheterna', titel: 'Regeringen och myndigheterna' }
  ],

  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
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
