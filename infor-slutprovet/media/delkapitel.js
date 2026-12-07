/* Inför slutprovet, tema 5: Media. En repetitionsbok utan nivåer (repetitionsbocker, Fysiks motor sedan
 * 2026-11-22). Sidan har bara boken: inga texter, nivåer eller flikar (nivaer: [], flikar: false). Boken är tom och
 * visas som "kommer" tills sammanfattningen finns i innehall/repetition.js. Bara data; motorn är bokskal/.
 * Fälten beskrivs i bokskal/README.md (Fristående böcker). ELEVTEXT: titel och undertitel sätter Joachim. */
Bok.delkapitel({
  id: 'sam-infor-slutprovet-media',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Samhällskunskap',
  smulor: [{ text: 'Samhällskunskap', href: '../../index.html' },
           { text: 'Inför slutprovet', href: '../index.html' }],
  nummer: 5,
  titel: 'Media',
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
        { typ: 'text', text: 'Området handlar om mediernas uppgifter i samhället, om hur nyheter blir till och om hur vi kan avgöra vad som är sant. Det handlar också om varför fria medier är viktiga för demokratin och om riskerna med sociala medier.' }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Källkritik: vem, när, varför och finns det fler källor?',
          'Mediernas uppgifter: informera, granska och underhålla',
          'Varför fria medier är viktiga i en demokrati',
          'Lagar som skyddar det fria ordet',
          'För- och nackdelar med sociala medier, och kränkningar på nätet'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'text', text: 'Begrepp du ska kunna förklara eller välja rätt alternativ till:' },
        { typ: 'lista', punkter: [
          'källkritik',
          'äkthet',
          'aktualitet',
          'beroende',
          'tendens',
          'public service',
          'ledarsida',
          'insändare',
          'löpsedel',
          'mediestöd',
          'ansvarig utgivare',
          'tryckfrihet',
          'yttrandefrihet',
          'offentlighetsprincipen',
          'källskydd',
          'censur',
          'propaganda',
          'förtal',
          'nätmobbning'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa (repetitionsboken, titeln "Läsa: …") eller Öva
  // (övningsboken, "Öva: …", där den finns). Korten är motorns kort för fristående böcker; titeln är kortets text.
  // Temats repetitionsbok. id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-media
  // boktitel (Joachim 2026-12-07): titeln i Läsa-boken är temats namn (i VI bokens), inte kortets "Läsa"
  repetitionsbocker: [
    { id: 'media', titel: 'Läsa', boktitel: 'Media', fil: 'innehall/repetition.js' },
    // Poddar (Joachim 2026-12-07): kommer senare – en tom bok, så att kortet är tonat ("kommer"). id:t är nyckeln för det
    // eleven sparar – byt det aldrig. Adressen: #repetition-poddar-media
    { id: 'poddar-media', titel: 'Poddar', fil: 'innehall/poddar.js' },
    // Övningsboken och Nationella prov-boken (arbetsorder 2026-11-25), som på tema I–III: de sex egna NP-liknande
    // uppgifterna (verktyg/md-till-uppgifter.js) och de fjorton NP-uppgifterna (verktyg/md-till-np.js). id:n är nycklarna
    // för det eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-media och #repetition-np-media
    { id: 'ova-media', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-media', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  // NP-liknande frågor per tema (senare fas, inte byggd): plats här på temasidan.
  hjalpmedel: {}
});
