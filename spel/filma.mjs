// Filmar Salon Tycoon bild för bild med Playwrights PAUSADE klocka (30 bilder/s i speltid), efter tornets
// rapporter/_verktyg/filma.mjs. Används för K13 (tider i första passet) och K16–K20 (rörelserna) före inskick.
//   node spel/filma.mjs forsta     ny spelare: guiden med riktiga tryck och första passet fram till nivå 2
//   node spel/filma.mjs detaljer   dagens gåva, fel tryck, «För lite mynt», nivå 2 och Salong 2 som byggs
// Bilderna hamnar i spel/bilder/film/frames/<scen>/, loggen (läget per bildruta) i spel/bilder/film/<scen>.json,
// klippet i spel/bilder/film/<scen>.mp4 (ffmpeg, H.264). spel/bilder/ ignoreras av git.
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { execFileSync } from 'node:child_process';
const require = createRequire('D:/GamesProjects/sifferkriget/tools/_npm/');
const { chromium } = require('playwright');
const ROT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'))), UT = path.join(ROT, 'bilder', 'film');
const scen = process.argv[2] || 'forsta', OUT = path.join(UT, 'frames', scen);
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.json': 'application/json', '.m4a': 'audio/mp4', '.ttf': 'font/ttf' };
const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));

const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const q = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errs = []; q.on('pageerror', (e) => errs.push(e.message));
await q.clock.install();
await q.goto(`http://127.0.0.1:${srv.address().port}/index.html?lang=sv&testkop=1&testnotis=1&notch=1`);
for(let i = 0; i < 400; i++){ await q.clock.runFor(100); if(await q.evaluate(() => !!window.SPEL)) break; }
await q.clock.runFor(700);
await q.clock.pauseAt((await q.evaluate(() => Date.now())) + 50);

let n = 0; const logg = [];
const state = () => q.evaluate(() => { const S = window.SPEL.S(), X = window.SPEL.X(), R = window.SPEL.R(), m = X.modal, ko = [...R.koer.values()][0];
  return { steg: S.guide.klar ? -1 : S.guide.steg, salda: S.salda, mynt: Math.floor(S.mynt), bilj: S.bilj, stj: Math.floor(S.stj), niva: S.niva, modal: m ? m.typ : null, ma: m ? +m.a.toFixed(2) : 0, mut: m ? +(m.ut || 0).toFixed(3) : 0,
    flyg: X.flyg.length, konf: X.konf.length, fx: X.fx.length, fira: !!X.fira, skak: X.skak > 0, sal: R.sal.map(r => r.lage + ':' + r.t.toFixed(1)).join(','), dricks: S.sal[0].dricks, smuts: S.sal[0].smuts, rader: S.sal.map(s => s.rader).join(','),
    ko: ko ? ko.folk.length : 0, koRedo: !!(ko && ko.folk[0] && !ko.folk[0].vag.length), folk: R.folk.length, gar: R.folk.filter(g => g.gar).length, toast: X.toast ? X.toast.s : null, cam: Math.round(X.cam.y), mal: X.guideMal || null, tips: X.tips ? X.tips.text : null }; });
