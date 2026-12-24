# Beslut – Salon Tycoon: Hair & Spa

Varje rad är ett rekommenderat val som jag tog utan att fråga (uppdraget 2026-12-22).

- **Motorn:** verktygen (bygge, App Store, server, köp, statistik) kommer från Idle Cinema. Spelkoden är ny, fast konceptet säger Pixel Pizzas motor, för att klara Apples regel 4.3(a). Likhetskollen visar högst 26 % mot våra andra spel.
- **Huset:** receptionen ligger överst med dörren mot gatan. Rummen ligger två i bredd nedåt mot sjön, och man drar i salongen för att se mer.
- **Spegelstunden:** kunden beskriver en frisyr och spelaren väljer av tre. Rätt ger 3× betalt, annan 1,5×. Det är spelets egen grej, utöver konceptet.
- **Stilboken:** tio frisyrer med brons, silver och guld. Varje medalj ger +2 %.
- **Startpaketet** innehåller en guldpalm i stället för en guldstol, eftersom dekoren kan stå i vilket rum som helst.
- **Diamantpåse (0,99 USD)** är tillagd, så att det finns ett litet köp när några diamanter fattas. Övriga priser är konceptets.
- **Startpaketet** visas från pass 3 efter nivå 1, i 72 timmar. Inga köp i guiden eller i pass 1.
- **Vanlig receptionist för 1 200 mynt:** ingen behöver köpa VIP-receptionisten.
- **Byggtider** går att snabba på med diamanter: en diamant per tre minuter.
- **Efter nivå 10** fortsätter målen som spastjärnor.
- **Balansen** (tools/sim.mjs, 3×8 min per dag utan köp): nivå 4 första dagen, nivå 10 dag 6.
- **Kompisgåvor** räknas om till tio minuters inkomst hos mottagaren.
- **Ljuden** är valda på mått (längd, nivå, tystnad) och inte provlyssnade.
- **Översättningarna** (13 språk) är inte lästa av någon med språket som modersmål.
- **Undertitel:** «Idle Beauty Spa & Hair Games» från konceptet. Svenska: «Bygg din egen frisörsalong».

## Kontroll före inskick (2026-12-22)

Kört med `node tools/testa.cjs` (riktiga tryck, 390×844, 430×932 och 375×667, 59 punkters notch och 34 punkters hemlinje avdragna).

| Regel | Resultat |
|---|---|
| 1c guiden: riktiga knappar, nedtonat, fel tryck skakar, hoppa över, öppna igen | ✓ 24 prov |
| K1 minst 44 punkter, K2 inom säkra ytan, inget bakom något annat | ✓ mätt i alla menyer |
| K3 text under ikoner, K4 texten får plats | ✓ mätt på 15 språk |
| K9 en ruta i taget, högst en öppnas själv | ✓ |
| K10 nästa mål med siffror, K11 låst säger varför | ✓ |
| K13 första kunden vid disken inom 5 s | ✓ |
| K16–K18 övergångar 0,2 s, belöningar flyger till räknaren, nivå och nytt rum firas | ✓ filmat |
| K21 händelser i statistiken | ✓ |
| K22–K23 köp vid brist högst en gång per pass, aldrig i guiden eller pass 1, startpaket från pass 3 | ✓ |
| K24 alla köp syns utan att rulla på 390×844 | ✓ |
| K26 egen notisfråga efter första nivån | ✓ |
| K27 rubrik på alla butiksbilder, den första visar salongen i gång | ✓ |
| Likhet mot våra andra spel (4.3a), gränsen är 30 % | ✓ högst 26 % |
| Prisord i metadata, tredjepartsmaterial, extern hårdvara, ATT | ✓ inget |
| Ikon och startbild är spelets egna, namnet på telefonen är «Salon Tycoon» | ✓ |
| Ljudfiler med status 0 godtas (js/ljud.js) | ✓ i koden, inte lyssnat på telefon |

## Inskicket 22 dec 2026
- 1.0 bygge 1 skickades in 19:32 (8fca5f64), släpps när Apple godkänner, med alla sex köpen. inskickskoll 0 fel, likhet högst 26 %.
- Namnet under ikonen är «Salon Tycoon», eftersom hela namnet inte får plats där.
- Första apprapporten beställd i tornet.

## Apprapporten 22 dec 2026
- Första rapporten för 1.0 bygge 1 är klar: https://kingensdator.taildec823.ts.net/rapport/salon-tycoon-hair-spa/ (42 förslag). Ingen kod är ändrad.
  Tempot, nivåerna och fri utbyggnad står som «Pågår redan», eftersom sessionen «Salongsspelets tempo och nivåer» gör dem.

## Bygge 2 av 1.0: tempo, utbyggnad och nivåer (22 dec 2026)
Carl: «spelet tar slut på 45 minuter … låt det ta lite tid att tjäna in pengarna … gör det möjligt att själv bygga ut salongen och att man har 10 nivåer att ta sig igenom».
- **Tempo** (tools/sim.mjs, 3×8 min per dag utan köp): nivå 10 dag 19 efter 490 aktiva minuter (bygge 1: dag 6, 144 min). Med «Allt i spa» dag 16.
  En timme i sträck ger nivå 3. Klippstudion är fullt uppgraderad efter 3 timmar i sträck (bygge 1: 19 min).
