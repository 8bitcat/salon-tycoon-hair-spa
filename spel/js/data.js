// Salongens tabeller: rum, nivåer, dekor, uppdrag, teman och namn. Texter är par [engelska, svenska] (js/i18n.js).
// lon = mynt för en behandling, tid = sekunder i stolen, bygg = byggtid i sekunder, g = glans per nöjd kund
export const RUM = {
  klipp:   { niva: 1, pris: 0, bygg: 0, lon: 10, tid: 7, g: 1, sida: 0, rad: 0, namn: ['Hair Studio', 'Klippstudion'], arb: ['Stylist', 'Frisör'], st: ['Styling chair', 'Frisörstol'], om: ['Cuts and new hairstyles.', 'Klippning och nya frisyrer.'] },
  tvatt:   { niva: 1, pris: 250, bygg: 5, lon: 16, tid: 6, g: 1, sida: 1, rad: 0, namn: ['Wash Corner', 'Tvätthörnan'], arb: ['Hair washer', 'Hårtvättare'], st: ['Wash chair', 'Tvättfåtölj'], om: ['Warm water and lots of foam.', 'Varmt vatten och massor av skum.'] },
  farg:    { niva: 2, pris: 1500, bygg: 40, lon: 42, tid: 9, g: 2, sida: 0, rad: 1, namn: ['Color Bar', 'Färgbaren'], arb: ['Colorist', 'Färgare'], st: ['Color chair', 'Färgstol'], om: ['Guests leave with a new hair color.', 'Kunderna går ut med ny hårfärg.'] },
  naglar:  { niva: 3, pris: 9000, bygg: 240, lon: 105, tid: 9, g: 3, sida: 1, rad: 1, namn: ['Nail Studio', 'Nagelstudion'], arb: ['Nail artist', 'Nageltekniker'], st: ['Nail table', 'Nagelbord'], om: ['Polish in every color.', 'Nagellack i alla färger.'] },
  smink:   { niva: 4, pris: 45000, bygg: 900, lon: 260, tid: 9, g: 4, sida: 0, rad: 2, namn: ['Makeup Room', 'Sminkrummet'], arb: ['Makeup artist', 'Makeupartist'], st: ['Makeup mirror', 'Sminkspegel'], om: ['Mirrors with warm lights.', 'Speglar med varma lampor.'] },
  massage: { niva: 5, pris: 180000, bygg: 1800, lon: 620, tid: 11, g: 6, sida: 1, rad: 2, namn: ['Massage', 'Massage'], arb: ['Masseur', 'Massör'], st: ['Massage table', 'Massagebänk'], om: ['Soft towels and warm stones.', 'Mjuka handdukar och varma stenar.'] },
  bastu:   { niva: 6, pris: 650000, bygg: 3600, lon: 1450, tid: 11, g: 8, sida: 0, rad: 3, namn: ['Sauna', 'Bastun'], arb: ['Sauna host', 'Bastuvärd'], st: ['Sauna bench', 'Bastulave'], om: ['Steam rises from the hot stones.', 'Ångan stiger från de heta stenarna.'] },
  pool:    { niva: 7, pris: 2200000, bygg: 7200, lon: 3300, tid: 11, g: 11, sida: 1, rad: 3, namn: ['Pool', 'Poolen'], arb: ['Pool host', 'Poolvärd'], st: ['Pool', 'Bassäng'], om: ['Warm, glittering water.', 'Varmt, glittrande vatten.'] },
  hud:     { niva: 8, pris: 7000000, bygg: 10800, lon: 7200, tid: 10, g: 15, sida: 0, rad: 4, namn: ['Skin Care', 'Hudvården'], arb: ['Skin therapist', 'Hudterapeut'], st: ['Skin care chair', 'Hudvårdsstol'], om: ['Green masks and cool cucumber.', 'Gröna masker och sval gurka.'] },
  bar:     { niva: 9, pris: 20000000, bygg: 14400, lon: 15000, tid: 9, g: 20, sida: 1, rad: 4, namn: ['Breakfast Bar', 'Frukostbaren'], arb: ['Barista', 'Barista'], st: ['Café table', 'Cafébord'], om: ['Fresh juice and warm croissants.', 'Färsk juice och varma croissanter.'] },
  sjo:     { niva: 10, pris: 60000000, bygg: 21600, lon: 33000, tid: 12, g: 28, sida: 0, rad: 5, namn: ['Lake Deck', 'Sjöbryggan'], arb: ['Spa host', 'Spavärd'], st: ['Hot tub', 'Badtunna'], om: ['Bubbling hot tubs by the lake.', 'Bubblande badtunnor vid sjön.'] },
};
export const RUMSID = Object.keys(RUM);
// glans = det som krävs för att nå nivån. mynt/dia = gåvan när den nås
export const NIVAER = [
  { glans: 0, namn: ['Corner Salon', 'Hörnsalongen'] }, { glans: 30, mynt: 700, dia: 15, namn: ['Hair Salon', 'Frisörsalongen'] }, { glans: 160, mynt: 3000, dia: 15, namn: ['Nail Studio', 'Nagelstudion'] },
  { glans: 700, mynt: 14000, dia: 20, namn: ['Beauty Salon', 'Skönhetssalongen'] }, { glans: 2800, mynt: 55000, dia: 20, namn: ['Day Spa', 'Dagspat'] }, { glans: 8500, mynt: 200000, dia: 25, namn: ['Sauna & Relax', 'Bastu och relax'] },
  { glans: 20000, mynt: 700000, dia: 25, namn: ['Pool Club', 'Poolklubben'] }, { glans: 40000, mynt: 2200000, dia: 30, namn: ['Skin Clinic', 'Hudvårdssalongen'] }, { glans: 72000, mynt: 7000000, dia: 40, namn: ['Hotel Spa', 'Hotellspat'] }, { glans: 120000, mynt: 20000000, dia: 100, namn: ['Spa by the Lake', 'Spa vid sjön'] },
];
export const MAXRUM = 30;
// dekor: +4 % betalt i rummet den står i. pris i mynt (× salongens inkomst per minut) eller diamanter
export const DEKOR = {
  monstera: { min: 2, namn: ['Monstera', 'Monstera'] }, tavla: { min: 2, namn: ['Meadow painting', 'Ängstavla'] }, lampa: { min: 3, namn: ['Floor lamp', 'Golvlampa'] }, hylla: { min: 3, namn: ['Bottle shelf', 'Flaskhylla'] },
  palm: { min: 5, namn: ['Little palm', 'Liten palm'] }, hjartan: { min: 5, namn: ['Wall hearts', 'Vägghjärtan'] }, rosor: { min: 8, namn: ['Rose pot', 'Rosenkruka'] }, klocka: { min: 8, namn: ['Wall clock', 'Väggklocka'] },
  katt: { dia: 60, namn: ['Salon cat', 'Salongskatten'] }, neon: { dia: 60, namn: ['Neon sign', 'Neonskylt'] }, fontan: { dia: 120, namn: ['Fountain', 'Fontän'] }, guldspegel: { dia: 120, namn: ['Golden mirror', 'Guldspegel'] },
  guldpalm: { kop: 'startpaket', namn: ['Golden palm', 'Guldpalm'] },
  tarta: { tema: 0, namn: ['Wedding cake', 'Bröllopstårta'] }, baage: { tema: 0, namn: ['Flower arch', 'Blomsterbåge'] }, duvor: { tema: 0, namn: ['White doves', 'Vita duvor'] },
  parasoll: { tema: 1, namn: ['Parasol', 'Parasoll'] }, ananas: { tema: 1, namn: ['Giant pineapple', 'Jätteananas'] }, surf: { tema: 1, namn: ['Surfboard', 'Surfbräda'] },
  gran: { tema: 2, namn: ['Glittering tree', 'Glittergran'] }, lyktor: { tema: 2, namn: ['Lanterns', 'Lyktor'] }, krans: { tema: 2, namn: ['Winter wreath', 'Vinterkrans'] },
  korsbar: { tema: 3, namn: ['Cherry tree', 'Körsbärsträd'] }, tehylla: { tema: 3, namn: ['Tea table', 'Tebord'] }, solfjader: { tema: 3, namn: ['Silk fan', 'Sidensolfjäder'] },
};
export const TEMAN = [
  { namn: ['Wedding Week', 'Bröllopsveckan'], steg: ['duvor', 'tarta', 'baage'] }, { namn: ['Summer Look', 'Sommarlook'], steg: ['surf', 'ananas', 'parasoll'] },
  { namn: ['Cozy Winter', 'Vintermys'], steg: ['krans', 'lyktor', 'gran'] }, { namn: ['Cherry Blossom', 'Körsbärsblom'], steg: ['solfjader', 'tehylla', 'korsbar'] },
];
export const TEMASTEG = [40, 120, 260];       // rosetter för varje möbel
// frisyrerna i Stilboken (nummer = figurens frisyr) med kundens önskan som ledtråd
export const STILAR = [null,
  { namn: ['Sleek Bob', 'Rak page'], ons: ['Straight bangs and hair down to my chin, please.', 'Rak lugg och hår till hakan, tack.'] },
  { namn: ['Long & Straight', 'Långt svall'], ons: ['Leave it long and smooth, all the way down.', 'Låt det vara långt och slätt, hela vägen ner.'] },
  { namn: ['Side Ponytail', 'Hästsvans'], ons: ['Tie it up on one side so it swings when I walk.', 'Sätt upp det på ena sidan så att det svänger när jag går.'] },
  { namn: ['Top Knot', 'Toppknut'], ons: ['Roll it all up into a ball on top of my head.', 'Rulla upp allt till en boll högst upp på huvudet.'] },
  { namn: ['Cloud', 'Molnet'], ons: ['Big and round, like a fluffy cloud!', 'Stort och runt, som ett fluffigt moln!'] },
  { namn: ['Short Crop', 'Kortklippt'], ons: ['Short and simple. It must dry in one minute.', 'Kort och enkelt. Det ska torka på en minut.'] },
  { namn: ['Ringlets', 'Korkskruvar'], ons: ['Lots of little bouncy curls, please.', 'Massor av små studsiga lockar, tack.'] },
  { namn: ['Two Braids', 'Två flätor'], ons: ['One braid on each side, with red ribbons.', 'En fläta på varje sida, med röda band.'] },
  { namn: ['Side Sweep', 'Sidlugg'], ons: ['Short, with bangs that sweep to the side.', 'Kort, med en lugg som sveper åt sidan.'] },
  { namn: ['Beach Waves', 'Strandvågor'], ons: ['Long and wavy, as if I came from the beach.', 'Långt och vågigt, som om jag kom från stranden.'] },
];
export const STILSTEG = [1, 5, 15];           // gånger för brons, silver och guld (varje steg +2 % inkomst)
export const UPPDRAG = {
  kunder: { mal: [20, 40, 60], text: ['Make {0} guests happy', 'Gör {0} kunder nöjda'] }, spegel: { mal: [2, 3, 4], text: ['Style {0} guests at the mirror', 'Styla {0} kunder vid spegeln'] },
  mynt: { mal: [25, 50, 80], text: ['Tap {0} coin piles', 'Tryck på {0} mynthögar'] }, upp: { mal: [3, 5, 8], text: ['Upgrade rooms {0} times', 'Uppgradera rum {0} gånger'] }, disk: { mal: [15, 25, 40], text: ['Check in {0} guests', 'Checka in {0} kunder'] },
};
export const UPPDRAGDIA = 8, UPPDRAGROS = 12;
export const GAVOR = [{ dia: 5 }, { mynt: 10 }, { dia: 10 }, { mynt: 20 }, { dia: 15, ros: 15 }, { mynt: 40 }, { dia: 50 }];   // mynt = minuters inkomst
export const NAMN = ['Elin', 'Noor', 'Milo', 'Saga', 'Aiko', 'Leo', 'Zara', 'Otis', 'Vera', 'Kofi', 'Lina', 'Hugo', 'Maja', 'Omar', 'Tess', 'Nils', 'Ruby', 'Ivo', 'Alma', 'Theo', 'Yara', 'Max', 'Stella', 'Finn', 'Luna', 'Ravi', 'Ella', 'Bo', 'Mina', 'Sam', 'Cleo', 'Adam', 'Nora', 'Kai', 'Iris', 'Jon', 'Freja', 'Dani', 'Lou', 'Vide', 'Rosa', 'Emil', 'Tuva', 'Ali'];
export const SALONGSNAMN = [['Golden Scissors', 'Guldsaxen'], ['Pink Comb', 'Rosa kammen'], ['Curly Corner', 'Lockiga hörnet'], ['Silver Mirror', 'Silverspegeln'], ['Mint & Rose', 'Mynta och ros'], ['Happy Hair', 'Glada håret'], ['Velvet Towel', 'Sammetshandduken'], ['Lotus Room', 'Lotusrummet'], ['Bubble House', 'Bubbelhuset'], ['Moon Spa', 'Månspat'], ['Little Foam', 'Lilla skummet'], ['Sunny Salon', 'Solsalongen']];
