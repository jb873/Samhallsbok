/* Inför slutprovet, tema 7: Livskunskap (arbetsorder 2026-11-29). En repetitionsbok utan nivåer (repetitionsbocker,
 * Fysiks motor sedan 2026-11-22). Sidan har bara boken: inga texter, nivåer eller flikar (nivaer: [], flikar: false).
 * Boken (Läsa) skrivs av verktyg/md-till-repetitionsbok.js ur kallor/livskunskap.md, Öva-boken och Nationella prov-boken
 * (2026-11-29) av verktyg/md-till-uppgifter.js och verktyg/md-till-np.js. Bara data; motorn är bokskal/.
 * Fälten beskrivs i bokskal/README.md (Fristående böcker). ELEVTEXT: titel och undertitel sätter Joachim. */
Bok.delkapitel({
  id: 'sam-infor-slutprovet-livskunskap',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },
           { text: 'Inför slutprovet', href: '../index.html' }],
  nummer: 7,
  titel: 'Livskunskap',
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
        { typ: 'text', text: 'Området handlar om arbete, privatekonomi och välfärd. Det handlar om hur skatterna betalar skola, vård och omsorg, och om vilket stöd som finns när man blir sjuk eller arbetslös. Det handlar också om vad arbetslöshet och ekonomiska klyftor betyder för individen och samhället.' }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Hur välfärden betalas med skatter',
          'Stöd vid sjukdom och arbetslöshet',
          'Följder av arbetslöshet för individ och samhälle',
          'Följder av svartarbete',
          'Ekonomiska klyftor och vad politiken kan göra åt dem'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'text', text: 'Begrepp du ska kunna förklara eller välja rätt alternativ till:' },
        { typ: 'lista', punkter: [
          'välfärd',
          'skatt',
          'inkomstskatt',
          'bruttolön',
          'nettolön',
          'disponibel inkomst',
          'A-kassa',
          'sjukpenning',
          'pension',
          'studiebidrag',
          'bostadsbidrag',
          'försörjningsstöd',
          'svartarbete',
          'arbetslöshet',
          'tillsvidareanställning',
          'deklaration'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa (repetitionsboken, titeln "Läsa: …"), Öva
  // eller Nationella prov. Korten är motorns kort för fristående böcker; titeln är kortets text.
  // id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-livskunskap
  // boktitel (Joachim 2026-12-07): titeln i Läsa-boken är temats namn (i VI bokens), inte kortets "Läsa"
  repetitionsbocker: [
    { id: 'livskunskap', titel: 'Läsa', boktitel: 'Livskunskap', fil: 'innehall/repetition.js' },
    // Poddar (Joachim 2026-12-07): kommer senare – en tom bok, så att kortet är tonat ("kommer"). id:t är nyckeln för det
    // eleven sparar – byt det aldrig. Adressen: #repetition-poddar-livskunskap
    { id: 'poddar-livskunskap', titel: 'Poddar', fil: 'innehall/poddar.js' },
    // Övningsboken och Nationella prov-boken (arbetsorder 2026-11-29), som på tema I–V: de sex egna NP-liknande
    // uppgifterna (verktyg/md-till-uppgifter.js) och de åtta NP-uppgifterna (verktyg/md-till-np.js). id:n är nycklarna
    // för det eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-livskunskap och #repetition-np-livskunskap
    { id: 'ova-livskunskap', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-livskunskap', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
