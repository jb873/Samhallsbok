# CLAUDE.md — Samhällsboken

> Designstandard och arbetsregler för Code när Code arbetar i
> Samhällsboken-repot. Läs varje gång du startar en ny session.

**Senast uppdaterad:** 2026-11-22
**Plattformsversion:** Alphaskolans lärplattform v0.3 (Lager 1) + Lager 2-3-utökning v0.1
**Bok-status:** 2026-11-24: motorn är Fysikbok 5a53cf6, med repetitionsboken, övningarna (blocktypen `uppgift`, med uppgiftens bild), och vänster- och högersidor (efterpasset, väg 3). Alla sju temana har en Öva-bok och en Nationella prov-bok bredvid repetitionsboken (III och V sedan 2026-11-25, IV sedan 2026-11-26, VI och VII sedan 2026-11-29; i VI en gemensam för avsnittets två Läsa-böcker). Repetitionsböckerna i *Inför slutprovet*: I Individ, migration och minoriteter, II Styrelseskick, III Lag och rätt och V Media (nattordern 2026-11-22), IV Beslutsfattande (2026-11-24, Joachims text oförändrad, inklusive "Det här har ändrats sedan boken skrevs"), och sedan 2026-11-29 VI Ekonomi och omvärld (två Läsa-böcker: Globalisering och ekonomi, Internationellt samarbete; förr den tomma "Samhälls- och privatekonomi") och VII Livskunskap (en Läsa-bok), bara Läsa än och preliminära tills Joachim bekräftat dem. Se *Obeslutat* nedan.

---

## Regel 0 — inga beslut utan Joachims godkännande

Reglerna i det här repot är kontraktet. Varje chatt och varje Code-pass som rör boken läser dem **FÖRST** och bygger på det som redan står här.

- Finns en konvention: följ den exakt och bygg på **funktionen** där den bor — kopiera aldrig in en parallell variant.
- Saknas en regel för det som behövs: **stanna, lägg fram alternativ, fråga Joachim.** Gissa aldrig, "kör inte bara på".
- Inget nytt designval, ny komponent eller ny regel införs utan Joachims godkännande. En ny plattformsobservation skrivs i [`PLATTFORMS-ANDRINGAR.md`](PLATTFORMS-ANDRINGAR.md) tills den är beslutad.

**Vad vaktar den:** — (ingen grind; bärs av att den står först och att varje pass läser den.)

---

## Kontroller och grind (Joachim 2026-12-27)

Gäller allt som byggs i plattformen: alla böcker (kemi, matematik, fysik, historia, geografi, samhällskunskap, svenska, idrott), poddar, musikvideor och verktyg. Syftet är att kontrollerna ska hitta fel utan att ta tiden från bygget.

1. **Vid varje ändring körs bara det som ändrats.** Kör grinden för den del som ändrats, till exempel ett tema, ett delkapitel eller en podd (`--bara=…`), inte för hela boken.
2. **Bara layoutkontrollerna vid ändringar.** Det som kontrolleras är sidor som spricker, avklippt text, tunna sidor och JS-fel. Tidsmätningen (brytningstid) körs inte.
3. **Ändringar som inte påverkar layouten** kräver ingen grind. Det gäller till exempel text i en AI-prompt, vilken skrivmodell en uppgift visar och metadata. En skärmbild av den ändrade sidan räcker.
4. **Hela grinden** (alla delar, med tidsmätning) körs bara
   - när Joachim ber om det,
   - före en push som ändrar delade filer (bokskal, motorer, gemensam CSS, komponenter) eller flera böcker samtidigt,
   - och annars en gång i veckan.
5. **Godtagna avvikelser skrivs in i grinden.** När Joachim har godtagit en avvikelse, till exempel en tunn sida, skrivs den in i grindens undantagslista med datum och beslut. Då ger den inte rött igen och behöver inte frågas om.
6. **Mätbrus:** om tidsmätningen går över gränsen i en enda storlek, och det är olika storlekar mellan körningarna, räknas det som mätbrus och stoppar inte en push.

---

## Regel: Öva och Plugg till prov (Joachim 2026-12-29–30, gäller alla ämnen i plattformen)

**Öva i varje delkapitel** har alltid samma delar:
- Begreppskort (flipcards).
- Färdighetsträning: högst fem uppgifter, en grunduppgift per viktig färdighet. Alla delkapitel har färdighetsträning, också de som har ett verktyg.
- Interaktiva verktyg och modeller där de finns, till exempel Atombyggaren i kemi och namngeografin i geografi. Ett verktyg får ett eget kort efter Färdighetsträning.
Öva har inga bokfrågor och inga NP-liknande frågor. De ligger i Plugg till prov eller i frågebanken.

**Plugg till prov** står sist på kapitelsidan, med en stjärna i stället för nummer och en rad som beskriver innehållet. Sidan har pluggböcker där några delkapitel slås ihop, i ordning I, II, III. En pluggbok heter det den handlar om, utan nummer i namnet.

**En pluggbok** byggs som en temasida i samhällskunskapens Inför slutprovet, med korten:
- Läsa: en sammanfattning av delkapitlen.
- Podd: senare. Kortet är dimmat tills podden finns.
- Uppgifter: cirka 15 NP-liknande frågor. Det är huvudboken.
- Färdighetsträning: en egen bok med resten av delkapitlens färdighetsuppgifter, som extra träning. Den får vara längre.
Under korten står beskrivning, centralt innehåll och kärnbegrepp. Pluggboken har inga NP-originaluppgifter.

**Repetition:** senare kapitel får en sista pluggbok utan siffra med de tidigare kapitlens sammanfattningar och cirka 15 NP-liknande frågor ur frågebanken. Eleven stannar i sitt kapitel: den tidigare sammanfattningen öppnas inne i repetitionsboken, och Stäng leder tillbaka till repetitionsboken, aldrig till det tidigare kapitlet. Varje text finns bara i en fil.

**Plugg inför slutprov** (åk 9) har NP-originaluppgifter och egna NP-liknande frågor, som inte är desamma som pluggböckernas.

**Frågebanken** (frågor som inte kom med i urvalen) är lärarens och ligger inte i boken eller i repot.

---

## Vad detta repo är

Samhällsboken är en **läsebok** i Alphaskolans lärplattform, i geografi/historia-familjen. Den är **inte** matematikmotorn: ingen moment/öva/prov-struktur.

- **Innehållsramen** är Historiabokens (`jb873/Historiabok`, den här filen bygger på dess CLAUDE.md).
- **Referensimplementationen** att kopiera komponenter rakt av från är Geografibokens (`jb873/Geografibok`).
- **Bokformatet** (bläddringsbara böcker) är bokmotorn i [`bokskal/`](bokskal/). **Fysiks motor är standarden** (Joachims beslut 2026-11-22), kopierad ordagrant från Fysikbok 5a53cf6 (2026-11-25, med repetitionsboken, övningarna med kolumn-krysset, uppgiftens bild och citat, efterpasset och de öppna uppgifternas uppslag) — inte Geografis äldre kopia. Motorns handbok är Fysiks README, här [`bokskal/README.md`](bokskal/README.md).
- **Enkällig motor:** motorn ändras aldrig här. Ändringar görs i Fysikbok och kopieras hit byte för byte (se `PLATTFORMS-ANDRINGAR.md`).
  **Undantag (Joachim, 2026-11-25):** flervalet (`slag: 'flerval'`, med delningsregeln `upgMinst`) lucktextens `olika` (luckor i valfri ordning, inte samma begrepp två gånger) Medias källtexter och tabeller (se *Media-stimulus* nedan) och tema IV:s tre uppgiftstyper (urvalet, matchningen och kolumn-kryss med fler än tre kolumner, se nedan) och den staplade kryssrutan (2026-11-26, se *Kolumn-kryss*) är byggda i Samhälles kopia, liksom lagningen av marginalen vid "Fortsätter på nästa sida" (2026-11-26: blocket före raden får ingen marginal under; Samhälles grind mäter sidorna som eleven ser dem, efter efterpasset) och av en punkt sist på sidan (2026-11-26: ingen marginal under), och det öppna svaret över hela uppslaget (2026-11-29, uppgiftskomponenten; enligt Joachim inte en del av Fysik-deltat), och piloterna Ladda ned PDF (`bokskal/pdf/`) och `Bok.kopieraTillAI` för elevboken (2026-12-04, se *Piloterna i samhällsboken*), eftersom fysiksessionen äger Fysik-mappen tills order 38 är klar. Till dess avviker `bokskal/bok.js`, `bok.css` och `README.md` från Fysikbok 5a53cf6; det infälls i Fysiks motor senare och kopieras sedan hit som vanligt.

---

## Plattformen — vad är låst

### Fonter (LÅST på plattformsnivå)
- **Display/rubriker:** Marcellus SC
- **Brödtext:** EB Garamond
- Får ALDRIG ändras. Plattformsregeln är att eleven ska känna igen Alphaskolan omedelbart oavsett ämne.

### Bas-palett (LÅST)
- `--paper: #ece2c8`
- `--paper-light: #f4ecd6`
- `--ink: #1b2a36`
- `--brass: #b8902a` (motsvarar plattformens `--as-gold`)
- `--blood: #6e2e1e`
- `--terra: #b06a3a`
- `--land: #5e7a3e`
- `--ocean: #1e5c7a`
- `--muted: #6b5e4c`
- `--ink-blue: #4a6a85`

### Komponenter (LÅSTA mönster — kopiera från Geografi)
Följande komponenter implementeras enligt Geografibokens kanoniska mönster:
- `.flikar-rad` med fyra flikar: **Föreläsning**, **Läs** (default), **Öva**, **Elevboken**
- `.bildguide` (brass-kant, 👁), `.karnpunkter` (terra-kant, 🎯), `.fordj-kort`, `.kort-grid`
- `.niva-valjare` med tre nivåer: 📗 Enkel / 📘 Standard (default) / 📕 Fördjupning
- `.underdel-valjare` (A/B/C/D inom Läs-fliken)
- `.begrepp-kort` med dynamisk upplåsning (8 ord, inga nyckelord)
- Elevbok med ramar i webben + print-CSS (16px webb, 11px print)
- Självskattning med fyra alternativ (Kan/Osäker/Kan ej/Ej bedömt), grupperade begreppsmoment, expandbara förtydliganden
- Export/Import via `elevdata-overforing.js`
- `.brodsmulor`, `.kapitel-kort`, `.resurs-kort`

