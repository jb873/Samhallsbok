/* Kapitlet Beslutsfattande, avsnitt III EU (arbetsorder 2026-12-05, byggt som avsnitt I och II): texterna A–D,
 * en bok per text och nivå (källornas 3.1–3.4), och plattformens elevbok. Texterna och elevboken skrivs av
 * verktyg/md-till-delkapitel.js ur kallor/beslutsfattande/. Bara data; motorn är bokskal/. Fälten beskrivs i
 * bokskal/README.md.
 * ELEVTEXT: titel och undertitel sätter Joachim – skriv aldrig en beskrivning själv. */
Bok.delkapitel({
  id: 'sam-beslutsfattande-eu',               // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },   // brödsmulorna länkar till startsidan
           { text: 'Stat, region, kommun och EU', href: '../index.html' }],     // och till kapitelindexet
  nummer: 3,                                     // brödsmulan "3. EU" och etiketten "Avsnitt III"
  titel: 'EU',
  undertitel: 'EU:s framväxt, den inre marknaden, institutionerna och olika syn på EU',   // Joachim 2026-12-05
  overrad: 'Samhällskunskap · Stat, region, kommun och EU',  // över titeln på bokens första sida
  upphov: { namn: 'Joachim Björkman', ar: 2026 },

  // Texterna A–D (arbetsordern 2026-12-05: motorns bokstäver; källornas 3.1–3.4), var och en en egen bok per nivå, i
  // innehall/<text-id>/<nivå>.js. id är nyckeln för det eleven sparat – byt det aldrig.
  texter: [
    { id: 'eus-framvaxt', titel: 'EU:s framväxt' },
    { id: 'overstatligt-och-inre-marknaden', titel: 'Överstatligt samarbete och den inre marknaden' },
    { id: 'eus-institutioner-och-lagar', titel: 'EU:s institutioner och lagar' },
    { id: 'att-paverka-eu', titel: 'Att påverka EU och olika syn på EU' }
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
    { id: 'brexit', titel: 'Brexit – när ett land lämnade EU', fil: 'innehall/djupdykningar/brexit.js' },
    { id: 'greklandskrisen', titel: 'Greklandskrisen – när den gemensamma valutan sattes på prov', fil: 'innehall/djupdykningar/greklandskrisen.js' }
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
