// Före- och efterbilder till omritningen: node tools/omritning.cjs fore|efter [scen,scen]  → tools/out/omritning/<scen>-<vilken>.png
// Samma frö för slumpen varje gång, så att bilderna går att jämföra. Alla telefoner körs samtidigt.
const K = require('./skott.cjs'), { spar } = require('./spar.cjs'), fs = require('fs'), path = require('path'); const V = process.argv[2] || 'efter', BARA = process.argv[3]?.split(','), UT = path.join(__dirname, 'out', 'omritning'); fs.mkdirSync(UT, { recursive: true });
const FRO = () => { let s = 7; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const rena = () => { __spel.stangKort(true); __spel.stangLada(true); document.querySelector('#besked').classList.remove('syns'); };
const idag = { gava: { dag: new Date().toLocaleDateString('sv-SE'), n: 2, svit: 2 }, pass: 0 };
(async () => { const s = await K.server(), b = await K.starta(); let fel = 0;
  const kor = async (namn, sp, q, steg, sek = 25) => { const mina = steg.filter(([n]) => !BARA || BARA.includes(n)); if(!mina.length) return; const c0 = b.newContext; const T = await K.telefon(b, s, { skala: 2, q: 'lang=sv&tid=12&' + q, spar: sp }); await T.p.evaluate(FRO); await T.sek(sek); await T.p.evaluate(rena);
    for(const [n, f] of mina){ try { await T.p.evaluate(rena); await T.vant(120); await T.p.evaluate(f); await T.vant(650); await T.bild(path.join(UT, `${n}-${V}.png`)); } catch(e){ console.log('MISS', n, e.message.slice(0, 160)); fel++; } } if(T.fel.length){ console.log(namn, T.fel.slice(0, 3)); fel++; } await T.c.close(); };
  const aka = (y) => new Function(`__spel.scen.aka(${y}, true)`);
  await Promise.all([
    kor('tidig', spar('tidig', idag), '', [['tidig', aka(-999)], ['tidig-ner', aka(9999)]]),
    kor('mitt', spar('mitt', idag), '', [['topp', aka(-999)], ['rad2', aka(300)], ['tomt', aka(9999)], ['rum-lada', () => __spel.R.rumLada('klipp')], ['bygg', () => __spel.R.byggLada()], ['uppdrag', () => __spel.R.uppdragLada()], ['meny', () => __spel.R.menyLada()]]),
    kor('slut', spar('slut', idag), '', [['slut-topp', aka(-999)], ['slut-2', aka(330)], ['slut-3', aka(520)], ['sjo', aka(9999)], ['personal', () => __spel.R.personalLada()], ['stilar', () => __spel.R.stilLada()], ['butik', () => __spel.R.butikLada()], ['pynt', () => { __spel.R.rumLada('naglar'); document.querySelector('[data-id="dg"]').click(); }]]),
    kor('kvall', spar('slut', idag), 'tid=21&', [['kvall', aka(-999)]].map((x) => x)),
    kor('spegel', spar('mitt', { ...idag, spegel: 40 }), '', [['spegel', () => { const S = __spel.sal; for(let i = 0; i < 1200 && !S.kunder.some((k) => k.spegel); i++) __spel.steg(.05); __spel.stangKort(true); __spel.R.spegelKort(S.kunder.find((k) => k.spegel)); }]]),
    kor('guide', null, '', [['start', () => {}]], 0),
  ]); 
  const c = await b.newContext({ viewport: { width: 1500, height: 900 } }); await Promise.all(['folk', 'por', 'rum', 'ikon'].filter((d) => !BARA || BARA.includes('ark-' + d)).map(async (d) => { const p = await c.newPage(); p.on('pageerror', (e) => { console.log('FEL', d, String(e.stack).slice(0, 300)); fel++; }); await p.goto(`http://127.0.0.1:${s.address().port}/ark.html?d=${d}&z=3`); await p.waitForTimeout(500); await p.screenshot({ path: path.join(UT, `ark-${d}-${V}.png`), fullPage: true }); }));
  console.log('klart', V, fel ? fel + ' fel' : 'utan fel'); process.exit(fel ? 1 : 0); })();
