# Salon Tycoon: Hair & Spa – överlämning (22 dec 2026)

Bundle `io.eightbitcat.salontycoonhairspa`, Apple ID 6850642197, repo `8bitcat/salon-tycoon-hair-spa` (publikt, Pages =
startsida, integritet, support och senare version.json). Server: Cloudflare Worker `salon` på https://salon.8bitcat.io.
Koncept: `KONCEPT.md`. Alla val och K1–K27-kontrollen: `BESLUT.md`.

## Läget nu
- **1.0 (bygge 1) granskas:** reviewSubmission `8fca5f64-6e38-4f8e-9fef-6430402c685d`, WAITING_FOR_REVIEW sedan 22 dec 19:32,
  AFTER_APPROVAL, med alla sex köpen. **Koppla inte om bygget och dra inte tillbaka inskicket.**
- **TestFlight:** bygge 6 VALID, IN_BETA_TESTING, Carl INSTALLED (23 dec), I BALANS 21 av 21. inskickskoll 0 fel, 1 varning (spelet fanns inte i applistan).
- **Butiken:** 15 språk, 90 bilder, gratis, 174 länder (inte Kina).
- **Första rapporten** (42 förslag): 39 är byggda i bygge 4, se BESLUT.md. Kvar: p5 (köpet `tema`), p6 (PPO-test) och p7 (App Store-händelse),
  som alla kräver att 1.0 är godkänd.
- **Bygge 5 av 1.0** har all grafik omritad av Opus 5.6 (och allt från bygge 4). Det är bara för TestFlight.
  Före och efter: https://kingensdator.taildec823.ts.net/rapport/salon-tycoon-hair-spa-omritning/

- **Balansen** är mätt (BESLUT.md «Balansen»). Ändras priser, belöningar, tider eller nivåer: kopiera `spel/js` till
  `C:\GamesProjects\balansagenten\kopior\salontycoonhairspa\js`, kör `node agent.mjs salontycoonhairspa --fron 3 --samtidigt 2` och
  `node krav.mjs salontycoonhairspa`. Den ska svara I BALANS före varje bygge.

## Nästa steg
1. **När 1.0 är godkänd:** pusha och släpp ändringar som självuppdatering: `node tools/slapp.mjs 1.0.1 "Vad som är nytt"`.
   Aldrig medan en version ligger hos App Review.
2. **Vid avslag:** `node asc/asc-app.mjs inskick` visar skälet. Läs `D:\GamesProjects\APPLE-FEL.md`, rätta, bygg om,
   `asc-app.mjs bygge` och sedan `skicka`. Be Apple om en skärminspelning: `.vscode/film.cjs` filmar spelet.
3. **Medan 1.0 granskas:** nya ändringar byggs som nästa bygge av 1.0 till TestFlight. Rör inte inskicket.

4. **Efter godkännandet:** skicka `tema` i samma reviewSubmission som nästa version (köpet finns i App Store Connect, bild `granskning-tema.jpg`),
   starta PPO-testet med spegelstunden först och lägg upp Bröllopsveckan som händelse.
5. **Direkt när 1.0 är godkänd (eller avslagen): skicka in 1.0.1 med omritningen** (bygg.sh salong 1.0.1). Butiksbilderna på 15 språk i
   `app/store/skarmbilder/` och appikonen är redan omritade men inte uppladdade: `asc-app.mjs bilder --om`. 1.0 visar den gamla ikonen och
   de gamla bilderna, så det ska vara en ny appversion och inte bara en självuppdatering.

## Så här gör man
- **Bygga:** `node D:/GamesProjects/kontrolltorn/app/jobb/jobb.mjs ny --ko bygg …`, sedan `kor <jobb> -- wsl.exe -d Ubuntu -- bash
  /mnt/c/GamesProjects/salon-tycoon-hair-spa/ios-linux/bygg.sh salong <version>` (med `MSYS_NO_PATHCONV=1`).
- **Prova:** `node tools/testa.cjs guide|kop|spela|utbygg|lange|gaster|strand|menyer [språk]`, `node tools/apa.cjs` (slumptryck), `node tools/lasning.mjs` (låsta salonger),
  `node tools/sim.mjs` (balans), `cd server && node test.mjs` (servern).
- **Texter:** samma nycklar i alla 13 filer i `spel/js/i18n/`. `node tools/i18n-koll.mjs` ska ge 0 fel.
- **Före/efter-bilder:** `node tools/omritning.cjs fore|efter [scen,scen]`, tornsidan: `python tools/tornsida.py "<text>"`.
- **Butiksbilder:** `node tools/storebilder.cjs alla` (eller `iap`), sedan `node asc/asc-app.mjs bilder`.
- **Likhetskoll före varje inskick:** gränsen är 30 %, spelet låg på högst 26 % den 22 dec.

## Fällor
- **`&` i appnamnet:** `forbered.sh` gör om det till `&amp;` för Info.plist. Under ikonen står bara «Salon Tycoon».
- **429 från Apple:** nyckeln delas av alla spel. Verktygen väntar och fortsätter själva, så döda dem inte.
- **Redigera `spel/`, aldrig `app/www/`**, som är byggets kopia.
- **Inte provat:** spelet på en riktig iPhone, ljuden med öronen och texterna av någon som har språken som modersmål.
