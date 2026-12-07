/* Inför slutprovet, tema 3: Lag och rätt. En repetitionsbok utan nivåer (repetitionsbocker, Fysiks motor sedan
 * 2026-11-22). Sidan har bara boken: inga texter, nivåer eller flikar (nivaer: [], flikar: false). Boken är tom och
 * visas som "kommer" tills sammanfattningen finns i innehall/repetition.js. Bara data; motorn är bokskal/.
 * Fälten beskrivs i bokskal/README.md (Fristående böcker). ELEVTEXT: titel och undertitel sätter Joachim. */
Bok.delkapitel({
  id: 'sam-infor-slutprovet-lag-och-ratt',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },
           { text: 'Inför slutprovet', href: '../index.html' }],
  nummer: 3,
  titel: 'Lag och rätt',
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
        { typ: 'text', text: 'Området handlar om varför vi har lagar och vad som händer från att ett brott begås till att någon döms. Det handlar också om rättssäkerhet, alltså att alla ska behandlas rättvist av rättsväsendet.' }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Vägen från brott till straff: polis, åklagare, rättegång och dom',
          'Vem som gör vad i en rättegång',
          'Domstolarna och hur man överklagar',
          'Varför alla har rätt till en försvarsadvokat',
          'Olika straff och påföljder'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'text', text: 'Begrepp du ska kunna förklara eller välja rätt alternativ till:' },
        { typ: 'lista', punkter: [
          'straffmyndig',
          'gripen',
          'anhållen',
          'häktad',
          'förundersökning',
          'åtal',
          'åklagare',
          'försvarsadvokat',
          'målsägande',
          'tilltalad',
          'vittne',
          'domare',
          'nämndeman',
          'tingsrätt',
          'hovrätt',
          'överklagande',
          'prejudikat',
          'mened',
          'fängelse',
          'dagsböter',
          'fotboja',
          'rättssäkerhet'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa (repetitionsboken, titeln "Läsa: …") eller Öva
  // (övningsboken, "Öva: …", där den finns). Korten är motorns kort för fristående böcker; titeln är kortets text.
  // Temats repetitionsbok. id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-lag-och-ratt
  // boktitel (Joachim 2026-12-07): titeln i Läsa-boken är temats namn (i VI bokens), inte kortets "Läsa"
  repetitionsbocker: [
    { id: 'lag-och-ratt', titel: 'Läsa', boktitel: 'Lag och rätt', fil: 'innehall/repetition.js' },
    // Poddar (Joachim 2026-12-07): kommer senare – en tom bok, så att kortet är tonat ("kommer"). id:t är nyckeln för det
    // eleven sparar – byt det aldrig. Adressen: #repetition-poddar-lag-och-ratt
    { id: 'poddar-lag-och-ratt', titel: 'Poddar', fil: 'innehall/poddar.js' },
    // Övningsboken och Nationella prov-boken (arbetsorder 2026-11-25), som på tema I och II: de sex egna NP-liknande
    // uppgifterna (verktyg/md-till-uppgifter.js) och NP-uppgifterna (verktyg/md-till-np.js). id:n är nycklarna för det
    // eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-lag-och-ratt och #repetition-np-lag-och-ratt
    { id: 'ova-lag-och-ratt', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-lag-och-ratt', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  // NP-liknande frågor per tema (senare fas, inte byggd): plats här på temasidan.
  hjalpmedel: {}
});