**Bokformatet:** delkapitelsidan och böckerna byggs av `bokskal/` — en sida är en mapp med `index.html` (mallen ordagrant) och `delkapitel.js` (bara data). Se `bokskal/README.md`. Motorn är fryst; ändringar i den är motorarbete och kräver Joachims godkännande.

---

## Samhällskunskap-specifikt

### Beslutat (Joachim, 2026-11-22)
- **Motorn:** Fysiks (se ovan).
- **Repetitionsböckerna:** en nivålös bok av en femte sort fristående bok, *repetitionsbok* (`repetitionsbocker` i `delkapitel.js`, adress `#repetition-<id>`, omslagets överrad "Repetition", kortet först i Läs utan rubrik). Sorten bor i Fysiks motor (Fysikbok 3c3cc86) och är kopierad hit.
- **Mappform:** Fysiks, två mappar djupt: `infor-slutprovet/index.html` (kapitelindex) och `infor-slutprovet/<tema>/` (en sida per tema, mallen ordagrant).
- **Prefix:** `sam`. Varje `id` i `delkapitel.js` börjar med `sam-`.
- **Omslag:** inget nu (ingen `kapitel`-rad, inget motiv).
- **Etiketter:** "Kommer snart" där texten är fri (startsidan, kapitelindex); motorns egen "kommer" på en tom bok lämnas som den är.
- **Signaturfärg:** plommon/aubergine, samhällets enda ämnesegna färg; allt annat formspråk är plattformens delade (papper, bläck, typsnitt, mässing). Den bor i [`css/bok-samhalle.css`](css/bok-samhalle.css), som laddas efter motorn (Geografis mönster med `bok-geografi.css`).
  **Nyansen är C, djup aubergine `#5b2f4e`** (8,3:1 mot papperet), vald på ögat i färgprovet [`verktyg/fargprov/index.html`](verktyg/fargprov/index.html) (A `#7d4a6c`, B `#6e3d5e`, C `#5b2f4e`).
- **Grinden:** kontrolläget (`?kontroll`) körs per sida. Delningen av grinden (en motordel som följer med motorn och en del per bok) är ett eget spår, inte här.
- **Övningarna (Joachim, 2026-11-23):** NP-liknande uppgifter per tema i en egen bok bredvid repetitionsboken på temasidan (`repetitionsbocker`, adress `#repetition-ova-<tema>`), byggda med motorns delade övningskomponent, blocktypen `uppgift` (se `bokskal/README.md`, *Övningar*; i motorn sedan Fysikbok 6297bbf). Bara tre slutna typer: lucktext, Ja/Nej och stämmer/stämmer inte. Efter Rätta: ✓/✗ per rad och antal rätt, utan facit och utan E/C/A. Eleven ser aldrig nivå eller belägg: raden "Uppgiften ger möjlighet att visa belägg för nivå …" ur källan står inte i någon övningsbok, lika lite som i Nationella prov-böckerna (Joachim, 2026-11-26; `verktyg/md-till-uppgifter.js` hoppar alltid över den). Lucktexten: eleven skriver, generöst rättat (stora och små bokstäver, bestämd form). De öppna: uppgiften, skrivmodellen (Redogöra, och Resonera för resonera-uppgifter; inte bedömnings- och nivådelarna), en svarsruta och en knapp som kopierar AI-mallen med svaret ifyllt.
- **Temasidan är ingången (Joachim, 2026-11-24):** "Temasidan är ingången. Startsidans kort leder till temasidan. Överst på temasidan väljer eleven Läsa (repetitionsboken) eller Öva (övningsboken, där den finns)."
  - Så är det byggt, utan något nytt i motorn: startsidans och kapitelindexets kort går till `<tema>/index.html`. Överst på temasidan står motorns kort för fristående böcker; repetitionsboken heter "Läsa: <tema>" och övningsboken "Öva: <tema>", och kortet visar titeln.
  - Senare (inte nu): Läsa och Öva som lägen i samma bok, en växel inne i boken. Det är en medveten ändring i motorn som beställs för sig.
- **Uppslaget i övningsboken (Joachim, 2026-11-24, väg 3):** motorns efterpass styr vänster- och högersidor (`till`, se `bokskal/README.md`, *Vänster- och högersidor*). Kryssuppgifterna (tvåval) börjar på en vänstersida; i de öppna står skrivmodellen till vänster och svarsrutan överst till höger. Där en sida annars hamnar fel står en utfyllnadssida "Fortsätter på nästa sida", och samma rad står längst ned på en högersida där uppgiften fortsätter. Eleven ska aldrig tro att uppgifterna tagit slut. Gränsen: en bok med `till` får inte ha figurer eller formler.
  - **De öppnas uppslag (Joachim, 2026-11-25, ersätter samma dags kompakta regel):** uppslag 1: uppgiftstexten på vänstersidan och skrivmodellen på högersidan; uppslag 2: svarsrutan. Texten börjar på en vänstersida, modellen flödar direkt efter – aldrig en tom sida mellan text och modell – och svarsrutan börjar på ny sida. Efter svarsrutan kan en utfyllnadssida bli kvar ("blir det en sida till gör det inget"). Motorn: `till: 'uppslag'` i den öppna uppgiften (Fysikbok 5a53cf6). Tema II NP 8 har en text som är längre än en sida: där står modellen till vänster och svarsrutan till höger på uppslaget efter texten.
  - Inte nu: lucktexten helt på ett uppslag (a). Väljs när det mätts om ett smalare fält räcker.
  - **Svaret över hela uppslaget (Joachim, 2026-11-29):** svarsrutan är två fält, ett per sida i uppslaget, som tillsammans är ett svar: vänsterfältet under "Ditt svar" fyller vänstersidan, högerfältet med markören "forts." fyller högersidan, och knappen och hjälpen står under högerfältet. Inget autoflöde. *Kopiera till AI-återkoppling* fogar ihop fälten; är högerfältet tomt kopieras bara vänster. Den tomma högersidan med "Fortsätter på nästa sida" efter svaret försvinner. Mobilen (en sida per skärm): ett fält, som förut. De tre vars text är längre än en sida, så att svaret börjar på en högersida (Styrelseskick NP 8, Media NP 9 och 10), har ett fält, som förut (`ettFalt` i `TEMAN`, `verktyg/md-till-np.js`). Samma regel sedan 2026-11-29 för Livskunskap NP 8 och Ekonomi och omvärld NP 9, 10 och 14 (svaret börjar på en högersida i alla fönster; Code, preliminärt). En ändring i uppgiftskomponenten i Samhälles motorkopia, inte i Fysik-deltat (PLATTFORMS-ANDRINGAR).
- **Nationella prov-boken (Joachim, 2026-11-24):** de sju riktiga NP-uppgifterna (Del A ur det samlade materialet, ordagrant med NP:s facit) i en egen interaktiv bok, skild från Öva-boken, som ett tredje kort på temasidan (tema I). Samma övningskomponent, inga nya typer, inget nytt i motorn; samma uppslag (väg 3). De slutna rättas mot NP:s facit (gränserna E/C/A används inte: eleven ser antal rätt, aldrig nivå). De öppna: skrivmodellen, A-kriteriet ur NP:s matris och samma AI-mall som Öva-boken. **NP:s A-exempel publiceras aldrig** (prompt, källkod eller historik); verktyget stoppar om en rad ur något A-exempel skulle stå i boken. Uppgift 6–7 (befolkning, gränsar mot geografi) är med tills Joachim säger annat. Bilderna i Del A: en uppgifts bild står i uppgiften som **`uppgiftsbild`** (`slag: 'bild'`, se nedan), bara när Joachim godkänt bilden. Uppgift 3: ingen bild (© UNHCR, publiceras inte). Uppgift 6: väntar på en karta som visar befolkningsfördelningen (bilden i NP-PDF:en är bara Sveriges kontur).
  - Bekräftat av Joachim 2026-11-24: etiketten **"Nationella prov"** och böjningslistan i lucktexten (`BESTAMD` i `verktyg/md-till-np.js`: asylen, flyktingen, visumet, migrationen, integrationen, segregationen, emigrationen; Migrationsverket bara som det står). Listan är låst.
- **Kolumn-kryss (Joachim, 2026-11-24, godkänt):** den enda självrättande kryss-typen i den delade övningskomponenten (`slag: 'kryss'`): 2–3 kolumner och raderna som data, och en uppgift kan ha flera block med egna kolumner och en egen text före raderna (`delar`). Täcker Ja/Nej, Stämmer/Stämmer inte, Stödjer/Stödjer inte, demokrati/diktatur/varken, monarki/republik, direkt/representativ. NP:s regel "alla kryss i samma kolumn = ogiltigt" behålls per uppgift där NP anger den; ett kryss per rad, så "två kryss" uppstår inte. Rätta: ✓/✗ per rad och antal rätt, utan facit och utan E/C/A. Ja/Nej och stämmer i tema I är flyttade hit (tvåvalet finns inte längre). En citerad ingång i en uppgift är `slag: 'citat'` (uppgift-internt, som bilden). Motorn: Fysikbok 8aecb03.
  - **Staplad kryssruta (Joachim, 2026-11-26):** kolumn-kryss med långa kolumnrubriker (flera ord eller en mening) visas staplade, med en kryssruta per rad under påståendet; korta står sida vid sida; gränsfall sida vid sida. Taggas per kolumn-uppsättning (`staplad: true` på blocket; `staplad` i `TEMAN`, `verktyg/md-till-np.js`), inte per uppgift. Ett kryss per rad, Rätta och ogiltig-reglerna oförändrade. Staplade: tema II NP 1 (A13, demokrati/diktatur/varken) och NP 3:s första block (Vanligare i en demokrati/diktatur); allt annat sida vid sida. Byggt i Samhälles motorkopia (PLATTFORMS-ANDRINGAR). Utseendet väntar på Joachims bekräftelse.
  - Undantag sedan 2026-11-25: NP:s "kryssa för den förklaring som passar bäst" (fyra alternativ per begrepp) är flervalet, `slag: 'flerval'`, en egen typ (se *Tema III*).
