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

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa (repetitionsboken, titeln "Läsa: …"), Öva
  // eller Nationella prov. Korten är motorns kort för fristående böcker; titeln är kortets text.
  // id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-livskunskap
  repetitionsbocker: [
    { id: 'livskunskap', titel: 'Läsa: Livskunskap', fil: 'innehall/repetition.js' },
    // Övningsboken och Nationella prov-boken (arbetsorder 2026-11-29), som på tema I–V: de sex egna NP-liknande
    // uppgifterna (verktyg/md-till-uppgifter.js) och de åtta NP-uppgifterna (verktyg/md-till-np.js). id:n är nycklarna
    // för det eleven sparat – byt dem aldrig. Adresserna: #repetition-ova-livskunskap och #repetition-np-livskunskap
    { id: 'ova-livskunskap', titel: 'Öva: Livskunskap', fil: 'innehall/ovningar.js' },
    { id: 'np-livskunskap', titel: 'Nationella prov: Livskunskap', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
