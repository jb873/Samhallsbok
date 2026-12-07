/* Kapitlet Demokrati, avsnitt I Demokrati och diktatur (arbetsorder 2026-12-02): texterna A–D, en bok per text och nivå
 * (källornas 1.1–1.4), och plattformens elevbok. Texterna och elevboken skrivs av verktyg/md-till-delkapitel.js ur
 * kallor/demokrati/. Bara data; motorn är bokskal/. Fälten beskrivs i bokskal/README.md.
 * ELEVTEXT: titel och undertitel sätter Joachim – skriv aldrig en beskrivning själv. */
Bok.delkapitel({
  id: 'sam-demokrati-demokrati-och-diktatur',    // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },   // brödsmulorna länkar till startsidan
           { text: 'Styrelseskick: demokrati och diktatur', href: '../index.html' }],           // och till kapitelindexet
  nummer: 1,                                     // brödsmulan "1. Demokrati och diktatur" och etiketten "Avsnitt I"
  titel: 'Demokrati och diktatur',
  undertitel: 'demokratins kännetecken, skyddet för demokratin, diktatur och livet utan fri- och rättigheter',   // Joachim 2026-12-02
  overrad: 'Samhällskunskap · Styrelseskick: demokrati och diktatur',        // över titeln på bokens första sida
  upphov: { namn: 'Joachim Björkman', ar: 2026 },

  // Texterna A–D (Joachim 2026-12-02: motorns bokstäver; källornas 1.1–1.4), var och en en egen bok per nivå, i
  // innehall/<text-id>/<nivå>.js. id är nyckeln för det eleven sparat – byt det aldrig.
  texter: [
    { id: 'demokratins-kannetecken', titel: 'Demokratins kännetecken' },
    { id: 'sa-skyddas-demokratin', titel: 'Så skyddas demokratin' },
    { id: 'diktaturens-kannetecken', titel: 'Diktaturens kännetecken' },
    { id: 'livet-utan-fri-och-rattigheter', titel: 'Livet utan fri- och rättigheter' }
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
    { id: 'weimarrepubliken', titel: 'Weimarrepubliken – hur en demokrati kunde avskaffas inifrån', fil: 'innehall/djupdykningar/weimarrepubliken.js' },
    { id: 'nordkorea', titel: 'Nordkorea – världens mest slutna land', fil: 'innehall/djupdykningar/nordkorea.js' }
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