- **Tema II Styrelseskick (Joachim, 2026-11-24):** Läsa, Öva och Nationella prov på temasidan, som tema I. Öva: Joachims sex NP-liknande (`NP-liknande_Styrelseskick_v2.md`, `verktyg/md-till-uppgifter.js`); Nationella prov: de åtta NP-uppgifterna med NP:s facit (`NP_styrelseskick_med_bedomning_v2.md`, `verktyg/md-till-np.js`). Samma skrivmodell och AI-mall. Inga A-exempel i böckerna.
- **Tema III Lag och rätt (arbetsorder 2026-11-25):** Läsa, Öva och Nationella prov på temasidan, som tema I och II. Öva: Joachims sex NP-liknande (`NP-liknande_Lag_och_ratt.md`); Nationella prov: NP-uppgifterna med NP:s facit (`NP_lag_och_ratt_med_bedomning.md`), Samma verktyg, skrivmodell och AI-mall. Inga A-exempel i böckerna. NP 1 (2017 B4) har två rader med två luckor: varje lucka blir en rad i lucktexten (ett skrivfält per rad), så att orden står ordagrant i ordning. NP 3 (2018 B5): NP:s regel om alla kryss i samma kolumn står i uppgiften och gäller. NP 2 (2018 A3 Juridiska begrepp) är flerval (`slag: 'flerval'`, Joachims beslut 2026-11-25): ett kryss per begrepp bland dess fyra alternativ, rättat mot NP:s facit; NP-boken har uppgift 1–5.
  - **Bekräftat av Joachim 2026-11-25:** böjningslistorna i Öva 2 (`TEMAN['lag-och-ratt'].bestamd` i `verktyg/md-till-uppgifter.js`) och NP 1 (samma i `verktyg/md-till-np.js`) är låsta. NP 1 "fängelse eller dagsböter": valfri ordning (inte NP:s strikta), men inte samma begrepp två gånger (`utbytbara` i verktyget, `olika` i motorns lucktext, Samhälles kopia). NP 5 (Fotboja): ingen bild (dekor, och ett foto på en namngiven person). Flervalets delningsregel (`upgMinst`, minst en rad per sida, bara för flerval) är godkänd.
- **Media-stimulus (Joachim, 2026-11-25):** källtexter och tabeller som eleven läser för att lösa uppgiften står i uppgiften, före svarsdelen, med fyra tillägg i Samhälles motorkopia (`bokskal/README.md`, *Övningar*; PLATTFORMS-ANDRINGAR): (1) ett långt citat delas mellan sina stycken, minst två per sida, källraden med det sista, och ett stycke kan vara en punktlista; (2) `slag: 'tabell'` (rubrik, text före, rader, källrad) är en enhet som aldrig delas, som uppgiftens bild, och citatet har en egen `rubrik` ("Text 1", "Källa 3"); (3) understrecksregeln (F_N) gäller inte i källtexter, tabeller och källrader; (4) långa kolumnnamn i kolumn-krysset bryts på två rader. **NP 4 (2016 B8):** två kolumn-kryss, ett per text, med var sin Rätta ("x av 6"), ingen gemensam knapp. Båda verktygen läser källtexterna (citat med rubrik, listor och källrad) och tabellerna ur markdown (`lasStimulus` i `verktyg/uppgifter-gemensamt.js`), och NP-verktyget läser kryss som står i en markdowntabell (☐).
- **Tema V Media (arbetsorder 2026-11-25):** Läsa, Öva och Nationella prov på temasidan, som tema I–III. Öva: Joachims sex NP-liknande (`NP-liknande_Media_v2.md`; uppgift 2 är flerval); Nationella prov: de fjorton NP-uppgifterna med NP:s facit (`NP_media_med_bedomning_v2.md`; 1 flerval, 2–5 kolumn-kryss, 6–14 öppna). Alla bilder utelämnas (dekor eller ©: de fyra fotona i NP 1, nyhetsstudion i NP 6). Efter NP 1 står en notis (en ruta, som "Tips i provet", Joachims text 2026-11-25): "Obs: Sedan 2019 betalas public service med en avgift via skatten, inte med licens. Presstöd heter numera mediestöd. Facit följer provet från 2018." (`notiser` i `TEMAN`, `verktyg/md-till-np.js`); facit och kryss oförändrade. Ingen lucktext, alltså ingen böjningslista. Inga A-exempel i böckerna, inte heller självmordsexemplet i NP 14; verktygen stoppar också om något annat som citeras i bedömningen (NP 9:s exempelsvar) skulle stå i boken.
- **Tema IV:s uppgiftstyper (Joachim, 2026-11-25):** i Samhälles motorkopia (`bokskal/README.md`, *Övningar*; PLATTFORMS-ANDRINGAR): (1) kolumn-kryss med N kolumner (NP 5: Skola/Kommun/Riksdag/EU); (2) **urvalet** (`slag: 'urval'`, NP 1 Grundlagar): eleven kryssar de rätta i en lista, Rätta ger ✓/✗ vid varje markerat och antal rätt av de rätta, fler kryss än `hogst` är ogiltigt; (3) **matchningen** (`slag: 'matchning'`, NP 4): en lista att välja begreppet ur vid varje förklaring, begreppen i en ruta före (valda tonas), exempelraden med begreppet ifyllt; samma begrepp två gånger är fel på båda. Interaktionen är låst (Joachim, arbetsordern 2026-11-26). Markeringen efter Rätta står med knapparna eller listan, så att raden inte växer (det rättade också tre-kolumnskrysset i tema II NP 1: bara den boken bryts annorlunda).
- **Tema IV Beslutsfattande, Nationella prov (arbetsorder 2026-11-26):** Läsa, Öva och Nationella prov på temasidan, som tema I–III och V. De tio NP-uppgifterna med NP:s facit (`NP_beslutsfattande_med_bedomning.md`). Typerna står i ordern, inte i md:ns Typ-rad (`typer` i `TEMAN`, `verktyg/md-till-np.js`): 1 urval (högst fyra kryss), 2 lucktext med ordruta, 3 flerval (fem alternativ, tolv rader), 4 matchning, 5 kolumn-kryss Skola/Kommun/Riksdag/EU, 6–7 kolumn-kryss stämmer/stämmer inte, 8–10 öppna. Ogiltig-reglerna oförändrade: alla kryss i samma kolumn sätts av verktyget där NP nämner den (NP 5 och 7). Böjningslistan i NP 2 (`TEMAN.beslutsfattande.bestamd`) är Joachims, låst. Efter NP 8 står en notis (Joachims text, med gränsen ur kapitlets sammanfattning): "Obs: Reglerna håller på att ändras. Från den 1 april 2027 krävs dessutom att minst hälften av alla ledamöter röstar ja i det första beslutet och minst två tredjedelar i det andra. Kravet på två beslut med ett riksdagsval emellan gäller fortfarande. Mer står i kapitlets sammanfattning." Ingen notis om landsting/region (NP 3 och 4) eller värnplikt/Nato (hör till A-exemplet i NP 9). Inga bilder, inga A-exempel.
- **Tema IV Beslutsfattande, Öva (arbetsorder 2026-11-26):** Joachims sex NP-liknande (`NP-liknande_Beslutsfattande.md`, `verktyg/md-till-uppgifter.js`): 1 kolumn-kryss Ja/Nej, med facit som Joachims radmappning (Ja 1, 3, 6, 7, 9; Nej 2, 4, 5, 8; `facitrader` i `TEMAN`, md:ns facit är beskrivande); 2 lucktext; 3 kolumn-kryss stämmer/stämmer inte (alla kryss i samma kolumn = ogiltigt, ur texten); 4–6 öppna, skrivmodellen satt per uppgift (`modell` i `TEMAN`): 4 och 5 Redogöra, 6 Resonera. Böjningslistan i uppgift 2 (`TEMAN.beslutsfattande.bestamd`) är Joachims, låst. Inga notiser, inga bilder, inga A-exempel.
- **`uppgiftsbild` (Joachim, 2026-11-24):** en bild som hör till en uppgift (kartan, diagrammet) är en del av övningskomponenten, ingen figur: `{typ: 'uppgift', slag: 'bild', bild: {fil, bredd, hojd, beskrivning, kalla}}`, där den står i uppgiften (i en NP-uppgift före "Tips i provet", som på provet). Den följer inte figurens uppslagsregel och får stå i en bok med `till`; gränsvakten stoppar fortfarande lösa figurer och formler. Måtten i data, högst 45 % av sidhöjden. Återanvändbar för alla ämnens NP. Motorn: Fysikbok a0274dd.
  - **A-exemplen publiceras aldrig:** varken i prompten eller i källkoden. AI:n bedömer mot A-kriteriet och skrivmodellen. Facit i källkoden är accepterat (övningar, inte prov).
  - **Del A (original-NP)** publiceras bara om Joachim säger till och ligger inte i repot.
  - Strular fri-texten i lucktexten byts den mot att välja bland begreppen.
  - **Böjningslistan** (godkända bestämda former, `BESTAMD` i `verktyg/md-till-uppgifter.js`) är bekräftad och låst (Joachim, 2026-11-24). Ändras bara på hans beslut.
- **VI Ekonomi och omvärld och VII Livskunskap (arbetsorder 2026-11-29):** först bara Läsa; VI och VII fick Öva och Nationella prov samma dag (se nedan). "Extra viktigt"-texten kommer senare. VI (det gamla tomma "Samhälls- och privatekonomi") har två Läsa-böcker, *Läsa: Globalisering och ekonomi* och *Läsa: Internationellt samarbete* (`BOCKER` i `verktyg/md-till-repetitionsbok.js`: `kallor/<bok>.md` blir `innehall/<bok>.js`); VII har en, *Läsa: Livskunskap*. Mappen och id för VI behåller det gamla namnet (`samhalls-och-privatekonomi`; id är nyckeln för det eleven sparat). Källorna är Joachims faktakollade v2-filer.
  - **Långa stycken delas i källan (Joachim, 2026-11-29):** motorn delar aldrig ett stycke, och styckena i v2-filerna var upp till 1118 tecken (längre än en sida i 1366×633). I `kallor/<bok>.md` står därför styckebrytningar i varje stycke över 600 tecken, bara mellan meningar och vid ett skifte i texten; inga ord är ändrade, och originalet i `kallor/original/` är orört. Väntar på Joachims granskning.
  - **"Källor för aktuella uppgifter"** står sist i varje bok som en punktlista. En webblänk blir sin länktext (Joachim, 2026-11-29): motorn har inga länkar ut ur boken.

