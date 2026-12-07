/* Inför slutprovet, tema 4: Beslutsfattande. En repetitionsbok utan nivåer (repetitionsbocker, Fysiks motor sedan
 * 2026-11-22). Sidan har bara boken: inga texter, nivåer eller flikar (nivaer: [], flikar: false). Boken (Läsa) är byggd
 * 2026-11-24 ur kallor/beslutsfattande.md (verktyg/md-till-repetitionsbok.js), Öva-boken och Nationella prov-boken
 * 2026-11-26. Bara data; motorn är bokskal/.
 * Fälten beskrivs i bokskal/README.md (Fristående böcker). ELEVTEXT: titel och undertitel sätter Joachim. */
Bok.delkapitel({
  id: 'sam-infor-slutprovet-beslutsfattande',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },
           { text: 'Inför slutprovet', href: '../index.html' }],
  nummer: 4,
  titel: 'Stat, region, kommun och EU',
  undertitel: 'Sveriges och EU:s styrelseskick',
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
        { typ: 'text', text: 'Området handlar om hur Sverige styrs på tre nivåer, stat, region och kommun, och om hur EU påverkar Sverige. Det handlar om vem som beslutar om vad och hur ett förslag blir ett beslut.' }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Hur riksdagen fattar beslut, från förslag till votering',
          'Riksdagens och regeringens uppgifter',
          'Vem som beslutar om vad: stat, region, kommun eller EU',
          'Grundlagarna och folkomröstningar',
          'EU:s grundtankar och vad medlemskapet betyder för Sverige'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'text', text: 'Begrepp du ska kunna förklara eller välja rätt alternativ till:' },
        { typ: 'lista', punkter: [
          'riksdag',
          'regering',
          'statsminister',
          'statsråd',
          'departement',
          'myndighet',
          'motion',
          'proposition',
          'utskott',
          'votering',
          'majoritet',
          'opposition',
          'minoritetsregering',
          'grundlag',
          'kommun',
          'region',
          'kommunfullmäktige',
          'folkomröstning',
          'lobbygrupp',
          'opinion',
          'EU',
          'inre marknaden'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa (repetitionsboken, titeln "Läsa: …") eller Öva
  // (övningsboken, "Öva: …", där den finns). Korten är motorns kort för fristående böcker; titeln är kortets text.
  // Temats repetitionsbok. id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-beslutsfattande
  // boktitel (Joachim 2026-12-07): titeln i Läsa-boken är temats namn (i VI bokens), inte kortets "Läsa"
  repetitionsbocker: [
    { id: 'beslutsfattande', titel: 'Läsa', boktitel: 'Stat, region, kommun och EU', fil: 'innehall/repetition.js' },
    // Poddar (Joachim 2026-12-07): kommer senare – en tom bok, så att kortet är tonat ("kommer"). id:t är nyckeln för det
    // eleven sparar – byt det aldrig. Adressen: #repetition-poddar-beslutsfattande
    { id: 'poddar-beslutsfattande', titel: 'Poddar', fil: 'innehall/poddar.js' },
    // Övningsboken och Nationella prov-boken (arbetsorderna 2026-11-26), som på tema I–III och V: de sex egna
    // NP-liknande uppgifterna (verktyg/md-till-uppgifter.js) och de tio NP-uppgifterna (verktyg/md-till-np.js). id:n är
    // nycklarna för det eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-beslutsfattande och
    // #repetition-np-beslutsfattande
    { id: 'ova-beslutsfattande', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-beslutsfattande', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
