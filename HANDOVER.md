# Salon Tycoon: Hair & Spa – överlämning (24 dec 2026)

Bundle `io.eightbitcat.salontycoonhairspa`, Apple ID 6850642197, repo `8bitcat/salon-tycoon-hair-spa` (publikt, Pages =
startsida, integritet, support och senare version.json). Server: Cloudflare Worker `salon` på https://salon.8bitcat.io.
Koncept: `KONCEPT.md`. Alla val och K1–K27-kontrollen: `BESLUT.md`.

## Läget nu
- **1.0 är ute i App Store** sedan 24 dec. Självuppdatering **1.0.1** (allt från bygge 2–8, köpskyddet och guidefixen) släpptes samma dag.
- **Appversion 1.0.1 (bygge 9) granskas:** reviewSubmission `55faf322-1ff5-48c0-8eaf-6cd8d6032984`, WAITING_FOR_REVIEW sedan 24 dec 18:33,
  AFTER_APPROVAL, med köpet `tema`. Samma spelkod som självuppdateringen. **Ingen självuppdatering medan den granskas.**
- **App Store-bilderna och ikonen byts med 1.0.1.** Siffror före och efter det datum då 1.0.1 går ut går inte att jämföra rakt av.
- **TestFlight:** bygge 9 VALID, IN_BETA_TESTING, Carl INSTALLED. inskickskoll 0 fel, 0 varningar.
- **Butiken:** 15 språk, 90 bilder (bara 6,9"), gratis, 174 länder (inte Kina).
- **Inget riktigt köp är bekräftat än.** Alla sju är provköpta med låtsad butik (kopkollen 7/7).

- **Balansen** är mätt (BESLUT.md «Balansen»). Ändras priser, belöningar, tider eller nivåer: kopiera `spel/js` till
  `C:\GamesProjects\balansagenten\kopior\salontycoonhairspa\js`, kör `node agent.mjs salontycoonhairspa --fron 3 --samtidigt 2` och
  `node krav.mjs salontycoonhairspa`. Den ska svara I BALANS före varje bygge.

## Nästa steg
1. **När 1.0.1 är godkänd:** starta PPO-testet med spegelstunden först (p6) och lägg upp Bröllopsveckan som händelse (p7). De väntar, eftersom
   ett test nu skulle jämföra med de gamla bilderna. Verktyg att kopiera: `mobilfabriken/app/tools/asc-ppo.mjs` och `asc-event.mjs`
   (byt app-id). Nya ändringar går sedan ut med `node tools/slapp.mjs 1.0.2 "Vad som är nytt"`.
2. **Vid avslag:** `node asc/asc-app.mjs inskick`, läs `D:\GamesProjects\APPLE-FEL.md`, rätta och skicka om. Undantag: vid **4.3(a)** skickas inget
   in igen förrän Carl har sett en plan.
3. **Medan 1.0.1 granskas:** ändringar byggs som nästa bygge av 1.0.1 till TestFlight. Rör inte inskicket.
4. **Kolla köpen** i `stats.8bitcat.io/r` (`kop_fel_rader`) dagen efter släppet. Fel minuterna efter inskicket är Apples granskning.

## Så här gör man
- **Bygga:** `node D:/GamesProjects/kontrolltorn/app/jobb/jobb.mjs ny --ko bygg …`, sedan `kor <jobb> -- wsl.exe -d Ubuntu -- bash
  /mnt/c/GamesProjects/salon-tycoon-hair-spa/ios-linux/bygg.sh salong <version>` (med `MSYS_NO_PATHCONV=1`).
- **Prova:** `node tools/testa.cjs guide|kop|spela|utbygg|lange|gaster|strand|menyer [språk]`, `node tools/apa.cjs` (slumptryck), `node tools/lasning.mjs` (låsta salonger),
  `node tools/sim.mjs` (balans), `cd server && node test.mjs` (servern).
- **Texter:** samma nycklar i alla 13 filer i `spel/js/i18n/`. `node tools/i18n-koll.mjs` ska ge 0 fel.
- **Före/efter-bilder:** `node tools/omritning.cjs fore|efter [scen,scen]`, tornsidan: `python tools/tornsida.py "<text>"`.
- **Butiksbilder:** `node tools/storebilder.cjs alla` (eller `iap`), sedan `node asc/asc-app.mjs bilder`.
- **Likhetskoll före varje inskick:** gränsen är 30 %, spelet låg på högst 25 % den 24 dec (Pet Shop). Lägg också
  butiksbilderna bredvid syskonspelens, se APPLE-FEL.md 4.3(a).

## Fällor
- **`&` i appnamnet:** `forbered.sh` gör om det till `&amp;` för Info.plist. Under ikonen står bara «Salon Tycoon».
- **429 från Apple:** nyckeln delas av alla spel. Verktygen väntar och fortsätter själva, så döda dem inte.
- **Redigera `spel/`, aldrig `app/www/`**, som är byggets kopia.
- **Inte provat:** spelet på en riktig iPhone, ljuden med öronen och texterna av någon som har språken som modersmål.