- **Tema VII Livskunskap, Öva och Nationella prov (arbetsorder 2026-11-29):** Läsa, Öva och Nationella prov på temasidan, som tema I–V.
  - **Öva:** Joachims sex NP-liknande (`NP-liknande_Livskunskap.md`, `verktyg/md-till-uppgifter.js`): 1 och 2 flerval med fem alternativ (tio deluppgifter var), 3 flerval med fyra alternativ (åtta deluppgifter, numrerade 1–8, "mest troliga konsekvens"), 4–6 öppna, skrivmodellen satt per uppgift (`modell` i `TEMAN`): 4 Redogöra, 5 och 6 Resonera. Förlagan i hakparentes efter titeln ("[förlaga 2018 B10]") är Joachims anteckning och står inte i boken.
  - **Nationella prov:** de åtta NP-uppgifterna med NP:s facit (`NP_livskunskap_med_bedomning.md`, `verktyg/md-till-np.js`; typerna i `typer` i `TEMAN`): 1 kolumn-kryss Stämmer/Stämmer inte (provets kolumner; facit säger "Kan stämma", `facitKolumn`), med ogiltig-regeln ur texten; 2 flerval, fem alternativ, tio deluppgifter (alternativen står på samma rad i md:n); 3–8 öppna, skrivmodellen efter md:ns Typ-rad: 3, 4 och 8 Resonera, 5–7 Redogöra. Joachims anteckning om spalterna i uppgift 2 står inte i boken (`anteckningar`). Inga bilder (de tre i uppgift 2 är dekor, en licens okontrollerad).
  - **Notisen i NP 2 (Joachim, 2026-11-29):** "Obs: c) Sedan 2019 finns ingen karensdag. I stället görs ett karensavdrag, som motsvarar ungefär en dags sjuklön." (md:ns not ordagrant) efter uppgiften, som i Media NP 1, med "c)" först så att det syns vad den gäller. Motorns flerval har ingen ruta mellan två rader, och före flervalet hamnade rutan ett uppslag före c. Facit oförändrat (karensdag).
  - Ingen lucktext, alltså ingen böjningslista. Inga A-exempel och inga bedömningsanvisningar i böckerna.

- **Tema VI Ekonomi och omvärld, Öva och Nationella prov (arbetsorder 2026-11-29):** en gemensam Öva-bok och en gemensam Nationella prov-bok för hela avsnittet; temasidan har fyra kort: Läsa (Globalisering och ekonomi), Läsa (Internationellt samarbete), Öva, Nationella prov. Globalisering och ekonomi först, Internationellt samarbete sedan, numrerat i följd (verktygen tar flera källfiler, temat sist).
  - **Öva (1–12):** `NP-liknande_Globalisering_och_ekonomi_v2.md` (1–6) och `NP-liknande_Internationellt_samarbete.md` (7–12): 1, 2, 7, 8 flerval med fem alternativ (tio deluppgifter), 3 och 9 flerval med fyra ("mest trolig konsekvens", åtta deluppgifter), öppna 4 och 5 Redogöra, 6 Resonera, 10 Redogöra, 11 och 12 Resonera (`modell` i `TEMAN`). Deluppgifterna a), b) i en öppen uppgift står rad för rad.
  - **Nationella prov (1–14):** `NP_globalisering_och_ekonomi_med_bedomning.md` (1–13) och `NP_internationellt_samarbete_med_bedomning.md` (14, 2018 A9). 1 flerval utifrån modellen (Joachims funktionella modell `bilder/kretslopp.svg`, pilarna 1–10 som i provet, facit oförändrat), 2 flerval utan fråga (ordet som inte passar in, nio grupper), 3 och 4 lucktext med begreppsruta, 5 flerval (mest trolig konsekvens), 6 kolumn-kryss Stämmer/Stämmer inte (13 rader, ogiltig-reglerna ur texten), 7–14 öppna: 7, 8, 12 Redogöra, 9, 10, 11, 13, 14 Resonera (`modell` i `TEMAN`, stämmer med md:ns Typ-rad). NP 9: de två Gapminder-diagrammen (1961 överst) som uppgiftsbilder med källraden "Fritt material från www.gapminder.org". NP 11: SVT-notisen som källtext. Dekorbilderna i NP 6 och 8 är inte med. NP 14: notisen "Obs: Ingångstexten är från 2016. Sverige hade länge målet att ge 1 procent av BNI i bistånd, men regeringen övergav målet 2023. Biståndsbudgeten för 2026 är 53 miljarder kronor." direkt efter ingångstexten (`vid` i `notiser`). Inga A-exempel och inga bedömningsanvisningar i böckerna. Se *Obeslutat* 4.
  - Böjningslistan för VI (verktyg/md-till-np.js rad 144–149) är granskad 2026-12-02: alla 21 luckor i NP 3 och NP 4 godtar facit i obestämd form; bestämd form godtas också, eftersom NP bedömer begreppet och inte böjningen. Olika-regeln behövs inte (varje lucka har eget facit).

- **Nivåregler för Samhällsboken (Joachim, 2026-12-01; avviker från Leveransguidens DEL 2 och DEL 3):**
  - **Enkel är uppackad och mer förklarande, inte kortare.** Den får vara längre än Standard.
  - **Fördjupning förbereder för gymnasiet och får ha bilder.**
- **Kapitlet Demokrati, avsnitt I Demokrati och diktatur (arbetsorder 2026-12-02, beslut efter steg 1):** det första fulla kapitlet, med tre nivåer och elevbok. Mappen `demokrati/` (kapitelindex) och `demokrati/demokrati-och-diktatur/` (avsnittssidan, mallen ordagrant); avsnitt II se nedan. Startsidan har kortet Demokrati först under Innehåll; Inför slutprovet står sist.
  - **Källorna** (Joachims v3, enkel och fördjupning, och `elevbok-demokrati-v3.md`) ligger ordagrant i `kallor/demokrati/`. `node verktyg/md-till-delkapitel.js` skriver texterna (`innehall/<text>/<nivå>.js`) och elevbokens `data/fragor.json`, och stoppar om en text inte står ordagrant. Skriv aldrig i de filerna för hand.
  - **Texterna** är motorns "en bok per text" (`texter`): A Demokratins kännetecken, B Så skyddas demokratin, C Diktaturens kännetecken, D Livet utan fri- och rättigheter (källornas 1.1–1.4). Motorns A–D och "Avsnitt I" står kvar, ingen motorändring. Raderna Kapitel/Delkapitel/Nivå är metadata och står inte i boken.
  - **Ett avsnitt per text:** kärnpunkterna först, som motorns ruta med rubriken "🎯 Kärnpunkter" (ingen motorändring), sedan de sex påståenderubrikerna ordagrant med brödtexten, och sist länken till Elevboken. Kursiv finns inte i motorn och står som vanlig text; orden står kvar.
  - **Bilder:** inga än. Fördjupningens rader "Bildförslag:" och "Bildtext:" står inte i boken; Joachim gör bilderna.
  - **Elevboken:** plattformens elevbok, `plattform/` kopierad byte för byte ur Fysikbok 0c26430 (som är Geografibok cd9251d med prefixet som parameter), med Samhällets prefix `sam-elev-`. Sidan `elevbok.html` har källans inledning ordagrant överst och fem delar: A–D (källans 1.1–1.4, med textens titel) och sist Resonera, som hör till avsnittet. Frågetypen står först i frågetexten, ordagrant som i källan ("Begrepp: Förklara med egna ord: …"); alla frågor har plattformens `typ: "grund"`. "Delkapitel 1" i källans rubriker följer motorns benämning, "Avsnitt I". Grindens elevbokskontroll gäller `sam-elev-`.
  - **Undertiteln** (Joachim 2026-12-02): "demokratins kännetecken, skyddet för demokratin, diktatur och livet utan fri- och rättigheter". Grinden kräver fortfarande en undertitel i avsnittssidans banner.
- **Kapitlet Demokrati, avsnitt II Folkstyre och påverkan (Joachim 2026-12-02):** byggt exakt som avsnitt I, med samma verktyg, komponenter och beslut. Mappen `demokrati/folkstyre-och-paverkan/`, delkapitel 2; kortet II på kapitelindexet är en länk.
  - **Undertiteln:** "demokratins idéer och framväxt, direkt och representativ demokrati, ideologier och påverkan".
  - **Källorna** (bara dessa versioner): Standard är v2 i 2.1 och 2.2 och v3 i 2.3 och 2.4 (`standard: 'v2'` på texten i `AVSNITT`, `verktyg/md-till-delkapitel.js`), samt enkel och fördjupning. Texterna: A Demokratins idéer och framväxt, B Direkt och representativ demokrati, C Ideologier och partier, D Att påverka mellan valen (källornas 2.1–2.4).
  - **Elevboken:** `elevbok-demokrati-v4.md`, delkapitel 2: A–D och sist "Resonera – avsnitt II". Avsnitt I:s elevbok byggs fortfarande ur v3 och är oförändrad (v4 har samma frågor i delkapitel 1).
- **Kapitlet Beslutsfattande, avsnitt I Sveriges styrelseskick (arbetsorder 2026-12-03):** byggt exakt som kapitlet Demokrati, med samma motor, mall, verktyg, komponenter och beslut (kärnpunktsrutan, ett avsnitt per text, motorns A–D och "Avsnitt I", kursiv som vanlig text, metadata- och Bildförslag-/Bildtext-raderna står inte i boken). Mappen `beslutsfattande/` (kapitelindex: kortet I är en länk, II Kommun och region och III EU och Norden tonade "Kommer snart") och `beslutsfattande/sveriges-styrelseskick/` (avsnittssidan, mallen ordagrant). Startsidan har kortet Beslutsfattande efter Demokrati under Innehåll; Inför slutprovet står sist. Obeslutat 6, 7 och 8 gäller även här.
  - **Undertiteln:** "styrelseformer och maktdelning, riksdagen och valen, lagstiftning och budget, regeringen och myndigheterna".
  - **Källorna** (Joachims, ordagrant i `kallor/beslutsfattande/`): Standard är v2 i alla fyra texterna (`standard: 'v2'` i `AVSNITT`, `verktyg/md-till-delkapitel.js`), samt enkel och fördjupning. Texterna: A Demokratier kan styras på olika sätt, B Riksdagen och valen, C Från förslag till beslut, D Regeringen och myndigheterna (källornas 1.1–1.4). Text-id är källfilens namn, som i Demokrati.
  - **Elevboken:** `elevbok-beslutsfattande-v4.md`, delkapitel 1: A–D och sist "Resonera – avsnitt I".
