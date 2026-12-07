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

  // INLEDNING – skriven av verktyg/md-till-temasidor.js ur kallor/temasidor-inledning.md (Joachim 2026-12-07). Ändra inte här: ändra källan
  // och kör verktyget. Motorn ritar den i Läs, direkt efter korten.
  inledning: {
    mening: 'Här ser du det viktigaste i området inför slutprovet. Läs först igenom det centrala innehållet och kärnbegreppen. Läs sedan texten eller lyssna på poddarna, och träna till sist på uppgifterna och NP-uppgifterna.',
    delar: [
      { rubrik: '1. Beskrivning', block: [
        { typ: 'text', text: 'Området handlar om hur pengarna rör sig i samhället, varför ekonomin går upp och ned och hur länder handlar med varandra. Det handlar också om globaliseringens följder och om hur man mäter hur rikt ett land är.' }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Det ekonomiska kretsloppet',
          'Hög- och lågkonjunktur, och vad som händer när till exempel räntan eller skatten ändras',
          'Handel och globalisering, och deras för- och nackdelar',
          'Att mäta välstånd med BNP och HDI',
          'Varför länder ger bistånd'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'text', text: 'Begrepp du ska kunna förklara eller välja rätt alternativ till:' },
        { typ: 'lista', punkter: [
          'hushåll',
          'företag',
          'offentlig sektor',
          'lön',
          'skatt',
          'moms',
          'ränta',
          'sparande',
          'lån',
          'konsumtion',
          'utbud',
          'efterfrågan',
          'vinst',
          'marknadsekonomi',
          'monopol',
          'inflation',
          'högkonjunktur',
          'lågkonjunktur',
          'import',
          'export',
          'globalisering',
          'BNP',
          'HDI',
          'bistånd'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven en Läsa-bok, Öva eller Nationella prov. Korten är
  // motorns kort för fristående böcker; titeln är kortets text.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-globalisering-och-ekonomi
  // och #repetition-internationellt-samarbete
  // boktitel (Joachim 2026-12-07): titeln i Läsa-boken är temats namn (i VI bokens), inte kortets "Läsa"
  repetitionsbocker: [
    { id: 'globalisering-och-ekonomi', titel: 'Läsa: Globalisering och ekonomi', boktitel: 'Globalisering och ekonomi', fil: 'innehall/globalisering-och-ekonomi.js' },
    { id: 'internationellt-samarbete', titel: 'Läsa: Internationellt samarbete', boktitel: 'Internationellt samarbete', fil: 'innehall/internationellt-samarbete.js' },
    // Poddar (Joachim 2026-12-07): kommer senare – en tom bok, så att kortet är tonat ("kommer"). id:t är nyckeln för det
    // eleven sparar – byt det aldrig. Adressen: #repetition-poddar-ekonomi-och-omvarld
    { id: 'poddar-ekonomi-och-omvarld', titel: 'Poddar', fil: 'innehall/poddar.js' },
    // Övningsboken och Nationella prov-boken, gemensamma för avsnittet (arbetsorder 2026-11-29): Globalisering och
    // ekonomi först, Internationellt samarbete sedan, numrerat i följd (Öva 1–12, NP 1–14). id:n är nycklarna för det
    // eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-ekonomi-och-omvarld och #repetition-np-ekonomi-och-omvarld
    { id: 'ova-ekonomi-och-omvarld', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-ekonomi-och-omvarld', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
