/* Inför slutprovet, tema 7: Livskunskap (arbetsorder 2026-11-29). En repetitionsbok utan nivåer (repetitionsbocker,
 * Fysiks motor sedan 2026-11-22). Sidan har bara boken: inga texter, nivåer eller flikar (nivaer: [], flikar: false).
 * Boken skrivs av verktyg/md-till-repetitionsbok.js ur kallor/livskunskap.md. Bara data; motorn är bokskal/.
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

  // Temasidan är ingången (Joachim 2026-11-24): överst väljer eleven Läsa. Kortet är motorns kort för fristående
  // böcker; titeln är kortets text. Ingen Öva eller Nationella prov än (arbetsorder 2026-11-29).
  // id är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-livskunskap
  repetitionsbocker: [
    { id: 'livskunskap', titel: 'Läsa: Livskunskap', fil: 'innehall/repetition.js' }
  ],

  hjalpmedel: {}
});