- **Bygga ut:** salongen börjar med en rad. Rad 2–5 köps (nivå 2, 4, 6 och 8) och ger två tomma ytor var. Spelaren väljer vilket rum som ska
  ligga var, och rum kan flyttas och byta plats gratis. Sjöbryggan ligger alltid vid vattnet och kräver fem rader.
- **Nivåer:** varje nivå kräver glans och tre mål (två till nivå 2). Tryck på nivåspegeln eller stapeln för kartan «Din resa» med alla tio.
- **Växling:** 30 diamanter ger 15 minuters inkomst (förut en timme). Köpens priser och innehåll är oförändrade.
- **Gamla sparfiler** (v 1) räknas om: rummen och raderna finns kvar, och stapeln behåller sin andel av nivån.
- **Kön** väntar ute på gatan när sofforna är fulla. VIP-erbjudandet visas bara när disken är flaskhalsen.
- **Rättat fel från bygge 1:** tryck på en rumsskylt öppnade menyn och stängde den i samma tryck.
- **Nya händelser:** niva_N, stjarna_N, rum_X, utbyggd_N, dia_byggtid, dia_vaxla.
- **Prov:** 598 av 598 (15 språk). Likhet högst 25 %. `likhetskoll.py` måste få mappen `spel/`, annars läser den noll filer.
- Butiksbilderna visar fortfarande bygge 1:s överkant. De görs om när bygge 2 går ut till alla.

## Bygge 3 av 1.0: egen genomspelning av bygge 2 (22 dec 2026)
Carl: «du kan också spela det och göra en review på det du själv byggt». Spelat med riktiga tryck från guiden och på nivå 2, 4, 6 och 9.
- **Tomma stolar trots kö:** kunderna valde samma rum och disken släppte in 35 i minuten. Nu väljer de helst lediga rum, byter ordning när ett rum är
  fullt, och receptionisten blir snabbare för varje rad. Upptagna stolar (tools/belaggning.mjs): nivå 5 31 → 52 %, nivå 10 23 → 38 %.
- **Tempot** är omräknat: nivå 10 dag 18 (463 aktiva min), med «Allt i spa» dag 16. Gränserna för nivå 8–10 är höjda.
- **Stapeln** visar nästa mål i klartext när glansen är full. **Målen** i «Din resa» går att trycka på och leder dit de görs.
- **Beskedsrutan** göms när en meny öppnas. Kartan säger «Nytt rum: X». «är öppet» är ändrat till «har öppnat».

## Bygge 4 av 1.0: alla rapportens förslag (22 dec 2026)
Carl: «allt ska göras». 39 av 42 är byggda. p5, p6 och p7 väntar på att 1.0 godkänns (sist här).
- **Kön, läsbarhet och återkoppling (u1–u8, m1–m5, a1–a9, n1):** kön syns, burkar och Gåva täcker inget, nästa steg och tid kvar står i klartext,
  glansen flyger till stapeln, rummen byter möbler per nivå, byggare arbetar och ny nivå firas med fest.
- **Nivåmålen (s1)** är saker man gör, till exempel rätt frisyr vid spegeln. De räknas som `prov` i data.js.
- **Stamkunder (s2):** 12 stycken med fyra repliker var. Femte besöket ger foto på väggen och 25 diamanter (mitt val, rapporten sa bara «gåva»).
- **Särskilda kunder (s3):** brud, barn, stjärna och regnvåt kund. **Reaktioner, kväll och spring (n2–n4)** är med.
- **Spegelstunden (s4)** har tre steg: frisyr, färg och smink. **Personal (s5)** är snabb, rolig eller noga. **Lördagsrusning (s6)** tar 90 s.
- **Egen stil (s7)** och **dela före och efter (s8)**. Bilden görs i telefonen och skickas bara när spelaren delar den.
- **Salong två vid stranden (s9):** rapporten föreslog att vänta. Den är byggd nu, eftersom Carl vill ha allt. Egen sparfil, diamanter och köp delas.
- **Diamanter (p2):** tre möbelserier (150, 250 och 400) och kläder (0–300). Inga frisyrer för diamanter, eftersom de styr om kunden blir nöjd.
- **Mätning (p1), VIP när kön är full (p3) och lyxprov i 24 timmar (p4)** är med.
- **Temapaketet (p5):** $1.99, förbrukningsköp. Kortet visas bara när App Store svarar med ett pris. Skickas in med versionen efter 1.0.
- **Butiksbild (p6) och händelsen Bröllopsveckan (p7)** kräver en godkänd app.
- **Tempot** (tools/sim.mjs): nivå 10 dag 17 efter 472 aktiva minuter (bygge 3: dag 18, 463 min).
- **Rättat under bygget:** kunder som väntade på varandras stolar kunde låsa salongen. Provet `tools/lasning.mjs` låser 0 av 120 slumpade salonger.
- **Prov:** menyer på 15 språk, guide, spela, utbygg, lange, kop, gaster och strand är godkända. i18n-koll 0 fel. Likhet högst 7 %.
  `tools/apa.cjs` (slumptryck) kraschade ibland, eftersom resan till stranden laddar om sidan. Provet väntar nu in omladdningen: 4 av 4 körningar godkända.
