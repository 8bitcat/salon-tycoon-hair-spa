// Skärmbilder till App Store ur det riktiga spelet (aldrig startbilden, APPLE-FEL B 2.3.3), stående, utan rubriker.
//   node tools/storebilder.cjs [en|sv|de…|alla]   → app/store/skarmbilder/<spelspråk>/iphone69-N.png (1320×2868)
//   node tools/storebilder.cjs iap                → app/store/iap/granskning.jpg (butiken med köpen, 1206×2622)
// Bara 6,9" behövs: Apple skalar ner till 6,5" (UIDeviceFamily [1], ingen iPad).
// Sparfilen (en biograf på nivå 7 med fem salonger) spelas fram av provspelaren (window.SPEL.bot) första gången: app/store/spar.json.
// Bilderna har en rubrik överst (K27, texterna är L()-par i spel.js): 1 kön till kassan och film i salong 1, 2 filmen rullar,
// 3 byggmenyn, 4 vägen till Premiärpalatset, 5 affischsamlingen.
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = path.resolve(__dirname, '..'), SPEL = path.join(ROT, 'spel'), SPAR = path.join(ROT, 'app', 'store', 'spar.json');
const ALLA = ['en', 'sv', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'da', 'nb', 'fi', 'pl', 'tr', 'id', 'ms'];
const IAP = process.argv[2] === 'iap';
const SPRAK = IAP ? ['en'] : process.argv[2] === 'alla' ? ALLA : process.argv[2] ? [process.argv[2]] : ['en', 'sv'];
const VP = IAP ? { w: 402, h: 874 } : { w: 440, h: 956 };   // × 3 = 1206×2622 / 1320×2868
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.json': 'application/json', '.m4a': 'audio/mp4', '.ttf': 'font/ttf' };
setTimeout(() => { console.error('tidsgräns'); process.exit(2); }, 1800000);

