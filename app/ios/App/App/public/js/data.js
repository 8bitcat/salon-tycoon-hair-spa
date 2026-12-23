// Salongens tabeller: rum, nivåer, dekor, uppdrag, teman och namn. Texter är par [engelska, svenska] (js/i18n.js).
// lon = mynt för en behandling, tid = sekunder i stolen, bygg = byggtid i sekunder, g = glans per nöjd kund
// takten i spelet, mätt med balansagenten (BESLUT.md «Balansen»). borta = andel av inkomsten när man är borta, bortaGlans = glans i timmen per rumsglans,
// hopp = diamanter för att hoppa över 10 minuter och hur priset växer, upp = uppgraderingens första pris (andel av rummets) och ökning per nivå
export const BALANS = { borta: .025, bortaGlans: 2, hopp: [6, .65], upp: [.12, 1.3] };
export const RUM = {
  klipp:   { niva: 1, pris: 0, bygg: 0, lon: 10, tid: 7, g: 1, sida: 0, rad: 0, namn: ['Hair Studio', 'Klippstudion'], arb: ['Stylist', 'Frisör'], st: ['Styling chair', 'Frisörstol'], om: ['Cuts and new hairstyles.', 'Klippning och nya frisyrer.'] },
  tvatt:   { niva: 1, pris: 400, bygg: 5, lon: 16, tid: 6, g: 1, sida: 1, rad: 0, namn: ['Wash Corner', 'Tvätthörnan'], arb: ['Hair washer', 'Hårtvättare'], st: ['Wash chair', 'Tvättfåtölj'], om: ['Warm water and lots of foam.', 'Varmt vatten och massor av skum.'] },
  farg:    { niva: 2, pris: 5000, bygg: 120, lon: 42, tid: 9, g: 2, sida: 0, rad: 1, namn: ['Color Bar', 'Färgbaren'], arb: ['Colorist', 'Färgare'], st: ['Color chair', 'Färgstol'], om: ['Guests leave with a new hair color.', 'Kunderna går ut med ny hårfärg.'] },
  naglar:  { niva: 3, pris: 45000, bygg: 600, lon: 105, tid: 9, g: 3, sida: 1, rad: 1, namn: ['Nail Studio', 'Nagelstudion'], arb: ['Nail artist', 'Nageltekniker'], st: ['Nail table', 'Nagelbord'], om: ['Polish in every color.', 'Nagellack i alla färger.'] },
  smink:   { niva: 4, pris: 300000, bygg: 1800, lon: 260, tid: 9, g: 4, sida: 0, rad: 2, namn: ['Makeup Room', 'Sminkrummet'], arb: ['Makeup artist', 'Makeupartist'], st: ['Makeup mirror', 'Sminkspegel'], om: ['Mirrors with warm lights.', 'Speglar med varma lampor.'] },
  massage: { niva: 5, pris: 1600000, bygg: 3600, lon: 620, tid: 11, g: 6, sida: 1, rad: 2, namn: ['Massage', 'Massage'], arb: ['Masseur', 'Massör'], st: ['Massage table', 'Massagebänk'], om: ['Soft towels and warm stones.', 'Mjuka handdukar och varma stenar.'] },
  bastu:   { niva: 6, pris: 5000000, bygg: 7200, lon: 1450, tid: 11, g: 8, sida: 0, rad: 3, namn: ['Sauna', 'Bastun'], arb: ['Sauna host', 'Bastuvärd'], st: ['Sauna bench', 'Bastulave'], om: ['Steam rises from the hot stones.', 'Ångan stiger från de heta stenarna.'] },
  pool:    { niva: 7, pris: 9000000, bygg: 10800, lon: 3300, tid: 11, g: 11, sida: 1, rad: 3, namn: ['Pool', 'Poolen'], arb: ['Pool host', 'Poolvärd'], st: ['Pool', 'Bassäng'], om: ['Warm, glittering water.', 'Varmt, glittrande vatten.'] },
  hud:     { niva: 8, pris: 16000000, bygg: 18000, lon: 7200, tid: 10, g: 15, sida: 0, rad: 4, namn: ['Skin Care', 'Hudvården'], arb: ['Skin therapist', 'Hudterapeut'], st: ['Skin care chair', 'Hudvårdsstol'], om: ['Green masks and cool cucumber.', 'Gröna masker och sval gurka.'] },
  bar:     { niva: 9, pris: 32000000, bygg: 25200, lon: 15000, tid: 9, g: 20, sida: 1, rad: 4, namn: ['Breakfast Bar', 'Frukostbaren'], arb: ['Barista', 'Barista'], st: ['Café table', 'Cafébord'], om: ['Fresh juice and warm croissants.', 'Färsk juice och varma croissanter.'] },
  sjo:     { niva: 10, pris: 70000000, bygg: 36000, lon: 33000, tid: 12, g: 28, sida: 0, rad: 5, namn: ['Lake Deck', 'Sjöbryggan'], arb: ['Spa host', 'Spavärd'], st: ['Hot tub', 'Badtunna'], om: ['Bubbling hot tubs by the lake.', 'Bubblande badtunnor vid sjön.'] },
};
export const RUMSID = Object.keys(RUM);
// Utbyggnaden: en rad i taget ger två tomma ytor där spelaren väljer rum. Rad 1 finns från start.
export const RADER = [null, { niva: 2, pris: 2500, bygg: 60 }, { niva: 4, pris: 150000, bygg: 1200 }, { niva: 6, pris: 3000000, bygg: 5400 }, { niva: 8, pris: 9000000, bygg: 14400 }];
// glans + krav = det som behövs för att nå nivån. mynt/dia = gåvan när den nås
// krav: ['rum', rum] byggt · ['rn', rum, nivå] · ['stol', antal] · ['pers', antal] · ['rad', antal] · ['stil', olika frisyrer] · ['dekor', utställda] · ['prov', sak man gör (gaster.js), antal]
export const NIVAER = [
  { glans: 0, namn: ['Corner Salon', 'Hörnsalongen'] },
  { glans: 60, mynt: 400, dia: 10, krav: [['rum', 'tvatt'], ['stol', 3], ['prov', 'spegel', 2]], namn: ['Hair Salon', 'Frisörsalongen'] },
  { glans: 500, mynt: 2500, dia: 10, krav: [['rad', 2], ['rum', 'farg'], ['pers', 5], ['prov', 'ratt', 3]], namn: ['Nail Studio', 'Nagelstudion'] },
  { glans: 2500, mynt: 15000, dia: 15, krav: [['rum', 'naglar'], ['rn', 'klipp', 10], ['stol', 10], ['prov', 'sar', 3]], namn: ['Beauty Salon', 'Skönhetssalongen'] },
  { glans: 9000, mynt: 80000, dia: 15, krav: [['rad', 3], ['rum', 'smink'], ['dekor', 2], ['prov', 'rusp', 12]], namn: ['Day Spa', 'Dagspat'] },
  { glans: 25000, mynt: 400000, dia: 20, krav: [['rum', 'massage'], ['rn', 'farg', 12], ['pers', 16], ['prov', 'svit', 3]], namn: ['Sauna & Relax', 'Bastu och relax'] },
  { glans: 40000, mynt: 1500000, dia: 20, krav: [['rad', 4], ['rum', 'bastu'], ['stil', 8], ['prov', 'brud', 4]], namn: ['Pool Club', 'Poolklubben'] },
  { glans: 66000, mynt: 3000000, dia: 25, krav: [['rum', 'pool'], ['rn', 'naglar', 15], ['stol', 26], ['prov', 'allt', 4]], namn: ['Skin Clinic', 'Hudvårdssalongen'] },
  { glans: 95000, mynt: 8000000, dia: 30, krav: [['rad', 5], ['rum', 'hud'], ['dekor', 8], ['prov', 'stjarna', 5]], namn: ['Hotel Spa', 'Hotellspat'] },
  { glans: 200000, mynt: 20000000, dia: 100, krav: [['rum', 'bar'], ['rn', 'massage', 15], ['pers', 32], ['prov', 'rusp', 20]], namn: ['Spa by the Lake', 'Spa vid sjön'] },
];
// gränserna i 1.0 bygge 1, för att räkna om sparade spel
export const GLANS1 = [0, 30, 160, 700, 2800, 8500, 20000, 40000, 72000, 120000];
export const MAXRUM = 30;
// dekor: varje sak gör något eget i rummet den står i. pris i mynt (× salongens inkomst per minut) eller diamanter
// ef: ['lon', %] mer betalt · ['fart', %] snabbare · ['glans', %] mer glans · ['dricks', %] chans till dubbelt · i hela salongen: ['spegel', %] oftare spegelkunder · ['borta', %] mer när man är borta
export const DEKOR = {
  monstera: { min: 2, ef: ['lon', 5], namn: ['Monstera', 'Monstera'] }, tavla: { min: 2, ef: ['glans', 15], namn: ['Meadow painting', 'Ängstavla'] }, lampa: { min: 3, ef: ['fart', 6], namn: ['Floor lamp', 'Golvlampa'] }, hylla: { min: 3, ef: ['dricks', 6], namn: ['Bottle shelf', 'Flaskhylla'] },
  palm: { min: 5, ef: ['lon', 7], namn: ['Little palm', 'Liten palm'] }, hjartan: { min: 5, ef: ['glans', 20], namn: ['Wall hearts', 'Vägghjärtan'] }, rosor: { min: 8, ef: ['dricks', 8], namn: ['Rose pot', 'Rosenkruka'] }, klocka: { min: 8, ef: ['fart', 8], namn: ['Wall clock', 'Väggklocka'] },
  katt: { dia: 60, ef: ['dricks', 12], namn: ['Salon cat', 'Salongskatten'] }, neon: { dia: 60, ef: ['spegel', 15], namn: ['Neon sign', 'Neonskylt'] }, fontan: { dia: 120, ef: ['fart', 12], namn: ['Fountain', 'Fontän'] }, guldspegel: { dia: 120, ef: ['spegel', 25], namn: ['Golden mirror', 'Guldspegel'] },
  foto: { stam: 1, ef: ['dricks', 10], namn: ['Photo of a regular', 'Foto av en stamkund'] },
  guldpalm: { kop: 'startpaket', ef: ['lon', 12], namn: ['Golden palm', 'Guldpalm'] },
  tarta: { tema: 0, ef: ['glans', 25], namn: ['Wedding cake', 'Bröllopstårta'] }, baage: { tema: 0, ef: ['spegel', 15], namn: ['Flower arch', 'Blomsterbåge'] }, duvor: { tema: 0, ef: ['dricks', 10], namn: ['White doves', 'Vita duvor'] },
  parasoll: { tema: 1, ef: ['lon', 9], namn: ['Parasol', 'Parasoll'] }, ananas: { tema: 1, ef: ['dricks', 10], namn: ['Giant pineapple', 'Jätteananas'] }, surf: { tema: 1, ef: ['fart', 10], namn: ['Surfboard', 'Surfbräda'] },
  gran: { tema: 2, ef: ['glans', 25], namn: ['Glittering tree', 'Glittergran'] }, lyktor: { tema: 2, ef: ['borta', 8], namn: ['Lanterns', 'Lyktor'] }, krans: { tema: 2, ef: ['lon', 9], namn: ['Winter wreath', 'Vinterkrans'] },
  korsbar: { tema: 3, ef: ['glans', 25], namn: ['Cherry tree', 'Körsbärsträd'] }, tehylla: { tema: 3, ef: ['borta', 8], namn: ['Tea table', 'Tebord'] }, solfjader: { tema: 3, ef: ['fart', 10], namn: ['Silk fan', 'Sidensolfjäder'] },
};
// [vägg, golv] som passar ihop i samma rum: +10 % betalt
export const PAR = [['tavla', 'monstera'], ['klocka', 'lampa'], ['hjartan', 'rosor'], ['hylla', 'palm'], ['neon', 'katt'], ['guldspegel', 'fontan'], ['guldspegel', 'guldpalm'], ['duvor', 'tarta'], ['duvor', 'baage'], ['surf', 'ananas'], ['surf', 'parasoll'], ['krans', 'gran'], ['krans', 'lyktor'], ['solfjader', 'korsbar'], ['solfjader', 'tehylla']];
export const PARLON = 10, EFTEXT = { lon: ['+{0}% pay', '+{0} % betalt'], fart: ['{0}% faster', '{0} % snabbare'], glans: ['+{0}% sparkle', '+{0} % glans'], dricks: ['{0}% chance of a tip', '{0} % chans till dricks'], spegel: ['+{0}% mirror guests', '+{0} % spegelkunder'], borta: ['+{0}% while away', '+{0} % när du är borta'] };
// rummens möbler byts ut vid de här nivåerna
export const MOBELNIVA = [5, 10, 15, 20, 30], mobelsteg = (n) => MOBELNIVA.filter((x) => n >= x).length;
export const TEMAN = [
  { namn: ['Wedding Week', 'Bröllopsveckan'], steg: ['duvor', 'tarta', 'baage'] }, { namn: ['Summer Look', 'Sommarlook'], steg: ['surf', 'ananas', 'parasoll'] },
  { namn: ['Cozy Winter', 'Vintermys'], steg: ['krans', 'lyktor', 'gran'] }, { namn: ['Cherry Blossom', 'Körsbärsblom'], steg: ['solfjader', 'tehylla', 'korsbar'] },
];
export const TEMASTEG = [60, 240, 500];       // rosetter för varje möbel
// frisyrerna i Stilboken (nummer = figurens frisyr) med kundens önskan som ledtråd
export const STILAR = [null,
  { namn: ['Sleek Bob', 'Rak page'], ons: ['Straight bangs and hair down to my chin, please.', 'Rak lugg och hår till hakan, tack.'] },
  { namn: ['Long & Straight', 'Långt svall'], ons: ['Leave it long and smooth, all the way down.', 'Låt det vara långt och slätt, hela vägen ner.'] },
  { namn: ['Side Ponytail', 'Hästsvans'], ons: ['Tie it up on one side so it swings when I walk.', 'Sätt upp det på ena sidan så att det svänger när jag går.'] },
  { namn: ['Top Knot', 'Toppknut'], ons: ['Roll it all up into a ball on top of my head.', 'Rulla upp allt till en boll högst upp på huvudet.'] },
  { namn: ['Cloud', 'Molnet'], ons: ['Big and round, like cotton candy!', 'Stort och runt, som sockervadd!'] },
  { namn: ['Short Crop', 'Kortklippt'], ons: ['Short and simple. It must dry in one minute.', 'Kort och enkelt. Det ska torka på en minut.'] },
  { namn: ['Ringlets', 'Korkskruvar'], ons: ['Lots of little bouncy curls, please.', 'Massor av små studsiga lockar, tack.'] },
  { namn: ['Two Braids', 'Två flätor'], ons: ['One braid on each side, with red ribbons.', 'En fläta på varje sida, med röda band.'] },
  { namn: ['Side Sweep', 'Sidlugg'], ons: ['Short, with bangs that sweep to the side.', 'Kort, med en lugg som sveper åt sidan.'] },
  { namn: ['Beach Waves', 'Strandvågor'], ons: ['Long and wavy, as if I just swam in the sea.', 'Långt och vågigt, som om jag nyss badat i havet.'] },
];
export const STILSTEG = [1, 5, 15];           // gånger för brons, silver och guld (varje steg +2 % inkomst)
export const UPPDRAG = {
  kunder: { mal: [20, 40, 60], text: ['Make {0} guests happy', 'Gör {0} kunder nöjda'] }, spegel: { mal: [2, 3, 4], text: ['Style {0} guests at the mirror', 'Styla {0} kunder vid spegeln'] },
  mynt: { mal: [25, 50, 80], text: ['Tap {0} coin piles', 'Tryck på {0} mynthögar'] }, upp: { mal: [3, 5, 8], text: ['Upgrade rooms {0} times', 'Uppgradera rum {0} gånger'] }, disk: { mal: [15, 25, 40], text: ['Check in {0} guests', 'Checka in {0} kunder'] },
};
export const UPPDRAGDIA = 4, UPPDRAGROS = 12;
export const GAVOR = [{ dia: 5 }, { mynt: 10 }, { dia: 10 }, { mynt: 20 }, { dia: 15, ros: 15 }, { mynt: 40 }, { dia: 50 }];   // mynt = minuters inkomst
export const NAMN = ['Elin', 'Noor', 'Milo', 'Saga', 'Aiko', 'Leo', 'Zara', 'Otis', 'Vera', 'Kofi', 'Lina', 'Hugo', 'Maja', 'Omar', 'Tess', 'Nils', 'Ruby', 'Ivo', 'Alma', 'Theo', 'Yara', 'Max', 'Stella', 'Finn', 'Luna', 'Ravi', 'Ella', 'Bo', 'Mina', 'Sam', 'Cleo', 'Adam', 'Nora', 'Kai', 'Iris', 'Jon', 'Freja', 'Dani', 'Lou', 'Vide', 'Rosa', 'Emil', 'Tuva', 'Ali'];
export const SALONGSNAMN = [['Golden Scissors', 'Guldsaxen'], ['Pink Comb', 'Rosa kammen'], ['Curly Corner', 'Lockiga hörnet'], ['Silver Mirror', 'Silverspegeln'], ['Mint & Rose', 'Mynta och ros'], ['Happy Hair', 'Glada håret'], ['Velvet Towel', 'Sammetshandduken'], ['Lotus Room', 'Lotusrummet'], ['Bubble House', 'Bubbelhuset'], ['Moon Spa', 'Månspat'], ['Little Foam', 'Lilla skummet'], ['Sunny Salon', 'Solsalongen']];
