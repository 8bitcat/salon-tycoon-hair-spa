# Salon Tycoon: Hair & Spa

*Tycoon (frisörsalong och spa)* · koncept k-202612221157-1 från Studions konceptfabrik, släppt i produktion av Carl 2026-12-22 17:08:27

**Namnet är redan reserverat i App Store Connect:** Salon Tycoon: Hair & Spa, Apple ID 6850642197, bundle-id io.eightbitcat.salontycoonhairspa. Använd det, skapa ingen ny app.

> Bygg upp en liten frisörstol i en källarlokal till en hel skönhetssalong och ett spa med bastu, pool, nagelbord och massage, rum för rum.

Du ärver en trång frisörlokal med en stol, en spegel och en kassa i en mysig småstad. Du ställer själv ut stolar, tvättfåtöljer och nagelbord, anställer frisörer, nagelteknikerna och massörer, och kunderna går mellan rummen med en bubbla som visar vad de vill ha. Tio nivåer tar dig från hörnsalongen till ett spa vid sjön.

## Namn och sökord
Undertitel: **Idle Beauty Spa & Hair Games**. «Salon Tycoon: Hair & Spa» innehåller sökordet «salon tycoon»: de tio första träffarna i App Store har 123 k betyg tillsammans, och 0 av dem har över 100 000. Det ger 54 poäng, mot 51 för «Hair Salon Tycoon: Idle Spa».

Sökord: salon tycoon, spa tycoon, hair salon, beauty salon, idle tycoon, nail salon, spa game, makeover

## Grafikstilen (jämförelse, 1–5)
- pixel: genre 5, målgrupp 3, sticker ut 5, bygga 5 = **18** – Rummen syns uppifrån och snett, och där går många små kunder mellan stationerna med frisyrer som byts. Det passar Drömgården-stilen, och kit.js har redan figurer, ritverktyg och den varma paletten.
- vektor/platt: genre 3, målgrupp 4, sticker ut 3, bygga 4 = **14** – Stilen är ren och går fort att bygga. Den blir dock lätt kall och generisk för en mysig salong full av liv, och då känns pengarna som studsar och ångan från bastun inte lika mycket.
- low poly: genre 4, målgrupp 4, sticker ut 2, bygga 2 = **12** – Idle Barber Shop, Cinema Tycoon och TV Empire ser redan ut så här, så spelet skulle smälta in i listan. Varje stol, bastu och pool kräver också en egen Blender-modell.

## Så spelas det
- Kunden kommer in genom dörren och ställer sig i kön till receptionen
- Du trycker på receptionen och kunden checkar in och går till tvättfåtöljen
- Frisören klipper, och du trycker på mynten som studsar upp över stolen
- Kunden går vidare till nagelbordet eller bastun om rummet finns
- Mynten räcker till ett nytt nagelbord, som du ställer ut i rummet
- Nivåstapeln fylls och rummet Massage låses upp med en avtäckning

## Kärnloop
- Kunder köar och går mellan stationerna
- Personalen arbetar och mynt studsar upp
- Köp och ställ ut nya stationer och möbler
- Uppgradera rum och anställ personal
- Fyll nivåstapeln och lås upp nästa rum

## Huvudskärmen (skiss)
```
[Meny] 1240 mynt [Butik]
Nivå 3  [######----] 238/300
+------------+-----------+
| RECEPTION  | VÄNTRUM   |
|  [kassa]   | o o  [ ]  |
+------------+-----------+
| KLIPP  ##  | NAGLAR    |
|  [s] [s]   | [b]  [b]  |
+------------+-----------+
| BASTU  ~~  | MASSAGE   |
| (låst 300) | (låst)    |
+------------+-----------+
[Bygg] [Personal] [Uppdrag]
```

## Progression
Tio nivåer: hörnsalong, frisörsalong, nagelstudio, skönhetssalong, dagspa, bastu och relax, pool, hudvård, hotellspa och spa vid sjön. Varje nivå gör rummen större och låser upp nya rumstyper (tvätt, klipp, färg, naglar, smink, bastu, massage, pool, hudvård, frukostbar). Nivåstapeln står alltid överst, och nästa låsta rum visas med pris och en grå ram.

## Skäl att komma tillbaka
- Salongen tjänar mynt medan du är borta (upp till 8 h), och kassan väntar när du kommer tillbaka
- Dagens tre uppdrag och en gåva per dag med förlåtande streak
- Veckans tema (bröllopsvecka, sommarlook) ger egna möbler att samla

## Notiser
- Lokal: «Kassan är full – 2 400 mynt väntar i salongen»
- Lokal: «Bastun är klar att invigas!»
- Server: «Din kompis Elin öppnade just ett spa – titta in och ge en gåva»

## Pengar och drivkrafter
**Kroken** (de första 30 sekunderna: vad får spelaren att börja och fastna): Första kunden kommer in inom 5 sekunder, du trycker på receptionen och ser frisören klippa och mynten studsa upp. Efter 30 sekunder räcker mynten till en andra stol, och guiden låter dig ställa ut den själv.

**Loopen** (kärnloopen och varför man spelar en runda till): Kunder kommer, personalen arbetar och mynten blir nya stolar, bord och rum. Nivåstapeln visar hela tiden till exempel «238/300 till Bastun», och nästa låsta rum står grått i salongen med priset på.