const srv = http.createServer((q, s) => { const f = path.join(SPEL, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(SPEL) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1', async () => {
  const port = srv.address().port, fel = [];
  const br = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11'] });
  const blockera = (pg) => pg.route(/stats\.8bitcat\.io|appar\.8bitcat\.io|cinema\.8bitcat\.io|github\.io/, (r) => r.fulfill({ status: 503, body: '' }));
  // sparfilen: provspelaren spelar fram en biograf med fem salonger, personal och affischer
  if (!fs.existsSync(SPAR)) {
    const pg = await br.newPage({ viewport: { width: VP.w, height: VP.h } }); await blockera(pg);
    await pg.goto(`http://127.0.0.1:${port}/index.html?lang=en`);
    await pg.waitForFunction(() => window.SPEL, null, { timeout: 60000 });
    await pg.evaluate(() => { window.SPEL.guideHoppa(); window.SPEL.X().ko.length = 0; window.SPEL.stang(); });
    for (let i = 0; i < 6000; i++) {
      const s = await pg.evaluate(() => { const W = window.SPEL; W.X().ko.length = 0; W.X().modal = null; W.X().fira = null; W.spola(5); W.bot({ tryck: true }); const S = W.S(); S.mynt += Math.round((S.ips || 0) * 120); /* som tid borta */ return { niva: S.niva, sal: S.sal.length }; });
      if (s.niva >= 6 && s.sal >= 5) break;
    }
    const S = await pg.evaluate(() => { const W = window.SPEL, S = W.S(); S.mynt = 148250; S.bilj = 85; S.notisFragad = true; S.sessioner = 30; S.erbj.start = 1; S.erbj.roda = 1; S.dag.senast = W.VA.idag(); S.nytt = {}; W.VA.spara(); return S; });
    fs.mkdirSync(path.dirname(SPAR), { recursive: true }); fs.writeFileSync(SPAR, JSON.stringify(S));
    console.log(`sparfil: nivå ${S.niva + 1}, ${S.sal.length} salonger, ${S.saker.length} saker`); await pg.close();
  }
  const spar = JSON.parse(fs.readFileSync(SPAR, 'utf8'));
  for (const lang of SPRAK) {
    const pg = await br.newPage({ viewport: { width: VP.w, height: VP.h }, deviceScaleFactor: 3 });
    pg.on('pageerror', (e) => fel.push(`${lang}: ${e.message}`));
    await blockera(pg);
    await pg.addInitScript((s) => { if (!sessionStorage.getItem('lagd')) { localStorage.clear(); s.sist = Date.now(); localStorage.setItem('salontycoon.spel', JSON.stringify(s)); sessionStorage.setItem('lagd', '1'); } }, spar);
    await pg.goto(`http://127.0.0.1:${port}/index.html?lang=${lang}&notch=1${IAP ? '&testkop=1' : ''}`);
    await pg.waitForFunction(() => window.SPEL, null, { timeout: 60000 });
    const ev = (f, a) => pg.evaluate(f, a);
    const stang = () => ev(() => { window.SPEL.X().ko.length = 0; window.SPEL.stang(); });
    const tryck = async (re) => { const k = (await ev(() => window.SPEL.kn())).find((k) => re.test(k.id || '')); if (!k) { fel.push(`${lang}: ingen tryckyta ${re}`); return; } await pg.mouse.click(k.x + k.w / 2, k.y + k.h / 2); await pg.waitForTimeout(600); };
    await pg.waitForTimeout(1500); await stang(); await pg.waitForTimeout(400);
    if (IAP) {
      const mapp = path.join(ROT, 'app', 'store', 'iap'); fs.mkdirSync(mapp, { recursive: true });
      await tryck(/^flik-butik$/); await pg.waitForTimeout(500);
      await pg.screenshot({ path: path.join(mapp, 'granskning.jpg'), type: 'jpeg', quality: 92 });
      console.log('✓ app/store/iap/granskning.jpg'); await pg.close(); continue;
    }
    const mapp = path.join(ROT, 'app', 'store', 'skarmbilder', lang); fs.mkdirSync(mapp, { recursive: true });
    for (const f of fs.readdirSync(mapp)) if (f.startsWith('iphone69-')) fs.unlinkSync(path.join(mapp, f));
    let n = 0; const bild = async (vanta) => { await pg.waitForTimeout(vanta); n++; await pg.screenshot({ path: path.join(mapp, `iphone69-${n}.png`) }); };
    // låt biografen gå en stund så att publiken sitter i salongerna och köar i lobbyn
    // Varje bild har en rubrik överst (K27): SPEL.rubrik(nr) ritar den i spelets stil och flyttar ner spelet under den.
    // full(i) spolar tills salong i visar film för nästan fullsatt salong.
    const full = (i) => ev((i) => { const W = window.SPEL, R = W.R(); if(i < 0) i = R.sal.length - 1; for(let n = 0; n < 400; n++){ const r = R.sal[i], alla = r.plats.flat(), sitter = alla.filter(a => a && a.lage === 'sitter').length; if(r.lage === 'film' && sitter >= alla.length * 0.8 && r.t < 8) break; W.spola(0.5); }
      W.X().ko.length = 0; W.stang(); W.X().fira = null; }, i);
    await ev(() => { window.SPEL.spola(45); });
    // 1 kärnmomentet: kö till kassorna, mynt som flyger och film i salong 1
    await ev(() => window.SPEL.rubrik(0)); await full(0); await ev(() => { window.SPEL.X().cam.y = 99999; }); await pg.waitForTimeout(500);
    await ev(() => { window.SPEL.X().cam.y -= 150; }); await pg.waitForTimeout(1200); await stang();
    // välj en bildruta där minst två mynt flyger och inget av dem ligger över listerna överst, och håll kvar mynten där
    await pg.waitForFunction(() => { const W = window.SPEL, X = W.X(), V = W.V(), fl = X.flyg.filter(f => f.t >= 0);
      const y = (f) => { const u = Math.min(1, f.t / f.dur), e = u * u * (3 - 2 * u); return f.y0 + (V.ST + 30 - f.y0) * e - Math.sin(u * Math.PI) * 70; };
      if(fl.length < 2 || fl.some(f => y(f) < V.hud + 24)) return false; for(const f of X.flyg){ f.t *= 1000; f.dur *= 1000; } return true; }, null, { polling: 'raf', timeout: 8000 }).catch(() => {});
    await bild(0); await ev(() => { window.SPEL.X().flyg.length = 0; });
    // 2 filmen rullar i den översta salongen
    await ev(() => window.SPEL.rubrik(1)); await full(-1); await ev(() => { window.SPEL.X().cam.y = -99999; }); await pg.waitForTimeout(1500); await stang(); await bild(200);
    await ev(() => window.SPEL.rubrik(2)); await tryck(/^flik-bygg$/); await bild(300); await stang(); await pg.waitForTimeout(300);   // 3 byggmenyn
    await ev(() => window.SPEL.rubrik(3)); await tryck(/^mal$/); await bild(400); await stang(); await pg.waitForTimeout(300);        // 4 vägen till Premiärpalatset
    await ev(() => window.SPEL.rubrik(4)); await tryck(/^flik-film$/); await bild(300); await stang();                                // 5 affischsamlingen
    console.log(`✓ ${lang}: ${n} bilder`);
    await pg.close();
  }
  await br.close(); srv.close();
  if (fel.length) { console.log('FEL:\n' + [...new Set(fel)].join('\n')); process.exit(1); }
  process.exit(0);
});