async function shoot(k = 1){
  for(let i = 0; i < k; i++){ await q.clock.runFor(33.334); n++;
    await q.screenshot({ path: path.join(OUT, `f${String(n).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 72 });
    logg.push({ n, t: +(n / 30).toFixed(2), ...(await state()) }); }
}
const kn = () => q.evaluate(() => window.SPEL.kn());
const V = await q.evaluate(() => window.SPEL.V());
// trycker mitt på den översta tryckytan vars id matchar, som en riktig spelare (aldrig på fasta koordinater)
async function tryck(re){ const alla = await kn(); const k = alla.filter(k => re.test(k.id || '') && k.fn).sort((a, c) => (c.lager || 0) - (a.lager || 0))[0]; if(!k) return false;
  await q.mouse.click(k.x + k.w / 2, k.y + k.h / 2); logg.push({ n, tryck: k.id }); return true; }
const har = async (re) => (await kn()).some(k => re.test(k.id || '') && k.fn);
const handelse = (s) => logg.push({ n, handelse: s });

if(scen === 'forsta'){
  await shoot(45);
  // ett fel tryck mitt i guiden (K15/K20): målet ska skaka
  await q.mouse.click(V.W * 0.7, V.H * 0.74); handelse('fel tryck på golvet'); await shoot(15);
  let sistTryck = 0, nivaT = 0, slut = 0;
  for(let i = 0; i < 30 * 200 && !slut; i++){
    const s = logg[logg.length - 1]; const f = n - sistTryck;
    if(f >= 9){   // en människa trycker ungefär tre gånger i sekunden
      let gjort = false;
      if(s.steg >= 0){ if(s.mal && await har(new RegExp('^' + s.mal + '$'))) gjort = await tryck(new RegExp('^' + s.mal + '$')); else if(s.koRedo) gjort = await tryck(/^kassa-/); }
      else if(s.modal){
        if(s.ma < 1 || s.mut) gjort = false;
        else if(s.modal === 'belon' || s.modal === 'affisch') { if(f > 45) gjort = await tryck(/^belonOk$/); }
        else if(s.modal === 'notis') { if(f > 45) gjort = await tryck(/^notisJa$/); }
        else if(s.modal === 'niva') { if(!nivaT) nivaT = n; if(n - nivaT > 75) gjort = await tryck(/^nivaBygg$/); }
        else if(s.modal === 'bygg') { if(f > 20){ gjort = (await har(/^kop-rad-0$/)) && s.mynt >= await q.evaluate(() => window.SPEL.D.radPris(0, window.SPEL.S().sal[0].rader)) ? await tryck(/^kop-rad-0$/) : await tryck(/^stang$/); } }
        else if(s.modal === 'saknas') gjort = await tryck(/^saknasOk$/);
        else if(s.modal === 'folk') { if(f > 30) gjort = (await q.evaluate(() => window.SPEL.VA.pers('kassa') > 0)) ? await tryck(/^stang$/) : await tryck(/^anst-kassa$/); }
        else if(f > 30) gjort = await tryck(/^stang$/) || await tryck(/^belonOk$/);
      }
      else if(nivaT && n - nivaT > 30 * 12) slut = 1;
      else if(s.tips) gjort = await tryck(/^flik-folk$/);   // spelaren följer engångstipset
      else if(s.dricks || s.smuts) gjort = await tryck(/^sal-0$/);
      else if(await har(/^duk-0$/)) gjort = await tryck(/^duk-0$/);
      else if(s.rader.split(',')[0] < 4 && s.mynt >= await q.evaluate(() => window.SPEL.D.radPris(0, window.SPEL.S().sal[0].rader))) gjort = await tryck(/^flik-bygg$/);
      else if(s.koRedo) gjort = await tryck(/^kassa-/);
      if(gjort) sistTryck = n;
    }
    await shoot(1);
  }
} else {
  // detaljer: hoppa förbi guiden, sedan de rörelser som första passet inte hinner visa
  await q.evaluate(() => { window.SPEL.guideHoppa(); window.SPEL.X().ko.length = 0; window.SPEL.stang(); Object.assign(window.SPEL.S().tips, { kassa: 1, stad: 1 }); });   // engångstipset om Folk filmas i «forsta»
  await shoot(20);
  handelse('dagens gåva'); await tryck(/^gava$/); await shoot(20); await tryck(/^gavaTa$/); await shoot(70);
  handelse('fel tryck: grå stolsrad'); await q.evaluate(() => { window.SPEL.S().mynt = 5; }); await tryck(/^flik-bygg$/); await shoot(15); await tryck(/^kop-rad-0$/); await shoot(30);
  handelse('stäng med kryss'); await tryck(/^saknasOk$/); await shoot(15); await tryck(/^stang$/); await shoot(15);
  handelse('nivå 2'); await q.evaluate(() => { window.SPEL.ge(700, 0, 45); }); await shoot(110); await tryck(/^nivaBygg$/); await shoot(20);
  handelse('Salong 2 byggs'); await tryck(/^kop-sal$/); await shoot(90);
  handelse('pilarna: dra biografen'); await shoot(30);
  handelse('spelaren drar nedåt'); await q.mouse.move(195, 300); await q.mouse.down(); for(let i = 1; i <= 10; i++){ await q.mouse.move(195, 300 - i * 30); await shoot(1); } await q.mouse.up(); await shoot(30);
}
fs.writeFileSync(path.join(UT, scen + '.json'), JSON.stringify(logg));
console.log(`${scen}: ${n} bildrutor (${(n / 30).toFixed(1)} s speltid)`, errs.length ? 'FEL: ' + [...new Set(errs)].join(' | ') : 'inga sidfel');
await b.close(); srv.close();
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', path.join(OUT, 'f%05d.jpg'), '-vf', 'scale=390:-2', '-c:v', 'libx264', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(UT, scen + '.mp4')]);
console.log('klipp:', path.join(UT, scen + '.mp4'));
