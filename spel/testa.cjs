// Spelar Salon Tycoon som en ny spelare i två iPhone-storlekar (390×844 och 430×932, med notch och hemlinje).
// node spel/testa.cjs [--lang sv] [--snabb]   → bilderna hamnar i spel/bilder/ (git ignorerar dem).
// Guiden spelas med riktiga tryck på spelets tryckytor (window.SPEL.kn()), aldrig på fasta koordinater.
// Mäter K1 (varje tryckyta minst 44×44 pt), K2 (inget under notchen eller hemlinjen) och K13 (tid till första
// handling och första belöning) och räknar fel i konsolen.
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = __dirname, UT = path.join(ROT, 'bilder');
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const LANG = arg('--lang') || 'sv', SNABB = process.argv.includes('--snabb');
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.json': 'application/json', '.m4a': 'audio/mp4', '.ttf': 'font/ttf' };
setTimeout(() => { console.error('tidsgräns'); process.exit(2); }, 420000);
const VARLD = /^(kassa-|sak-|sal-|duk-)/;       // saker i världen följer kameran och får ligga under listerna

async function kor(b, port, W, H, tot){
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: SNABB ? 1 : 2 }), fel = [], tagg = LANG + '-' + W;
  p.on('pageerror', e => fel.push(String(e.stack || e).slice(0, 400))); p.on('console', m => { if(m.type() === 'error' && !/Failed to load resource|ERR_NAME|net::/.test(m.text())) fel.push(m.text().slice(0, 300)); });
  const adr = `http://127.0.0.1:${port}/index.html?lang=${LANG}&testkop=1&testnotis=1&notch=1`;
  await p.goto(adr); const t0 = Date.now();   // varje sida har ett eget tomt minne = ny spelare
  await p.waitForFunction(() => window.SPEL, null, { timeout: 60000 });
  let n = 0; const k1 = new Map(), k2 = new Map(); let matta = 0;
  const kn = () => p.evaluate(() => window.SPEL.kn());
  const mat = async (namn) => {
    const [ytor, V] = await p.evaluate(() => [window.SPEL.kn(), window.SPEL.V()]); const topp = Math.max(...ytor.map(k => k.lager || 0));
    for(const k of ytor){ if(!k.fn || /-bg$/.test(k.id) || (k.lager || 0) < topp && topp >= 2) continue; matta++;
      if(k.w < 44 || k.h < 44) k1.set(k.id, `${namn}: ${k.id} ${k.w}×${k.h}`);
      if(!VARLD.test(k.id) && (k.x < 0 || k.x + k.w > V.W || k.y < V.ST || k.y + k.h > V.H - V.SB)) k2.set(k.id, `${namn}: ${k.id} x${k.x} y${k.y} ${k.w}×${k.h}`); }
  };
  const bild = async (namn) => { n++; await p.waitForTimeout(350); await mat(namn); await p.screenshot({ path: path.join(UT, tagg + '-' + String(n).padStart(2, '0') + '-' + namn + '.png') }); };
  const tryck = async (re, vant = 250, tyst) => {
    const alla = await kn(), topp = Math.max(...alla.map(k => k.lager || 0)); const k = alla.filter(k => re.test(k.id || '')).sort((a, c) => (c.lager || 0) - (a.lager || 0))[0];
    if(!k){ if(!tyst) fel.push(`hittar ingen tryckyta ${re} (finns: ${alla.filter(k => (k.lager || 0) >= topp - 1).map(k => k.id).join(', ')})`); return false; }
    await p.mouse.click(k.x + k.w / 2, k.y + k.h / 2); await p.waitForTimeout(vant); return true;
  };
  const S = () => p.evaluate(() => { const s = window.SPEL.S(), X = window.SPEL.X(), R = window.SPEL.R(); return { steg: s.guide.steg, klar: s.guide.klar, salda: s.guide.salda, mynt: Math.floor(s.mynt), bilj: s.bilj, stj: Math.floor(s.stj), niva: s.niva, rader: s.sal[0].rader, modal: X.modal && X.modal.typ, ko: X.ko.length, lage: R.sal[0].lage, kopt: Object.keys(s.kopt || {}).filter(k => s.kopt[k]) }; });
  const vanta = async (fn, text, ms = 45000) => { try { await p.waitForFunction(fn, null, { timeout: ms, polling: 150 }); return true; } catch { fel.push('väntade förgäves: ' + text + ' ' + JSON.stringify(await S())); return false; } };
  const steg = (i) => vanta(new Function(`return window.SPEL.S().guide.steg >= ${i}`), 'guidesteg ' + i, 8000);
  const spola = (s) => p.evaluate((s) => window.SPEL.spola(s), s);
  const oppna = async (typ, data, namn) => { await p.evaluate(([t, d]) => { window.SPEL.X().ko.length = 0; window.SPEL.oppna(t, d); }, [typ, data || {}]); await p.waitForTimeout(450); await bild('ruta-' + (namn || typ)); };
  const stang = () => p.evaluate(() => { window.SPEL.X().ko.length = 0; window.SPEL.X().fira = null; window.SPEL.stang(); });   // firandet av en ny nivå lägger annars en ruta i kön mitt i nästa tryck

  // ---- guiden som ny spelare ----
  await p.waitForTimeout(700); await bild('guide-0-kassan');
  const fore = await S(); await p.mouse.click(W / 2, H * 0.3); await p.waitForTimeout(200);
  const fel0 = await S(); if(fel0.steg !== 0 || fel0.modal) fel.push('tryck utanför målet under guiden gjorde något');
  let tForst = 0, tBelon = 0;
  for(let i = 0; i < 80 && (await S()).salda < 3; i++){ if(SNABB) await spola(1); await tryck(/^kassa-/, SNABB ? 60 : 350); const s = await S(); if(!tForst && s.salda > 0){ tForst = Date.now() - t0; tBelon = tForst; } }
  await steg(1); await bild('guide-1-popcornmaskinen');
  await tryck(/^sak-/); await steg(2); await bild('guide-2-bygg');
  await tryck(/^flik-bygg$/, 500); await steg(3); await bild('guide-3-stolsrad');
  await tryck(/^kop-rad-0$/, 500); await steg(4); await bild('guide-4-publiken');
  for(let i = 0; i < 120 && !(await kn()).some(k => k.id === 'duk-0' && k.fn); i++){ if(SNABB) await spola(1); await tryck(/^kassa-/, SNABB ? 40 : 300, true); }
  await bild('guide-4b-starta-filmen'); await tryck(/^duk-0$/, 500); await steg(5); await bild('guide-5-filmen-rullar');
  if(SNABB) await spola(30); else await vanta(() => window.SPEL.R().sal[0].lage !== 'film', 'filmen tar slut', 60000);
  await p.waitForTimeout(400); await bild('guide-5b-stada');
  await tryck(/^sal-0$/, 700); await vanta(() => window.SPEL.S().guide.klar, 'guiden klar', 8000); const tGuide = Date.now() - t0;
  await p.waitForTimeout(900); await bild('guide-klar-beloning');
  await tryck(/^belonOk$/, 900); await bild('ruta-notisfraga'); await tryck(/^notisJa$/, 700, true);
  await stang(); await p.waitForTimeout(400); await bild('spelet-efter-guiden');
  const efter = await S();

  // ---- första passet: spela en stund och bygg det som går ----
  for(let i = 0; i < 40; i++){ await spola(3); await p.evaluate(() => window.SPEL.bot({ tryck: true })); }
  await stang(); await p.waitForTimeout(500); await bild('spelet-forsta-passet');
  const pass = await S();

  // ---- varje flik och ruta ----
  await tryck(/^flik-bygg$/, 500); await bild('bygg-rum'); await tryck(/^tab-disk$/, 400); await bild('bygg-diskar'); await tryck(/^tab-dekor$/, 500); await bild('bygg-dekor');
  if((await S()).modal === 'erbj') fel.push('köperbjudande visades i första passet (K13)');
  await stang(); await p.waitForTimeout(200); await stang();
  await tryck(/^flik-film$/, 500); await bild('film-album'); await stang();
  await tryck(/^flik-folk$/, 500); await bild('folk'); await stang();
  await tryck(/^flik-butik$/, 500); await bild('butik');
  const b0 = await S(); await tryck(/^kop-popcorn$/, 1200); await stang(); await p.waitForTimeout(300); const b1 = await S(); if(b1.bilj !== b0.bilj + 40) fel.push(`Popcornhinken gav ${b1.bilj - b0.bilj} guldbiljetter, inte 40`);
  await tryck(/^meny$/, 500); await bild('meny');
  await tryck(/^m-sprak$/, 500, true); await bild('meny-sprak'); await stang();
  await oppna('kompisar'); await stang(); await oppna('fler'); await stang();
  await tryck(/^gava$/, 500); await bild('dagens-gava'); await tryck(/^gavaTa$/, 900, true); await stang();
  await tryck(/^mal$/, 500); await bild('vagen-till-palatset'); await stang();
  await oppna('kassaskap', { mynt: 1240, dubbel: false }); await stang();
  await oppna('saknas', { saknas: 900, pris: 1500 }); await stang();
  await oppna('notis'); await stang();
  await oppna('erbj', { k: 'startpaket' }, 'erbjudande-startpaket'); await stang();
  await oppna('erbj', { k: 'rodamattan' }, 'erbjudande-rodamattan'); await stang();
  await oppna('salong', { i: 0 }); await stang();
  await oppna('niva', { niva: 1 }); await stang();
  await oppna('affisch', { film: 'stum1' }); await stang();
  await oppna('guldduk', { genre: 'stum' }); await stang();
  await oppna('tack', { k: 'dubbelkassa' }); await stang();
  const u = await p.evaluate(() => window.SPEL.S().saker.find(s => /popcorn/.test(s.id))?.u); if(u != null){ await oppna('sak', { u }); await stang(); }
  // andra passet: dekorfliken visar Röda mattan-erbjudandet en gång
  await p.reload(); await p.waitForFunction(() => window.SPEL, null, { timeout: 60000 }); await p.waitForTimeout(900); await bild('andra-passet-start'); await stang(); await p.waitForTimeout(300); await stang();
  await tryck(/^flik-bygg$/, 500); await tryck(/^tab-dekor$/, 600); await bild('andra-passet-dekor'); if((await S()).modal !== 'erbj') fel.push('Röda mattan erbjöds inte när dekorfliken öppnades i andra passet'); await stang();
  // butiken på nivå 4 (då visas Regissörens valv): allt ska få plats utan att bläddra
  await p.evaluate(() => { window.SPEL.ge(0, 0, 2100); window.SPEL.X().ko.length = 0; window.SPEL.stang(); }); await p.waitForTimeout(300); await stang();
  await tryck(/^flik-butik$/, 500); await bild('butik-niva4');
  const but = await p.evaluate(() => { const X = window.SPEL.X(); return { scroll: X.modal && X.modal.scrollMax || 0, kop: window.SPEL.kn().filter(k => /^kop-|^aterstall$/.test(k.id)).map(k => k.id) }; });
  if(but.scroll > 0) fel.push('butiken måste bläddras (' + but.scroll + ' pt)'); if(!but.kop.includes('aterstall')) fel.push('Återställ köp syns inte i butiken');
  await stang(); await p.evaluate(() => { window.SPEL.X().cam.y = -99999; }); await p.waitForTimeout(600); await bild('spelet-overst');

  const rad = { storlek: `${W}×${H}`, bilder: n, matta, k1: [...k1.values()], k2: [...k2.values()], fel, tForst, tBelon, tGuide, efterGuide: efter, pass, butik: but.kop.length };
  console.log(`\n== ${W}×${H} ==`);
  console.log(`bilder: ${n} · mätta tryckytor: ${matta}`);
  console.log(`K1 under 44 pt: ${rad.k1.length}${rad.k1.length ? '\n  ' + rad.k1.join('\n  ') : ''}`);
  console.log(`K2 utanför säker yta: ${rad.k2.length}${rad.k2.length ? '\n  ' + rad.k2.join('\n  ') : ''}`);
  console.log(`K13 första handling/belöning: ${(tForst / 1000).toFixed(1)} s efter start · guiden klar efter ${(tGuide / 1000).toFixed(1)} s${SNABB ? ' (snabbspolat)' : ''}`);
  console.log(`efter guiden: ${efter.mynt} mynt, ${efter.bilj} guldbiljetter, ${efter.stj} stjärnor, ${efter.rader} rader · efter första passet: nivå ${pass.niva + 1}, ${pass.stj} stjärnor, ${pass.mynt} mynt`);
  console.log(`fel: ${fel.length}${fel.length ? '\n  ' + fel.join('\n  ') : ''}`);
  tot.push(rad); await p.close();
}