- **TestFlight:** bygge 4 VALID 22 dec 21:08. Köpet `tema` är skapat i App Store Connect men inte inskickat.

## Omritningen med Opus 5.6 (22 dec 2026, bygge 5 av 1.0)
Enligt `D:\GamesProjects\OMRITNING.md`. Samma stil (Drömgården), samma mått och samma spel, men all grafik är ny:
- **Figurerna:** slingor och ljus i håret, veck och mönster i kläderna, skugga under luggen. Porträtten har eget hårfäste per frisyr.
- **Rummen:** eget tapetmönster per rum, golv med ådring och fogar, mattor med bård, nya möbler, 25 dekorationer, gatan och sjön.
- **Menyerna:** alla ikoner, ramar, burkar, markisen, handspegeln och appikonen.
- **Rättat på köpet:** en grön remsa låg över sjöns kanter. Butiksbilderna tas nu alltid i dagsljus (`tid=12`), förut följde de klockan.
- **Inskicket är orört:** 1.0 (bygge 1) väntar på granskning. Nya butiksbilder och ny ikon går med i 1.0.1.
- **Prov:** 750 av 750 före de sista småändringarna. Slutkörningen gav 744 av 746: guiden fick slut på tid i båda storlekarna när datorn var
  hårt belastad, och gick sedan igenom 24 av 24 tre gånger i rad för sig. Likhet högst 19 %.

## Balansen: bygge 6 av 1.0 (23 dec 2026)
Mätt med balansagenten (`C:\GamesProjects\balansagenten`, spel `salontycoonhairspa`). Bygge 5 missade fyra saker som syntes i mätningen: bortavaro
gav 25 gånger mer än spelandet, fyra dagar av fjorton var utan något nytt, köpen kom för glest och uppdragens tema tog slut på fem minuter.
- **Bortavaro** ger 2,5 % av inkomsten (förut 30 %). Priser, gränser och nivågåvor från nivå 7 är nedräknade i samma takt. Kassans 8 och 12 timmar är kvar.
- **Tempo:** nivå 10 dag 23 och allt upplåst dag 24. Den ivriga spelaren i tools/sim.mjs når nivå 10 dag 19.
- **En ny stamkund om dagen**, i ordning, de första två veckorna. Förut kom tre redan första dagen.
- **Rosetter** ges av uppdrag, spegelstilar, gåvor och rusning, inte av varje kund. Temats saker kostar 60, 240 och 500.
- **Hoppa över väntan:** 10 min = 6, 45 min = 16, 2 h = 30 och 6 h = 62 diamanter. Första gången är gratis. Uppdragen ger 4 diamanter (förut 8).
- **En missad dag** tar inte längre gåvobonusen. **Högst ett köperbjudande per pass**, oavsett sort.
- **Butiken** visar startpaketet först, sedan engångsköpen och sist diamanterna. «200 diamanter = pris» står där diamanter används.
- Köpens priser och innehåll är oförändrade. Takten styrs av `BALANS` överst i spel/js/data.js.
- **Prov:** alla delar godkända, menyer på 15 språk, nytt prov `node tools/testa.cjs balans`.

## 1.0 ute, 1.0.1 inskickad (24 dec 2026)
- **Självuppdatering 1.0.1 släpptes före inskicket,** så att de som redan har spelet slipper vänta på Apple.
- **Appversion 1.0.1 (bygge 9)** skickades in med ny ikon, 90 nya bilder, nyheter på 15 språk och köpet `tema` ($1.99, priset som butiken i spelet visar).
- **Butiksbild 4 och 5** visar lördagsrusningen och strandsalongen i stället för två listor. Idle Mining avvisades samma dag enligt 4.3(a), troligen för
  att bilderna såg ut som syskonspelens.
- **Likhet:** Pet Shop 25 %, Fashion 21 %, Cinema 18 %, Idle Mining, Hotel, Hospital och Fitness 17 % (gräns 30 %).
- **Kvarvarande risk:** hjälpfilerna (vänner, ljud, i18n, plattform) är till stor del samma som i syskonspelen.
- **PPO-testet och Bröllopsveckan** startas när 1.0.1 är ute.
- **Prov:** nio spelprov och menyer på 15 språk godkända, köp 7/7, I BALANS 21 av 21, inskickskoll 0 fel.

## 1.0.1 ute, produktsidetestet (25 dec 2026)
- **p6 är inskickat:** testet «Mirror first» visar spegelstunden som första bild för hälften av besökarna. Bilderna är desamma, bara ordningen skiljer.
- **p7 görs inte som det var tänkt:** temat Bröllopsveckan återkommer var fjärde vecka med samma tre möbler. Apple avvisar händelser om sådant som
  redan finns eller återkommer för ofta (2.3.13, Momiji 23 dec). En händelse blir möjlig först med något nytt i spelet.
