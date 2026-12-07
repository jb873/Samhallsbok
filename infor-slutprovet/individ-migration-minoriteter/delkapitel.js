/* Inför slutprovet, tema 1: Individ, migration och minoriteter. En repetitionsbok utan nivåer (repetitionsbocker, Fysiks motor sedan
 * 2026-11-22). Sidan har bara boken: inga texter, nivåer eller flikar (nivaer: [], flikar: false). Boken är tom och
 * visas som "kommer" tills sammanfattningen finns i innehall/repetition.js. Bara data; motorn är bokskal/.
 * Fälten beskrivs i bokskal/README.md (Fristående böcker). ELEVTEXT: titel och undertitel sätter Joachim. */
Bok.delkapitel({
  id: 'sam-infor-slutprovet-individ-migration-minoriteter',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },
           { text: 'Inför slutprovet', href: '../index.html' }],
  nummer: 1,
  titel: 'Individ, migration och minoriteter',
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
        { typ: 'text', text: 'Området handlar om varför människor flyttar inom länder och mellan länder, och om hur samhället tar emot dem. Det handlar också om hur Sveriges befolkning förändras, om minoriteter och om diskriminering.' }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Orsaker till att människor flyr eller flyttar',
          'Vem som räknas som flykting och hur man får asyl i Sverige',
          'Integration och segregation',
          'Urbanisering och följderna av att Sverige är ojämnt befolkat',
          'Vad som räknas som diskriminering enligt lag'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'text', text: 'Begrepp du ska kunna förklara eller välja rätt alternativ till:' },
        { typ: 'lista', punkter: [
          'migration',
          'immigration',
          'emigration',
          'flykting',
          'asyl',
          'uppehållstillstånd',
          'visum',
          'Migrationsverket',
          'integration',
          'segregation',
          'urbanisering',
          'diskriminering',
          'nationella minoriteter'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa (repetitionsboken, titeln "Läsa: …") eller Öva
  // (övningsboken, "Öva: …", där den finns). Korten är motorns kort för fristående böcker; titeln är kortets text.
  // Temats repetitionsbok. id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-individ-migration-minoriteter
  // boktitel (Joachim 2026-12-07): titeln i Läsa-boken är temats namn (i VI bokens), inte kortets "Läsa"
  repetitionsbocker: [
    { id: 'individ-migration-minoriteter', titel: 'Läsa', boktitel: 'Individ, migration och minoriteter', fil: 'innehall/repetition.js' },
    // Poddar (Joachim 2026-12-07): kommer senare – en tom bok, så att kortet är tonat ("kommer"). id:t är nyckeln för det
    // eleven sparar – byt det aldrig. Adressen: #repetition-poddar-individ-migration-minoriteter
    { id: 'poddar-individ-migration-minoriteter', titel: 'Poddar', fil: 'innehall/poddar.js' },
    // Övningsboken (Joachims beslut 2026-11-23: en egen bok bredvid repetitionsboken): NP-liknande uppgifter, motorns
    // övningar ({typ: 'uppgift'}). Skrivs av verktyg/md-till-uppgifter.js. Adressen: index.html#repetition-ova-individ-migration-minoriteter
    { id: 'ova-individ-migration-minoriteter', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    // Nationella prov-boken (arbetsorder 2026-11-24): de sju riktiga NP-uppgifterna, interaktiva, skild från Öva-boken.
    // Etiketten "Nationella prov" är bekräftad av Joachim (2026-11-24). Skrivs av verktyg/md-till-np.js.
    // Adressen: index.html#repetition-np-individ-migration-minoriteter
    { id: 'np-individ-migration-minoriteter', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