**Återkomsten** (varför man kommer tillbaka i morgon): Kassan fylls medan du är borta, dagens uppdrag och gåvan väntar, och en byggtid på bastun blir klar över natten. Veckans tema ger möbler som bara finns den veckan.

**Så tjänar vi pengar** (köpen, priserna och modellen): Startpaket 29 kr, Receptionist 49 kr, Lyxmöbler 59 kr, Diamantkista 99 kr och Allt i spa 249 kr. Inga annonser och ingen spårning.

**Varför man köper** (vad som får spelaren att vilja köpa, och i vilket ögonblick köpet erbjuds): Köpet erbjuds där bristen uppstår: när mynten inte räcker till nästa rum, när kön till receptionen svämmar över och när ett nytt rum står tomt och väntar på möbler. Startpaketet kommer en gång, direkt efter första nivån.

**Längre fram med köp** (hur köpen tar spelaren längre fram utan att det blir orättvist): Köpen ger fart (diamanter, dubbla mynt), bekvämlighet (receptionisten) och utseende (möbelpaket). Spelaren tävlar inte mot någon, och alla rum och nivåer går att nå gratis på några dagar.

## Så får vi folk att betala
Spelet är gratis och tjänar pengar på köp som hjälper progressionen: diamanter för att bygga snabbare, en VIP-receptionist som tar emot kunderna själv och möbelpaket i olika teman. Spelaren betalar för att komma snabbare till nästa rum och för att salongen ska se ut som hen vill.

- Startpaket (29 kr): 500 diamanter, en guldstol och 2 h dubbla mynt – erbjuds: En gång efter att första nivån är klar, från pass 3, gäller i 72 h
- Receptionist (49 kr): En receptionist som checkar in alla kunder själv för alltid – erbjuds: När kön till receptionen blir lång på nivå 2–3
- Lyxmöbler (59 kr): Ett paket med marmor, guldspeglar och 20 % mer betalt från rummen där de står – erbjuds: I butiken och när ett nytt rum öppnas
- Diamantkista (99 kr): 3 000 diamanter (bäst värde) – erbjuds: I butiken och när en byggtid är lång
- Allt i spa (249 kr): Receptionist, lyxmöbler, 5 000 diamanter och dubbla mynt för alltid – erbjuds: Som jämförelse överst i butiken från nivå 4

Första erbjudandet: Startpaketet visas tidigast i pass 3, efter första klara nivån, aldrig i guiden. Inga annonser och ingen spårning: alla tio nivåer och alla rum går att nå med mynt som tjänas i spelet, köpen gör det bara snabbare eller finare.

## Stil
Grafikstil: **pixel** – Ingen av de tio största salong- och tycoonspelen är i pixelstil. De är blanka 3D- eller låg-poly-tecknade, så en varm och mysig pixelsalong syns direkt i sökresultatet. Pixel får också högst poäng på bygga och genre, eftersom många små kunder, personal och stationer ritas snabbast och mest enhetligt med kit.js. (pixelstilen: C:\Users\palss\.claude\rules\pixelstil.md)

Drömgården-stilen (2×2-pixlar, sel-out-kontur, ljus uppifrån vänster). Rummen syns uppifrån och snett, med varmt trägolv, persikofärgade kakel och växter. Kunderna har frisyrer som byts efter klippningen, och personalen har rosa och mintgröna förkläden. I salongen står frisörstolar, tvättfåtöljer, nagelbord, en bastu med ånga, massagebänkar och en pool med glittrande vatten.

Palett: #2a1c1e, #a8645a, #fff8ec, #e88a9a, #7cc4a4

## Ljud
Lugn lounge-jazz och bossa från ACE-Step. Saxen klipper, föhnen surrar, mynten klingar och bastun fräser. Kunderna fnissar nöjt när de är klara. Stable Audio gör ljudeffekterna.

## Motor
Tycoonmotorn i Pixel Pizza (köer, personal, idle-inkomst) med rumsbygget och tio nivåer från Hospital Tycoon. kit.js, figur.js och möbelritningen kopieras från Drömgården.

## Konkurrensen i App Store (App Store-data)
- Monster High™ Beauty Salon (CRAZY LABS BY TABTALE , G.P.): 400917 betyg, 4.6★, Free
- Hair Dye! (CRAZY LABS BY TABTALE , G.P.): 214404 betyg, 4.5★, Free
- Girls Hair Salon (Pazu Games Ltd): 138097 betyg, 4.5★, Free
- Makeup ASMR: Makeover Story (JUNGFRAU TECH PTE. LTD.): 128574 betyg, 4.8★, Free
- Hair Salon: Beauty Salon Game (Superboost Soft Limited): 20934 betyg, 4.4★, Free

## Risker
- Den liknar Hospital Tycoon och Hotel Tycoon för mycket om rummen inte får egna handlingar (klippning byter frisyr, bastun ångar)
- Frisyrer och kunder måste se olika ut för att inte bli tjatiga, och det kräver många sprites
- Konkurrensen på hair salon är hård, så namnet behöver testas mot riktig App Store-data

## Varför
Spelet följer exakt det upplägg Carl har godkänt fem gånger (litet start, ställ ut själv, rum, personal, tio nivåer), har ett tema med bred publik som fabriken inte har, och kan byggas snabbt på befintlig motor.

Konceptsidan med bilder: tornet → Studio → Öppna sidan
