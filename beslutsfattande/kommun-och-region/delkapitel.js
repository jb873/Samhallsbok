/* Kapitlet Beslutsfattande, avsnitt II Kommun och region (arbetsorder 2026-12-05, byggt som avsnitt I): texterna A–D,
 * en bok per text och nivå (källornas 2.1–2.4), och plattformens elevbok. Texterna och elevboken skrivs av
 * verktyg/md-till-delkapitel.js ur kallor/beslutsfattande/. Bara data; motorn är bokskal/. Fälten beskrivs i
 * bokskal/README.md.
 * ELEVTEXT: titel och undertitel sätter Joachim – skriv aldrig en beskrivning själv. */
Bok.delkapitel({
  id: 'sam-beslutsfattande-kommun-och-region',   // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },   // brödsmulorna länkar till startsidan
           { text: 'Stat, region, kommun och EU', href: '../index.html' }],     // och till kapitelindexet
  nummer: 2,                                     // brödsmulan "2. Kommun och region" och etiketten "Avsnitt II"
  titel: 'Kommun och region',
  undertitel: 'självstyre, kommunens pengar, hur kommunen styrs och att påverka lokalt',   // Joachim 2026-12-05
  overrad: 'Samhällskunskap · Stat, region, kommun och EU',  // över titeln på bokens första sida
  upphov: { namn: 'Joachim Björkman', ar: 2026 },

  // Texterna A–D (arbetsordern 2026-12-05: motorns bokstäver; källornas 2.1–2.4), var och en en egen bok per nivå, i
  // innehall/<text-id>/<nivå>.js. id är nyckeln för det eleven sparat – byt det aldrig.
  texter: [
    { id: 'kommuner-och-regioner', titel: 'Kommuner och regioner har självstyre' },
    { id: 'kommunens-pengar', titel: 'Kommunens pengar' },
    { id: 'sa-styrs-en-kommun', titel: 'Så styrs en kommun' },
    { id: 'att-paverka-lokalt', titel: 'Att påverka lokalt' }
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
    { id: 'skolan-som-skulle-laggas-ned', titel: 'När skolan skulle läggas ned – en kommunal konflikt från förslag till beslut', fil: 'innehall/djupdykningar/skolan-som-skulle-laggas-ned.js' },
    { id: 'gotland', titel: 'Gotland – kommunen som också är region', fil: 'innehall/djupdykningar/gotland.js' }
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
