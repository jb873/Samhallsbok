/* Inför slutprovet, tema 2: Styrelseskick. En repetitionsbok utan nivåer (repetitionsbocker, Fysiks motor sedan
 * 2026-11-22). Sidan har bara boken: inga texter, nivåer eller flikar (nivaer: [], flikar: false). Boken är tom och
 * visas som "kommer" tills sammanfattningen finns i innehall/repetition.js. Bara data; motorn är bokskal/.
 * Fälten beskrivs i bokskal/README.md (Fristående böcker). ELEVTEXT: titel och undertitel sätter Joachim. */
Bok.delkapitel({
  id: 'sam-infor-slutprovet-styrelseskick',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },
           { text: 'Inför slutprovet', href: '../index.html' }],
  nummer: 2,
  titel: 'Styrelseskick: demokrati och diktatur',
  undertitel: 'demokrati, autokrati, diktatur och mänskliga rättigheter',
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
        { typ: 'text', text: 'Området handlar om olika sätt att styra ett land. Det handlar om vad som skiljer en demokrati från en diktatur, om hur folket kan bestämma och om varför demokratiska principer och mänskliga rättigheter är viktiga.' }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Kännetecken för demokrati och diktatur',
          'Direkt och representativ demokrati',
          'Varför är demokratiska principer viktiga?',
          'Fördelar och svårigheter med demokrati',
          'Mänskliga rättigheter och yttrandefrihetens gränser'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'text', text: 'Begrepp du ska kunna förklara eller välja rätt alternativ till:' },
        { typ: 'lista', punkter: [
          'demokrati',
          'diktatur',
          'autokrati',
          'fria val',
          'flerpartisystem',
          'enpartisystem',
          'censur',
          'yttrandefrihet',
          'likhet inför lagen',
          'direkt demokrati',
          'representativ demokrati',
          'folkomröstning',
          'monarki',
          'republik',
          'mänskliga rättigheter'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa (repetitionsboken, titeln "Läsa: …") eller Öva
  // (övningsboken, "Öva: …", där den finns). Korten är motorns kort för fristående böcker; titeln är kortets text.
  // Temats repetitionsbok. id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-styrelseskick
  // boktitel (Joachim 2026-12-07): titeln i Läsa-boken är temats namn (i VI bokens), inte kortets "Läsa"
  repetitionsbocker: [
    { id: 'styrelseskick', titel: 'Läsa', boktitel: 'Styrelseskick: demokrati och diktatur', fil: 'innehall/repetition.js' },
    // Poddar (Joachim 2026-12-07): kommer senare – en tom bok, så att kortet är tonat ("kommer"). id:t är nyckeln för det
    // eleven sparar – byt det aldrig. Adressen: #repetition-poddar-styrelseskick
    { id: 'poddar-styrelseskick', titel: 'Poddar', fil: 'innehall/poddar.js' },
    // Övningsboken och Nationella prov-boken (arbetsorder 2026-11-24), som på tema I: de sex egna NP-liknande uppgifterna
    // (verktyg/md-till-uppgifter.js) och de åtta riktiga NP-uppgifterna (verktyg/md-till-np.js). id:n är nycklarna för det
    // eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-styrelseskick och #repetition-np-styrelseskick
    { id: 'ova-styrelseskick', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-styrelseskick', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  // NP-liknande frågor per tema (senare fas, inte byggd): plats här på temasidan.
  hjalpmedel: {}
});