- **Kapitlet Beslutsfattande, avsnitt II Kommun och region (arbetsorder 2026-12-05):** byggt exakt som avsnitt I, med samma motor, mall, verktyg, komponenter, beslut och bilder (blocktypen `bild`, i Enkel med `guide`). Mappen `beslutsfattande/kommun-och-region/` (avsnittssidan, mallen ordagrant), delkapitel 2; kortet II på kapitelindexet är en länk. Avsnitt I är oförändrat, och dess elevbok byggs fortfarande ur v4. Obeslutat 6, 7 och 8 gäller även här.
  - **Undertiteln:** "självstyre, kommunens pengar, hur kommunen styrs och att påverka lokalt".
  - **Källorna** (Joachims, ordagrant i `kallor/beslutsfattande/`): Standard är v2 i alla fyra texterna, samt enkel och fördjupning. Texterna: A Kommuner och regioner har självstyre, B Kommunens pengar, C Så styrs en kommun, D Att påverka lokalt (källornas 2.1–2.4).
  - **Elevboken:** `elevbok-beslutsfattande-v5.md`, delkapitel 2: A 6, B 6, C 7, D 6 frågor och sist "Resonera – avsnitt II" (1).
  - **Bilderna:** bildlistan `bildlista-beslutsfattande-avsnitt2-v2.md` (bara v2). A `vem-ansvarar-for-vad.webp` och D `fyra-satt-att-paverka.webp` är Joachims bilder (i Hämtade filer `vem_ansvarar_for_vad.webp` och `paverka_mellan_valen.webp`, bytelika); B `skatten-till-kommun-och-region.svg` och C `sa-styrs-en-kommun.svg` ritas av `verktyg/rita-bilder.js`. Bildlistans placering "… (Standard och Enkel)" (en rubrik för båda nivåerna, B och D) läses av verktyget.
- **Kapitlet Beslutsfattande, avsnitt III EU (arbetsorder 2026-12-05):** byggt exakt som avsnitt I och II, med samma motor, mall, verktyg, komponenter, beslut och bilder (blocktypen `bild`, i Enkel med `guide`), inget nytt i motorn. Mappen `beslutsfattande/eu/` (avsnittssidan, mallen ordagrant), delkapitel 3. Kapitelindexets tre kort är länkar. Avsnitt I och II är byte-identiska och byggs fortfarande ur elevbok v4 och v5. Obeslutat 6, 7 och 8 gäller även här.
  - **Beslut (Joachim 2026-12-05):** avsnitt III heter "EU" och har fyra texter. Norden ingår inte i Beslutsfattande utan flyttar till kapitlet Internationellt samarbete när det byggs.
  - **Undertiteln:** "EU:s framväxt, den inre marknaden, institutionerna och olika syn på EU".
  - **Källorna** (Joachims, ordagrant i `kallor/beslutsfattande/`): Standard är v2 i alla fyra texterna, samt enkel och fördjupning. Texterna: A EU:s framväxt, B Överstatligt samarbete och den inre marknaden, C EU:s institutioner och lagar, D Att påverka EU och olika syn på EU (källornas 3.1–3.4). 3.4 Standard och Enkel har fem rubriker, övriga sex, som i källorna.
  - **Elevboken:** `elevbok-beslutsfattande-v6.md`, delkapitel 3: A 6, B 5, C 8, D 5 frågor och sist "Resonera – avsnitt III" (1).
  - **Bilderna:** bildlistan `bildlista-beslutsfattande-avsnitt3.md`. B `fyra-friheter.webp` och D `mer-eller-mindre-eu.webp` är Joachims bilder (i Hämtade filer `eu_fyra_friheter.webp` och `vad_tycker_man_om_eu.webp`, bytelika); A `eu-vaxer-fram.svg` (kartan) och C `sa-blir-en-eu-lag-till.svg` ritas av `verktyg/rita-bilder.js`. Kartans geodata: Natural Earth, Admin 0 – Countries 1:50 milj. (public domain), utdraget i `verktyg/kartdata/europa-ne50m.json` (`verktyg/kartdata/hamta-europa.js`). Placeringen "efter det första stycket" (C) läses av verktyget; B står i Enkel efter stycket om kapital och personer, före stycket om tullunionen (Joachim 2026-12-05; `stycke` i `bilder` i `AVSNITT`), i Standard sist under rubriken.
  - **Bilderna i Beslutsfattande III** (godkända av Joachim 2026-12-05): på kartan är hela Cypern färgat (även Nordcypern, ett eget område i Natural Earth), Åland färgas med Finland, Malta har en tunn ring runt sig, rubriken står i ett band ovanför kartan (Island ligger där den annars skulle stå), havet är ljust blågrått och remsan av Nordafrikas kust längst ned står kvar (Malta, Kreta och Cypern ska vara med). I modellen C står Europeiska rådet och EU-domstolen var för sig, var och en avskild med en egen lodrät linje (mittraden behöver hela bredden), och bildlistans "små bokstäver" står i dämpad färg i samma storlek (texten får inte bli under 14 px). Verktygets styckenummer per nivå (`stycke` i `bilder` i `AVSNITT`, `verktyg/md-till-delkapitel.js`) är godkänt.
- **Djupdykningar (Joachim 2026-12-06):** två djupdykningar per avsnitt, 1 200–1 600 ord, i fysikens form: en inledning och sex numrerade avsnitt med påståenderubriker. Inga bilder i den här omgången. Ingen nivåväljare. Byggda exakt som Fysiks (`bokskal/README.md`, *Djupdykningar*), inget nytt i motorn: en egen bok per djupdykning, längst ned i Läs på avsnittssidan under "Vill du veta mer?", korten i arbetsorderns ordning och utan ingress (källorna har ingen).
  - **Källorna** (Joachims v2, ordagrant i `kallor/djupdykningar/`, `djupdykning-<kapitel>-<del>-<id>-v2.md`): Demokrati I Weimarrepubliken, Nordkorea; Demokrati II Rosa Parks, Schweiz; Beslutsfattande I Regeringsbildningen 2018, Watergate; II Skolan som skulle läggas ned, Gotland; III Brexit, Greklandskrisen. Alla tio byggs som de är, också de med färre ord (Regeringsbildningen 1 138 ord i styckena). Rosa Parks är v3 (Joachim 2026-12-06: avsnitt 3 heter "Tusentals invånare höll bojkotten vid liv" och påståenderubriken "Människor gick i månader", och det långa stycket är delat före "Samma kväll beslutade svarta ledare …", så att sidan ryms i 1366×768 och i mobilen; `version` i `AVSNITT`); v2 ligger i `kallor/original/`.
  - **Verktyget:** `verktyg/md-till-delkapitel.js` (`djupdykningar` i `AVSNITT`) skriver `<avsnitt>/innehall/djupdykningar/<id>.js` och stoppar om en djupdykning inte står ordagrant (titlarna, rubrikerna och styckena) eller om listan i `delkapitel.js` inte stämmer. Listan `djupdykningar` i avsnittets `delkapitel.js` skrivs för hand, som i Fysik.
  - **Formen** (godkänd): bokens titel är källans första rad efter "Djupdykning: "; `## Inledning` blir det onumrerade avsnittet Inledning, `## N. Titel` ett numrerat avsnitt utan siffran (motorn numrerar); `###` blir påståenderubriken; `**ord**` motorns fetstil. Raderna Kapitel/Avsnitt/Nivå är metadata och står inte i boken (verktyget prövar dem mot avsnittet).
  - **Id** ur filnamnen (`weimarrepubliken`, `nordkorea`, `rosa-parks`, `schweiz`, `regeringsbildningen-2018`, `watergate`, `skolan-som-skulle-laggas-ned`, `gotland`, `brexit`, `greklandskrisen`), och avsnittens id i `AVSNITT`: permanenta, nycklar för elevens läsplats.
  - Ladda ned PDF visas inte i en djupdykning, och avsnittets PDF tar inte med djupdykningarna (motorns regel: bara läsboken).
- **Startsidan och kapitelnamnen (Joachim 2026-12-06):** Innehåll på startsidan är en lista, I–VII, med kapitlens namn: I Individ, migration och minoriteter; II Styrelseskick: demokrati och diktatur; III Lag och rätt; IV Stat, region, kommun och EU; V Media; VI Ekonomi och omvärld; VII Livskunskap. De onumrerade korten Demokrati och Beslutsfattande är borta. Ett byggt kapitel länkar till sitt kapitelindex (II → `demokrati/index.html`, IV → `beslutsfattande/index.html`), de andra till sin temasida; ingen kap-beskrivning under II och IV. Inför slutprovet står sist, oförändrat.
  - **Namnen syns överallt där kapitlet eller temat visas:** kapitelindexen (titel, brödsmula, rubrik), avsnittssidornas brödsmula och överrad, elevböckernas brödsmula (`kapitelnamn` i `AVSNITT`, `verktyg/md-till-delkapitel.js`; `kapitel` är källornas namn och prövas mot metadataraden), kapitelindexet i Inför slutprovet (utan kap-beskrivning under II och IV) och temasidorna II och IV (titeln och korten Läsa, Öva och Nationella prov). Mappnamn, id och länkar är oförändrade, liksom temasidornas undertitlar.
  - Elevböckernas inledning ("Elevboken följer kapitlet Demokrati/Beslutsfattande i den digitala boken") står ordagrant i källorna och är oförändrad.