// «Hoppa över» är en riktig knapp, och guiden går att öppna igen från menyn
async function hoppa(b, port, tot){
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }), fel = [];
  p.on('pageerror', e => fel.push(String(e.stack || e).slice(0, 400)));
  await p.goto(`http://127.0.0.1:${port}/index.html?lang=${LANG}&testkop=1&testnotis=1&notch=1`); await p.waitForFunction(() => window.SPEL, null, { timeout: 60000 }); await p.waitForTimeout(700);
  const tryck = async (re) => { const k = (await p.evaluate(() => window.SPEL.kn())).filter(k => re.test(k.id || '')).sort((a, c) => (c.lager || 0) - (a.lager || 0))[0]; if(!k){ fel.push('hittar ingen tryckyta ' + re); return; } await p.mouse.click(k.x + k.w / 2, k.y + k.h / 2); await p.waitForTimeout(500); };
  await tryck(/^guideHoppa$/); if(!(await p.evaluate(() => window.SPEL.S().guide.klar))) fel.push('Hoppa över avslutade inte guiden');
  await p.evaluate(() => { window.SPEL.X().ko.length = 0; window.SPEL.stang(); }); await p.waitForTimeout(300);
  await tryck(/^meny$/); await tryck(/^m-guide$/); await p.waitForTimeout(400);
  const g = await p.evaluate(() => ({ klar: window.SPEL.S().guide.klar, steg: window.SPEL.S().guide.steg, knapp: window.SPEL.kn().some(k => k.id === 'guideHoppa') }));
  if(g.klar || !g.knapp) fel.push('guiden öppnades inte igen från menyn ' + JSON.stringify(g));
  await p.screenshot({ path: path.join(UT, LANG + '-guide-igen.png') });
  console.log(`\n== Hoppa över och Guide i menyn ==\nfel: ${fel.length}${fel.length ? '\n  ' + fel.join('\n  ') : ''}`); tot.push({ fel, k1: [], k2: [] });
}

