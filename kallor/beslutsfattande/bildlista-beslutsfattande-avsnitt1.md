# Bildlista – Beslutsfattande, avsnitt I Sveriges styrelseskick

En bild per text. Samma bild i Standard och Enkel. I Enkel står rutan "Titta efter" före bilden. Fördjupningens bilder står redan som bildförslag i källfilerna och ingår inte här.

Bilderna gör en av två saker:
- **Modell:** visar något som texten har svårt att visa, till exempel en riktning, en gräns eller proportioner.
- **Helhetsbild:** samlar textens delar i en bild, som historiens bilder samlar orsakerna. Allt står i texten, och bilden förstärker den.

Två vägar:
- **Code ritar** modeller och diagram (SVG). Siffror och etiketter blir exakta.
- **ChatGPT gör** helhetsbilder och miljöer. Max sex korta etiketter, eftersom AI-bilder lätt får fel i text.

Stilförslag för ChatGPT-bilderna (behöver ditt godkännande): samma uttryck som historiens helhetsbilder, alltså skarp realistisk illustration, naturalistiska färger och diskreta etiketter i papperrektanglar. Miljön är dagens Sverige, inga kända personer och inga partiloggor. Liggande format, ungefär 16:9, webp. Bakgrunden får inte vara crème, eftersom den då smälter ihop med sidan.

---

## A Demokratier kan styras på olika sätt

**Väg:** Code (modell)
**Filnamn:** `makten-utgar-fran-folket.svg`
**Placering:** efter stycket under "Riksdagen och regeringen är nära förbundna" (Standard); efter motsvarande stycke i Enkel ("Riksdagen och regeringen hänger ihop").
**Pedagogiskt syfte:** visa maktkedjan och var maktdelningen bryts. Riktningen bär betydelsen.

**Specifikation:**
- Fyra rutor uppifrån och ned: Folket – Riksdagen – Regeringen – Myndigheterna.
- Pilarna mellan rutorna har korta etiketter: "väljer", "godkänner statsministern och kan avsätta", "styr".
- En pil går tillbaka från Riksdagen till Regeringen med etiketten "kontrollerar". Den visar att lagstiftande och verkställande makt hänger ihop.
- Till höger, avskild med en lodrät linje: rutan "Domstolarna", med texten "dömer självständigt".
- Under varje ruta står vilken makt det är, med små bokstäver: lagstiftande, verkställande, dömande.
- Inga symboler eller ikoner. Bokens färger.

**Bildtext:** Makten går från folket till riksdagen och regeringen. Domstolarna står fria från politikerna.

**Titta efter (Enkel):**
- Följ pilarna uppifrån och ned. Vem väljer vem?
- Vilken del står för sig själv, utan pilar till politikerna?

---

## B Riksdagen och valen

**Väg:** Code (diagram)
**Filnamn:** `riksdagen-2026.svg`
**Placering:** efter stycket under "Åtta partier fick plats efter valet" (Standard); "Åtta partier kom in i riksdagen 2026" (Enkel).
**Pedagogiskt syfte:** samla valets resultat i en helhetsbild: 349 platser, åtta partier, två block och gränsen för majoritet.

**Specifikation:**
- En halvcirkel med 349 prickar, en per mandat (riksdagsdiagram).
- Ordning från vänster: V 30, S 99, MP 22, C 25 | L 19, KD 22, M 70, SD 62.
- Partiernas färger. Partiförkortning och antal mandat står vid varje grupp.
- En markering mellan blocken med summorna: "176" och "173".
- En streckad linje eller markering vid 175 med texten "majoritet: 175".
- Rubrik i bilden: "Riksdagen efter valet 2026".

**Bildtext:** Med ett proportionellt valsystem fick åtta partier plats i riksdagen. Inget block fick mycket mer än hälften av mandaten.

**Titta efter (Enkel):**
- Vilket parti har flest prickar?
- Räkna: hur många mandat behövs för att ha mer än hälften?

---

## C Från förslag till beslut

**Väg:** ChatGPT (helhetsbild)
**Filnamn:** `fran-forslag-till-lag.webp`
**Placering:** efter stycket under "Ett lagförslag går från utredning till omröstning" (Standard) och "Ett lagförslag går från idé till beslut" (Enkel), efter det sista stycket under rubriken.
**Pedagogiskt syfte:** samla hela lagstiftningen i en bild, som en väg med stationer. Eleven ser ordningen och vilka aktörer som är med.

**Bildprompt:**

> Skarp realistisk illustration i liggande format (16:9) som visar vägen från förslag till lag i dagens Sverige, berättad som en slingrande stig genom sex stationer från vänster till höger. Naturalistiska färger, mjukt dagsljus, lätt dämpad blågrå bakgrund (inte crème). Inga kända personer, inga partisymboler, ingen svensk flagga som dominerar.
>
> Station 1: ett arbetsbord med travar av papper och en bärbar dator där några personer undersöker en fråga. Etikett: "Utredning".
> Station 2: brev och dokument som skickas iväg till byggnader som föreställer en kommun, en myndighet och en förening. Etikett: "Remiss".
> Station 3: ett dokument med ett sigill som bärs till en stor stenbyggnad. Etikett: "Proposition".
> Station 4: ett mindre mötesrum där en grupp politiker sitter runt ett bord och diskuterar. Etikett: "Utskott".
> Station 5: en stor halvcirkelformad plenisal med många platser och en talmansplats med en klubba. Etikett: "Beslut i kammaren".
> Station 6: en skolgård där en ny regel börjar gälla, med elever som bär läroböcker. Etikett: "Lagen gäller".
>
> Etiketterna står i diskreta papperrektanglar, i ett enkelt typsnitt. Ingen annan text i bilden. Stigen går tydligt i en riktning, så att ordningen syns.

**Bildtext:** En ny lag går genom flera steg. På varje station kan förslaget granskas och ändras.

**Titta efter (Enkel):**
- Följ stigen. Vilket steg kommer före utskottet?
- Var fattas själva beslutet?

---

## D Regeringen och myndigheterna

**Väg:** Code (diagram)
**Filnamn:** `statsministeromrostning-2026.svg`
**Placering:** efter stycket under "Talmannen föreslår vem som ska bli statsminister" som handlar om omröstningen den 30 november (Standard); under "Ett exempel från 2026" (Enkel).
**Pedagogiskt syfte:** visa negativ parlamentarism. Fler röstade nej än ja, men nej-rösterna nådde inte gränsen.

**Specifikation:**
- Tre liggande staplar i samma skala: Ja 127, Nej 158, Avstod 63. Värdet står vid varje stapel.
- En lodrät streckad linje vid 175 som går över alla staplarna, med texten "175 nej behövs för att stoppa".
- Nej-stapeln slutar tydligt före linjen.
- Rubrik i bilden: "Statsministeromröstningen 30 november 2026".
- En rad under: "1 ledamot var frånvarande. Totalt 349."

**Bildtext:** Nej-rösterna var fler än ja-rösterna men färre än 175. Därför godkändes statsministern.

**Titta efter (Enkel):**
- Jämför ja-stapeln och nej-stapeln. Vilken är längst?
- Når nej-stapeln fram till den streckade linjen?