- **Temasidorna i Inför slutprovet (Joachim 2026-12-07):** överst korten, sedan inledningen.
  - **Inledningen:** "1. Beskrivning" (ett stycke), "2. Centralt innehåll" (punktlista) och "3. Kärnbegrepp" (ledtext och punktlista), ordagrant ur `kallor/temasidor-inledning.md` (`node verktyg/md-till-temasidor.js` skriver fältet `inledning` i temasidans `delkapitel.js` mellan raderna `// INLEDNING` och `// /INLEDNING`; skriv inte där för hand). Källans inledningsmening ("> …", den kursiva raden under korten) och avsnittet "Att stämma av innan Code bygger" står inte på sidan (Joachim 2026-12-07). Motorn: fältet `inledning` i Samhälles motorkopia, bara befintliga klasser (PLATTFORMS-ANDRINGAR).
  - **Korten:** Läsa, Poddar, Uppgifter, NP-uppgifter, i den ordningen (Uppgifter är Öva-boken, NP-uppgifter Nationella prov-boken). I VI heter Läsa-korten "Läsa: Globalisering och ekonomi" och "Läsa: Internationellt samarbete". Läsa-boken visar temats namn (i VI bokens) i titelblocket: `boktitel` på bokposten. Id och adresser är oförändrade.
  - **Poddar:** en tom bok (`poddar-<tema>`, `innehall/poddar.js`), så att kortet är tonat; "kommer" syns vid hovring.
  - **Medier** byggs ur Joachims v3 (`kallor/media.md` = `infor-slutprovet-medier-v3.md` ordagrant, 2026-12-07; v1 i `kallor/original/media-v1.md`). Den tunna sidan före "Få ägare kan hota mångfalden" är godtagen.
- **Piloterna i samhällsboken (Joachim 2026-12-04, godkända):** bara i Samhälle; promotas till plattformen senare (PLATTFORMS-ANDRINGAR). Läsboken och alla andra böcker är oförändrade (jämförelsen av sidbrytningen).
  - **Elevboken som uppslag med AI-hjälp** (972c3b8, på 43ba070; `js/elevbok-bok.js`, `css/elevbok-bok.css`): plattformens elevbok (`plattform/`, oförändrad) i läsbokens bokformat, med motorns mått. Först inledningsuppslaget (2026-12-04): till vänster titeln och inledningen ordagrant ur sidan (texten och "Frågorna är av fyra slag"), till höger Innehåll (delarna A–D och Resonera med sidnummer); allt ryms utan scroll vid 1366×633 och 1366×768. Sedan en fråga per blad, parade löpande 1–2, 3–4 … genom delarna, delen i sidhuvudet på varje blad; vid ett udda antal är sista högersidan tom. Skrivytan fyller bladet och rullar inom det (svaret flödar aldrig), 0,7 × brödtexten, bläck `#4a6a85`, 16 px i mobilen. ‹ › bläddrar uppslag för uppslag; Innehåll · frågor öppnas på begäran; mobilen och fliken: en sida i taget. **✦ AI-hjälp** vid frågan använder motorns AI-återkoppling (`Bok.kopieraTillAI`, samma funktion som den öppna uppgiftens knapp; elevboken laddar `bokskal/bok.js`) och kopierar bara frågan och elevens svar (utan svar: bara frågan), ingen instruktionstext tills prompten är bestämd.
  - **Ladda ned PDF** (886fd56; `bokskal/pdf/`, `pdfModell` i `bokskal/bok.js`): en knapp under Innehåll i vänstermarginalen (i Innehållspanelen på mobilen), bara i läsboken (inte i Öva, Nationella prov eller elevboken). Avsnittssidan: texterna A–D på elevens nivå, i ordning; temasidan: Läsa-boken (i VI båda). Filnamn "Samhällskunskap – <Avsnitt/Tema>.pdf", nivån i dokumentets rubrik. jsPDF (MIT) med EB Garamond (normal och fet, gjord ur repots variabla typsnitt) och Marcellus SC inbäddade: dokumentform, linjärt, A4, riktigt textlager i läsordning; varje text börjar på ny sida, inga sidnummer eller sidhuvuden, emoji tas bort. Laddas först vid klick.
- **Bilder i texterna (Joachim 2026-12-05):** Samhällsbokens texter får bilder på alla nivåer. Samma bild i Standard och Enkel; i Enkel står "Titta efter" (bildguiden) direkt ovanför bilden. Fördjupningens bilder görs senare.
  - En bild är antingen en **modell** (visar något som texten har svårt att visa) eller en **helhetsbild** (samlar textens delar och förstärker texten, som historiens orsaksbilder). Inga dekorbilder.
  - Två vägar: Code ritar modeller och diagram som SVG; ChatGPT gör helhetsbilderna (Joachims stil: realistisk illustration, etiketter i papperrektanglar, inte crème-bakgrund).
  - **Blocktypen `bild` (beslut 1):** en ny blocktyp i Samhälles motorkopia: en bildfil (webp eller svg) med `fil`, `bredd`, `hojd`, `beskrivning` (krävs, alt-texten) och `bildtext`, med figurens regler (samma uppslag som blocket före, delas aldrig, högst 45 % av sidhöjden). Ingen ny ritlogik. Beskriven i `bokskal/README.md` (*En bild i texten*) och i PLATTFORMS-ANDRINGAR, för att lyftas till Fysiks motor.
  - **Titta efter (beslut 2, ändrat av Joachim 2026-12-05):** en del av bildblocket: `bild` har egenskapen `guide` (punkterna), som bara står i Enkel och ritas överst i blocket, direkt ovanför bilden, med plattformens `.bildguide`-utseende (mässingskant) och rubriken "👁 Titta efter". Ingen egen ruta före bilden. Guiden och bilden följer stycket före med figurens regler; brytreglerna är inte ändrade. Stycket, guiden och bilden ska stå på samma uppslag; klarar motorn inte det rapporteras det (se *Högt bildblock* nedan).
  - **Standard B i Beslutsfattande I** (Joachim 2026-12-05, f.d. Obeslutat 10, stängt): vid 1366×633 och i mobilen står stycket först på sin sida och bilden på nästa uppslag, motorns undantag. Det godtas. Ingen maxhöjd.
  - **Bilderna i Beslutsfattande I** (godkända av Joachim 2026-12-05, f.d. Obeslutat 9): bildernas beskrivningar (alt-texten; bildlistan har ingen, de står i `bilder` i `AVSNITT`, `verktyg/md-till-delkapitel.js`); placeringen efter det *sista* stycket under rubriken (A Standard och Enkel: efter stycket om domstolarna); i A pilen "kontrollerar" som en båge från Riksdagen till Regeringen och maktens namn under Riksdagen, Regeringen och Domstolarna (inte under Folket och Myndigheterna); i B majoriteten som en streckad linje mitt i bågen med texten i bågens mitt, blocksummorna 176 och 173 som klamrar under bågen och partiernas vanliga färger; i D staplarnas färger (ja grönt, nej rött, avstod brunt ur baspaletten) och talen inne i staplarna.
  - **Högt bildblock** (Joachim 2026-12-05, f.d. Obeslutat 9, beslut (a)): ryms stycket (med rubrikerna direkt före det) och bildblocket inte tillsammans på en tom sida får de stå isär, och sidan före bilden får bli tunn. Det händer när bilden är hög (högst 45 % av sidhöjden) och guiden och bildtexten kommer till, till exempel i Enkel. Inga lägre bilder, inga ändrade brytregler. Grinden godtar det som ett undantag (`HOGT_BILDBLOCK` i `verktyg/bok-grind.js`; utskriften "godtaget isär (högt bildblock)" och "godtagen tunn sida (högt bildblock)"). Provet, som rubrikregelns: sidans block döljs och stycket med rubrikerna, bildblocket och upphovsraden, om den står direkt efter bilden (motorn håller ihop den med gruppen före), ställs på den tomma sidan; går de över godtas det. I mobilkörningen tas blocken för Chromebookens mått ur mobilens kontrolläge (`POSTER_PA`, `Bok.sidindelning()`), eftersom sidorna där räknas med mobilens sida och får andra nummer. Mätt 2026-12-05: Beslutsfattande I Enkel A vid 1366×633 och Enkel A, B, C i mobilen; Beslutsfattande II Enkel C och D vid 1366×768 och Enkel A, C, D, Standard A i mobilen. Långsiktigt: Obeslutat 9.
  - **Bilderna i Beslutsfattande II** (godkända av Joachim 2026-12-05, f.d. Obeslutat 10): de fyra beskrivningarna (alt-texten, `bilder` i `AVSNITT`); i B förklaringen under stapeln (färgruta, "Kommunen: 21 kr" …), regionens ljusare plommon `#9b6f8e` och den grå `#cdc8bf`, raderna i högerdelen brutna ("Kommunen får också / pengar från", "avgifter (förskola, / vatten, sophämtning)") och raden om 32 kronor längst ned över hela bredden; i C "utser" en gång mellan de två pilarna, "leder och samordnar" under linjen, pilar utan etikett från kommunstyrelsen och nämnderna till förvaltningarna, revisorerna utan pil, och motsvarigheten nationellt i mässing under rutan ("utskott och / departement" på två rader).
  - **Källan:** bildlistan ordagrant i `kallor/<kapitel>/` (Beslutsfattande I: `bildlista-beslutsfattande-avsnitt1.md`). `verktyg/md-till-delkapitel.js` läser filnamn, placering (rubriken i Standard och Enkel), bildtext och Titta efter därifrån, och bilden står efter det sista stycket under rubriken. Textkällorna är orörda.
  - **Bild C** heter `lagstiftningsprocessen.webp` (beslut 3), inte listans `fran-forslag-till-lag.webp` (`bilder` i `AVSNITT`).
  - **SVG:erna** ritas av `verktyg/rita-bilder.js` (siffrorna ur bildlistan, EB Garamond och Marcellus SC inbäddade som delmängder i `verktyg/bildtypsnitt/`). `verktyg/bild-svg-koll.js` mäter att texten är minst 14 px på skärmen och att ingen text står utanför bilden eller över en annan, i 1366×633, 1366×768 och mobilen (beslut 4).

