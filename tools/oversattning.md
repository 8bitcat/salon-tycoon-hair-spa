# Översätta Salon Tycoon: Hair & Spa

Mysigt salong- och spaspel i pixelgrafik. Tonen är varm, enkel och lekfull, du-tilltal (informellt). Skriv som en infödd spelutvecklare, inte ord för ord.
Källor: `tools/texter.json` (engelska → svenska, båda är original), `app/appstore-en.md`, `asc/asc-iap.mjs` (PRODUKTER), `app/bildtexter-en.json`.

Per språk skrivs fyra filer (spelspråk → App Store-språk: de→de-DE fr→fr-FR es→es-ES it→it pt→pt-BR nl→nl-NL da→da nb→no fi→fi pl→pl tr→tr id→id ms→ms):
1. `spel/js/i18n/<spelspråk>.js`: `export default { "English": "…" };` alla nycklar ur texter.json, exakt samma `{0}` `{1}`.
2. `app/appstore-<App Store-språk>.md`: samma rubriker och kodblock som appstore-en.md, men utan **Notes**. Name = `Salon Tycoon: Hair & Spa` oöversatt. Subtitle ≤ 30, Promotional ≤ 170, Keywords ≤ 100 tecken (egna sökord på språket, komma utan mellanslag, inga ord ur namn/undertitel). Ordet gratis bara i Description. URL:er och Copyright oförändrade. Inga emojier.
3. `app/iap-<App Store-språk>.json`: `{ "pase": [namn ≤ 30, beskrivning ≤ 45], "startpaket": …, "receptionist": …, "lyx": …, "kista": …, "allt": … }`. Samma namn som i spelet.
4. `app/bildtexter-<spelspråk>.json`: 6 rubriker i samma ordning, högst 34 tecken var.

Ordlista: sparkle/glans = poängen som fyller nivåstapeln. station = plats i ett rum. Goals = dagens uppdrag. Styles/Style Book = frisyrsamlingen. rosettes = rosetter som samlas för veckans tema. "Place" = knappen «Ställ ut». "Open" = knappen «Öppna». "Lv {0}" = kort nivå, högst 6 tecken. Frisyrernas önskningar är ledtrådar: de ska beskriva frisyren men inte nämna dess namn. "Styling chair", "Wash chair" osv. är möbler. {0} framför ett substantiv kan vara 1 eller många: välj en form som funkar för båda, eller skriv «Kunder: {0}».
Knappar och flikar (korta engelska texter) ska vara korta: högst ca 40 % längre. Build, Staff, Styles, Goals: högst 10 tecken.
Bara tecken som finns i `tools/tecken.json`. Kör `node tools/i18n-koll.mjs <språk>`: 0 fel krävs, breda rader kortas om det går.
