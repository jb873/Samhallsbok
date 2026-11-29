/* Inför slutprovet, tema 6: Ekonomi och omvärld (arbetsorder 2026-11-29; tidigare "Samhälls- och privatekonomi", tom).
 * Två repetitionsböcker utan nivåer (repetitionsbocker, Fysiks motor sedan 2026-11-22): Globalisering och ekonomi och
 * Internationellt samarbete. Sidan har bara böckerna: inga texter, nivåer eller flikar (nivaer: [], flikar: false).
 * Böckerna (Läsa) skrivs av verktyg/md-till-repetitionsbok.js ur kallor/<bok>.md, Öva-boken och Nationella prov-boken
 * (2026-11-29, en gemensam för avsnittet) av verktyg/md-till-uppgifter.js och verktyg/md-till-np.js. Bara data; motorn är
 * bokskal/.
 * Fälten beskrivs i bokskal/README.md (Fristående böcker). ELEVTEXT: titel och undertitel sätter Joachim.
 * Mappen och id behåller det gamla namnet: id är nyckeln för det eleven sparat. */
Bok.delkapitel({
  id: 'sam-infor-slutprovet-samhalls-och-privatekonomi',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },
           { text: 'Inför slutprovet', href: '../index.html' }],
  nummer: 6,
  titel: 'Ekonomi och omvärld',
  undertitel: null,
  overrad: 'Samhällskunskap · Inför slutprovet',
  upphov: { namn: 'Joachim Björkman', ar: 2026 },
  nivaer: [],
  flikar: false,

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven en Läsa-bok, Öva eller Nationella prov. Korten är
  // motorns kort för fristående böcker; titeln är kortets text.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-globalisering-och-ekonomi
  // och #repetition-internationellt-samarbete
  repetitionsbocker: [
    { id: 'globalisering-och-ekonomi', titel: 'Läsa: Globalisering och ekonomi', fil: 'innehall/globalisering-och-ekonomi.js' },
    { id: 'internationellt-samarbete', titel: 'Läsa: Internationellt samarbete', fil: 'innehall/internationellt-samarbete.js' },
    // Övningsboken och Nationella prov-boken, gemensamma för avsnittet (arbetsorder 2026-11-29): Globalisering och
    // ekonomi först, Internationellt samarbete sedan, numrerat i följd (Öva 1–12, NP 1–14). id:n är nycklarna för det
    // eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-ekonomi-och-omvarld och #repetition-np-ekonomi-och-omvarld
    { id: 'ova-ekonomi-och-omvarld', titel: 'Öva: Ekonomi och omvärld', fil: 'innehall/ovningar.js' },
    { id: 'np-ekonomi-och-omvarld', titel: 'Nationella prov: Ekonomi och omvärld', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