### Obeslutat (Regel 0 — fråga Joachim, gissa inte)
1. **Böjningslistan i tema II:s Öva-lucktext** (`TEMAN.styrelseskick.bestamd` i `verktyg/md-till-uppgifter.js`): maktdelningen, enpartistaten, teokratin, censuren, konventionen, civila olydnaden, folkrörelsen, naturrätten. Preliminär tills Joachim bekräftar den.
2. **"Extra viktigt" för VI och VII:** byggs när materialet finns.
3. **VI och VII väntar på Joachims bekräftelse** innan de låses (arbetsordern 2026-11-29): böckerna, styckebrytningarna och avsnittssidorna.
4. **VI, beslut som Code tog medan Joachim sov (2026-11-29), preliminära:** böckernas id (`ova-ekonomi-och-omvarld`, `np-ekonomi-och-omvarld`); Gapminder-bilderna beskurna nedtill (krediteringen och en bit av PDF-sidan, "Uppgift", stod i bilden; krediteringen står i stället i bildens källrad och i NP:s text); modellens källrad ("Modellen ritad efter nationella provet vt 2016, delprov A, uppgift A1") och bildbeskrivningarna; fotnoten i NP 3 ("* Källa: Skatteverket, 2016") efter luckorna och i NP 4 ("* BNP = bruttonationalprodukt") under begreppen; lucktextens a), b) … i NP 3 och 4 står inte kvar (motorn numrerar luckorna 1, 2 …, som i tema I); titlarna ur md:n (NP 2–4 heter alla "Ekonomiska begrepp", som i provet); ett fält (`ettFalt`) i Livskunskap NP 8 och Ekonomi och omvärld NP 9, 10 och 14; grindens nya undantag "godtagen tunn sida (odelbar källtext)" (`verktyg/bok-grind.js`, samma prov som rubrikregeln: sidan före SVT-notisen i NP 11 är tunn, eftersom notisen har tre stycken och motorn bara delar ett citat med minst två stycken per sida; prövat på Joachims order 2026-12-01: rubriken, källraden och notisen ryms inte på vänstersidan, notisen går 50 px över kanten vid 1366×633 och 68 px vid 1366×768, så layouten är oförändrad och undantaget står kvar), och att grinden i mobilkörningen tar Chromebook-sidans nummer ur kontrolläget i Chromebookens mått (mobilen räknar dem utan vänster- och högersidor).
5. **"BNP*" i ordrutan (VI NP 4), preliminärt (Code 2026-11-29):** chippet tonas inte när eleven skriver "BNP" (rättningen godtar det).
6. **Poddar och övningsböcker på kapitelnivå** (Joachim 2026-12-02, beslutas senare, inget byggt): hur de läggs till på kapitlets sida, till exempel `demokrati/index.html`. Att utgå från: repetitionskapitlets mönster, där Öva- och Nationella prov-böckerna är egna kort (`repetitionsbocker` i temasidans `delkapitel.js`). Poddar saknar mönster i plattformen. Kapitelindexet är byggt så att fler kort kan läggas till utan omstrukturering: nya kort står i ett eget block efter avsnittslistan (`section.sektion-avgransare`, som Inför slutprovet på startsidan); platsen är markerad i filen.
7. **Halvtomma kärnpunktssidor** (Joachim 2026-12-02, ingen ändring nu): i Demokrati avsnitt I står kärnpunkterna ensamma på en sida som fylls till 53–72 % i 7–9 av de tolv texterna, eftersom motorns brytregler (en rubrik står aldrig sist på en sida, ett stycke delas aldrig) skjuter den första påståenderubriken till nästa sida. Ska lösas i Fysiks motor för alla böcker, inte i Samhälles kopia.
8. **"Musikvideo kommer" i sidfoten** (Joachim 2026-12-02, ingen ändring nu): motorn lägger själv till länken Musikvideo, tonad som "kommer", efter Elevboken i varje text. Om den ska döljas i Samhälle är obeslutat.
9. **Tunna sidor före höga bildblock** (Joachim 2026-12-05): ska lösas i Fysiks motor för alla böcker när fler böcker får bilder.

### Sidorna
- `index.html` — startsidan: de sju kapitlen I–VII (Joachim 2026-12-06: II och IV länkar till sina kapitelindex, `demokrati/` och `beslutsfattande/`). Ett tema med en repetitionsbok länkar annars till sin temasida, `infor-slutprovet/<tema>/index.html` (nattordern 2026-11-22: I, II, III och V; IV 2026-11-24; VI och VII 2026-11-29; temasidan är ingången sedan 2026-11-24). Ett tema utan är tonat ("Kommer senare"). Under dem står blocket *Inför slutprovet*.
- `infor-slutprovet/index.html` — kapitelindexet: sju kort, tonade ("Kommer snart") tills boken har en sammanfattning. Då byts kortet mot `<a class="kapitel-kort" href="<tema>/index.html">` (temasidan), här och på startsidan.
- `infor-slutprovet/<tema>/` — temasidan, ingången till temat: överst korten Läsa (repetitionsboken) och Öva (övningsboken, där den finns). Mallen ordagrant, `delkapitel.js` och boken i `innehall/repetition.js` (`Bok.niva('repetitionsbok', …)`, tom = "kommer"), skriven av `verktyg/md-till-repetitionsbok.js` ur `kallor/<tema>.md` (se *Textstil*).

### Böckerna och kapitlen (arbetsnamn)
Kapitlet **Inför slutprovet** presenterar bläddringsbara böcker, en per tema (två i VI), som repeterar temat. Varje bok står som "kommer" tills sammanfattningen finns. Böckerna är sammanfattnings-/repetitionstext — inte tre-nivå-texter, flipcards eller elevbok.

De sju temana (arbetsnamn, kan justeras):
1. Individ, migration och minoriteter
2. Styrelseskick: demokrati och diktatur (till 2026-12-06 "Styrelseskick")
3. Lag och rätt
4. Stat, region, kommun och EU (till 2026-12-06 "Beslutsfattande")
5. Media
6. Ekonomi och omvärld — Globalisering och ekonomi, Internationellt samarbete (till 2026-11-29 "Samhälls- och privatekonomi")
7. Livskunskap (sedan 2026-11-29)

Startsidan listar de sju temana. De fulla kapitlen byggs senare; till dess länkar ett tema till sin temasida, eller är tonat ("Kommer senare").

**NP-liknande frågor per tema:** beställda 2026-11-23, byggda för alla sju temana (se *Beslutat*).

### Textstil (Joachim, 2026-11-22)
Standarden för bokens texter, först repetitionsböckerna i *Inför slutprovet*. Följ den.
- **Löpande prosa, inte punktlista.** Fyllda sidor, få rubriker.
- **Underrubriker är påståenden, inte etiketter.** Korta, runt sex per text.
- **Inga numrerade rubriker.**
- **Nyckelbegrepp i fetstil vid första förekomst** – bara de centrala. Funktionellt.
- **Ca 1500–2000 ord per tema.**
- Bearbetning av Joachims text ändrar **stil, inte innehåll eller fakta**: hans ord och sakuppgifter står kvar.

Så bärs standarden i bokmotorn (repetitionsböckerna):
- **Källan** är `kallor/<tema>.md`, Joachims text i textstilen; hans original ligger ordagrant i `kallor/original/`. `node verktyg/md-till-repetitionsbok.js [tema]` skriver `infor-slutprovet/<tema>/innehall/repetition.js`. Skriv aldrig i den filen för hand.
- **`##`** blir ett avsnitt utan nummer (`numrerad: false`). Avsnitten står i innehållsförteckningen och sidhuvudet. Varje avsnitt börjar på ny sida, så boken har få avsnitt (2–3, som Fysiks texter), och då flödar texten och sidorna fylls.
- **`###`** blir påståenderubriken i texten (`rubrik`). Om ett avsnitt saknar `###` står avsnittets namn som rubrik först.
- **`**ord**`** blir `*ord*`, motorns enda markering (fetstil i accentfärgen). Kursiv finns inte i motorn och blir vanlig text.
- **Motorn delar aldrig ett stycke.** Ett stycke på 8–10 rader som inte ryms flyttar till nästa sida. Sidorna blir därför fyllda till ungefär 55–90 %.

### Klassnamn
Använd **flat naming** (samma som Geografi): `.elevbok-fraga-block`, `.begrepp-kort`, `.skatt-knapp`.

### Pedagogiska principer (samma som Geografi och Historia)
1. Packning-upp av kausala kedjor — INTE bullet-listor som dominerande format
2. Bildguider FÖRE bilder (advance organizer)
3. Djupdykningar i "Vill du veta mer?"-sektion längst ner i Läs-fliken
4. Differentiering: tre textnivåer per avsnitt (gäller de fulla kapitlen; repetitionsböckerna i *Inför slutprovet* är nivålösa, se *Beslutat*)
5. Stödord och startfraser på flipcards-redogörelsekort
6. Inga skuldläggningar — alltid positiv inramning

---

## Vad som ligger i repot och varifrån