const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1', async () => {
  fs.mkdirSync(UT, { recursive: true }); for(const f of fs.readdirSync(UT)) if(f.startsWith(LANG + '-')) fs.unlinkSync(path.join(UT, f));
  const b = await chromium.launch({ channel: 'msedge' }), tot = [];
  for(const [W, H] of [[390, 844], [430, 932]]){ try { await kor(b, srv.address().port, W, H, tot); } catch(e){ console.log('KRASCH', W, String(e.stack || e).slice(0, 600)); tot.push({ fel: ['krasch'], k1: [], k2: [] }); } }
  try { await hoppa(b, srv.address().port, tot); } catch(e){ console.log('KRASCH hoppa', String(e.stack || e).slice(0, 400)); tot.push({ fel: ['krasch'], k1: [], k2: [] }); }
  await Promise.race([b.close(), new Promise(r => setTimeout(r, 5000))]); srv.close();   // Edge kan ta minuter på sig att stänga
  const s = tot.reduce((a, r) => ({ fel: a.fel + r.fel.length, k1: a.k1 + r.k1.length, k2: a.k2 + r.k2.length }), { fel: 0, k1: 0, k2: 0 });
  console.log(`\nSUMMA: fel ${s.fel} · K1 ${s.k1} · K2 ${s.k2}`); process.exit(s.fel + s.k1 + s.k2 ? 1 : 0);
});