| Sökväg | Vad | Källa (ordagrant) |
|---|---|---|
| `bokskal/` | bokmotorn; `README.md` är Fysiks handbok | Fysikbok 5a53cf6: `bokskal/`, `README.md` |
| `mall/delkapitel/` | mallen för en bok-sida | Fysikbok `mall/delkapitel/`; `index.html` med titeln och `css/bok-samhalle.css` (som Geografis mall) |
| `css/bok-samhalle.css` | samhällets färg ovanpå motorn | Geografis `css/bok-geografi.css` som mönster |
| `verktyg/chrome-stad.js`, `verktyg/stadkoll.js` | startar och stänger headless Chrome åt grinden och svg-kollen (Browser.close, också vid avbrott); städsteget som visar vad som lever kvar och atomtabellens fyllnad | nytt (Joachim 2026-12-09) |
| `verktyg/fargprov/` | färgprovet A/B/C (inte elevinnehåll; grinden letar inte i `verktyg/`) | nytt |
| `mall/nav-skal/startsida.html` | nav-skal: bokens startsida (`.kapitel-kort`, tonat = `dimmad`) | Geografibok `index.html` |
| `mall/nav-skal/kapitelindex.html` | nav-skal: kapitelindex | Geografibok `delkapitel/ekonomisk-geografi/index.html` |
| `css/geografi.css` | plattformens delade designsystem (tokens, komponenter) | Geografibok `css/geografi.css` |
| `verktyg/bok-grind.js`, `verktyg/provbok*/`, `verktyg/provkapitel.js` | motorns verifiering och dess provdata | Fysikbok 3c3cc86 `verktyg/` |
| `doc/KOMPONENTER-INNEHALL-HISTORIA-v1.10.md` | komponenter för innehållsproducenter | Historiabok `doc/` |
| `doc/KOMPONENTER-INNEHALL.md` | Samhällsbokens egna innehållsregler för komponenterna (temasidornas inledning: ingen inledningsmening) | nytt (Joachim 2026-12-07) |
| `doc/LEVERANSGUIDE-INNEHALL v2.1.md` | leveransguide för innehållsproducenter | Historiabok `doc/` (identisk med Geografis) |
| `doc/avsnitts-scaffold-mall.html` | komponent-template (avsnitts-scaffold) | Historiabok `doc/` |
| `kallor/original/` | Joachims sammanfattningar, ordagrant som de levererades | Joachim (Hämtade filer, 2026-11-22; beslutsfattande 2026-11-24; Globalisering och ekonomi, Internationellt samarbete och Livskunskap v2 2026-11-29) |
| `kallor/<tema>.md` | sammanfattningarna i textstilen (källan till böckerna; i VI en fil per bok, `kallor/<bok>.md`) | `kallor/original/` + stilbearbetningen (beslutsfattande.md: en ordagrann kopia, texten var redan i textstilen; globalisering-och-ekonomi.md, internationellt-samarbete.md och livskunskap.md: originalet med styckebrytningar i de långa styckena, se *Beslutat*) |
| `verktyg/md-till-repetitionsbok.js` | för in `kallor/<tema>.md` i temats `innehall/repetition.js` | nytt, som Fysiks `verktyg/kap3-omvandlare.js` |
| `kallor/ovningar/skrivmodell.md` | skrivmodellen (Del C ur det samlade materialet, ordagrant), samma för alla teman och båda övningsböckerna | Joachim (Samlat material, 2026-11-23) |
| `kallor/ovningar/ai-mall.txt` | AI-mallen för återkoppling på öppna svar, en mall för alla uppgifter; avsnittet med A-exemplet utbytt mot skrivmodellen (beslutet 2026-11-23) | Joachim (arbetsordern) |
| `verktyg/md-till-uppgifter.js` | för in Del B och Del C ur Joachims samlade material (Hämtade filer, inte i repot) i temats `innehall/ovningar.js`; läser aldrig A-exemplen och stoppar om en mening ur ett A-exempel skulle hamna i boken | nytt |
| `infor-slutprovet/<tema>/innehall/ovningar.js` | temats övningsbok (genererad, skriv inte för hand) | `verktyg/md-till-uppgifter.js` |
| `verktyg/md-till-np.js` | för in Del A (de riktiga NP-uppgifterna) och Del C i temats `innehall/nationella-prov.js`; läser aldrig A-exemplen in i boken. Godkända bilder i `BILDER` (temasidans `bilder/`) | nytt (2026-11-24) |
| `verktyg/uppgifter-gemensamt.js` | det som de två övningsverktygen delar: märkningen, skrivmodellen, prompten, facit med nyckelord och spärren mot A-exemplen | nytt (2026-11-24) |
| `infor-slutprovet/<tema>/innehall/nationella-prov.js` | temats Nationella prov-bok (genererad, skriv inte för hand) | `verktyg/md-till-np.js` |
| `plattform/` | plattformens elevbok (moduler och `elevbok.css`); ändras i plattformen först, aldrig här | Fysikbok 0c26430 `plattform/`, byte för byte (2026-12-02) |
| `demokrati/` | kapitlet Demokrati: `index.html` (kapitelindex) och avsnittssidorna `demokrati-och-diktatur/` (I) och `folkstyre-och-paverkan/` (II), var och en mallen ordagrant, `delkapitel.js`, texterna, `elevbok.html` och `data/fragor.json` | nytt (arbetsorder 2026-12-02) |
| `kallor/demokrati/` | Joachims texter (avsnitt I: v3, enkel, fördjupning; avsnitt II: v2/v3, enkel, fördjupning) och elevböcker (v3, v4), ordagrant som de levererades | Joachim (Hämtade filer, 2026-12-02) |
| `beslutsfattande/` | kapitlet Beslutsfattande: `index.html` (kapitelindex) och avsnittssidorna `sveriges-styrelseskick/` (I), `kommun-och-region/` (II) och `eu/` (III), byggda som Demokratis | nytt (arbetsorder 2026-12-03; II och III 2026-12-05) |
| `kallor/beslutsfattande/` | Joachims texter (avsnitt I–III: v2, enkel, fördjupning), elevböcker (v4, v5, v6) och bildlistor (avsnitt 1, avsnitt 2 v2, avsnitt 3), ordagrant som de levererades | Joachim (Hämtade filer, 2026-12-03 och 2026-12-05) |
| `kallor/djupdykningar/` | Joachims djupdykningar (v2), två per avsnitt i Demokrati I–II och Beslutsfattande I–III, ordagrant som de levererades | Joachim (Hämtade filer, 2026-12-06) |
| `verktyg/rita-bilder.js`, `verktyg/bild-svg-koll.js`, `verktyg/bildtypsnitt/` | ritar modellerna, diagrammen och kartan som SVG (siffrorna ur bildlistan, typsnitten inbäddade som delmängder, OFL) och mäter texten i dem (minst 14 px, inget utanför eller överlappande) | nytt (2026-12-05) |
| `verktyg/kartdata/` | Europa ur Natural Earth (Admin 0 – Countries 1:50 milj., public domain) för kartan i Beslutsfattande III: `europa-ne50m.json`, skriven av `hamta-europa.js` | Natural Earth (github.com/nvkelso/natural-earth-vector, hämtad 2026-11-15 till 1800-talet/gemensamt/kartor/underlag) |
| `<avsnitt>/bilder/` | avsnittets bilder (Beslutsfattande I: tre SVG:er av `verktyg/rita-bilder.js` och Joachims `lagstiftningsprocessen.webp`; II: två SVG:er och Joachims `vem-ansvarar-for-vad.webp` och `fyra-satt-att-paverka.webp`; III: kartan och modellen som SVG och Joachims `fyra-friheter.webp` och `mer-eller-mindre-eu.webp`; webp-filerna bytelika ur Hämtade filer) | 2026-12-05 |
| `js/elevbok-bok.js`, `css/elevbok-bok.css` | piloten: elevboken som uppslag med ✦ AI-hjälp (bara Samhälle) | nytt (2026-12-03, v2 2026-12-04) |
| `bokskal/pdf/` | piloten Ladda ned PDF: `pdf.js` (sättningen), jsPDF 4.2.1 (`jspdf.umd.min.js`, MIT, licensen bredvid) och typsnitten (`typsnitt-pdf.js`, OFL) | nytt (2026-12-04) |
| `verktyg/md-till-delkapitel.js` | för in `kallor/demokrati/` och `kallor/beslutsfattande/` i avsnittens texter, `data/fragor.json` och `elevbok.html`, och `kallor/djupdykningar/` i avsnittens `innehall/djupdykningar/` (2026-12-06), och stoppar om en text inte står ordagrant | nytt (2026-12-02; Beslutsfattande 2026-12-03) |

Mallarna i `mall/nav-skal/` är referenser, inte sidor i boken: de pekar fortfarande på Geografis innehåll och sökvägar.

---

## Arbetsregler för Code

### Gör
- Kopiera kanoniska mönster från Geografi-repot rakt av
- Validera med `node --check` på alla JS
- Verifiera JSON är giltig
- Behåll print-CSS-mönstret från Geografi (`@media print`)
- Kör bokmotorns grind (`node verktyg/bok-grind.js`) när en bok-sida finns
- Skriv `STATUS.md` och `TODO.md` när relevant — det är arbetsverktyg
- **Städsteg sist i varje order: inga kvarlämnade processer från Code (Joachim 2026-12-09).** Sist i varje order körs `node verktyg/stadkoll.js` och allt som Code har startat och som inte ska leva stängs (servrar, mätningar, headless Chrome). Det som ska leva vidare (till exempel vakenhållning på Joachims begäran) nämns i rapporten.
  - Varje skript som startar en webbläsare eller tar skärmbilder startar och stänger Chrome via `verktyg/chrome-stad.js`: `Browser.close`, aldrig bara `kill`; en fast profilmapp per port; stängning också när skriptet avbryts eller får fel; en kvarlämnad Chrome från en tidigare körning stängs när nästa körning startar.
  - Skälet: en dödad Chrome lämnar en atom kvar i Windows globala atomtabell, som bara töms vid omstart. När tabellen var full gick det inte att skriva till urklippet, och Print Screen slutade fungera (felsökt 2026-12-09).
  - Urklippet rörs inte.

### Gör INTE
- Uppfinn nya komponenter — om något saknas, **fråga ramverks-chatten** först
- Ändra plattformens fonter eller bas-palett
- Skapa parallella system till befintliga komponenter
- Ändra bokmotorn (`bokskal/`) utan Joachims godkännande
- Producera pedagogiskt innehåll (texter, frågor) — det gör innehållsproduktion-chatten
- Använd flat-naming där Geografi-versionen redan har BEM

### När du är osäker
1. Kolla först om Geografi-repot löst det
2. Kolla `PLATTFORMS-ANDRINGAR.md` om något är planerat att ändras
3. Fråga Joachim, som rådfrågar ramverks-chatten

---

## PLATTFORMS-ANDRINGAR.md
En instans av plattforms-ändringsdagboken ligger i repot. Observationer som påverkar plattformen läggs där, inte fixas direkt. Veckogenomgång på söndagar.

---

## Hänvisningar
- Plattformsspec Lager 1: `https://github.com/jb873/alphaskolans-larplattform/blob/v0.3/css/as-base.css`
- Lager 2-3-utökning: ramverks-chatten har originalet
- Geografi-repot (referens-implementation): `https://github.com/jb873/Geografibok`
- Historia-repot (innehållsram): `https://github.com/jb873/Historiabok`
- Fysikbok (bokmotorns ursprung, nyare motor): `https://github.com/jb873/Fysikbok`, lokalt `C:\Users\jb\Documents\Fysik`
