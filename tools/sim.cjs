// Balanssimulering: en provspelare (window.SPEL.bot) spelar Salon Tycoon i snabbspolning, utan köp.
// node tools/sim.cjs [dagar=21] [pass per dag=3] [minuter per pass=6] [--tyst]
// I passen trycker spelaren i kassan, städar och köper det billigaste som går. Mellan passen är spelaren borta
// (4 h, 4 h och natten 16 h) och kassaskåpet fylls precis som i spelet (VA.bortaMynt: ips × min(borta, 8 h) × andel).
// Dagens gåva hämtas en gång per dag. Kvällens premiär räknas inte med (den är en bonus).
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('D:/Qisy/QISYFrontend/QISYFrontend-1/node_modules/playwright');
const ROT = path.join(__dirname, '..', 'spel');
const tal = process.argv.slice(2).filter(a => /^\d/.test(a)).map(Number);
const [DAGAR, PASS, MIN] = [tal[0] || 21, tal[1] || 3, tal[2] || 6];
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.ttf': 'font/ttf' };
const srv = http.createServer((q, s) => { const f = path.join(ROT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', e => console.log('FEL', String(e.stack || e).slice(0, 400)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/index.html?lang=sv&notch=1`);
  await p.waitForFunction(() => window.SPEL, null, { timeout: 60000 });
  await p.evaluate(() => { window.SPEL.guideHoppa(); window.SPEL.X().ko.length = 0; window.SPEL.stang(); });
  const borta = [4, 4, 16].slice(0, PASS); while(borta.length < PASS) borta.unshift(3);
  let aktiv = 0, sistNiva = 0, klarDag = 0; const t0 = Date.now(), nivaTid = [];
  // ett steg: 5 sekunder spel + provspelaren. Ger också det billigaste som spelaren ännu inte har råd med.
  const steg = () => p.evaluate(() => { const W = window.SPEL; W.X().ko.length = 0; W.X().modal = null; W.X().fira = null; W.spola(5); W.bot({ tryck: true }); const S = W.S();
    return { niva: S.niva, stj: Math.floor(S.stj), mynt: Math.floor(S.mynt), ips: S.ips || 0, sal: S.sal.map(s => s.rader + '/' + s.duk).join(' '), rum: S.rum.length, saker: S.saker.length, pers: JSON.stringify(S.personal), aff: Object.keys(S.affischer).length }; });
  let r;
  for(let d = 1; d <= DAGAR && !klarDag; d++){
    // dagens gåva
    await p.evaluate(() => { const V = window.SPEL.VA, S = window.SPEL.S(); S.dag.senast = V.idag(Date.now() - 864e5); V.taGava(); });
    for(let ps = 0; ps < PASS; ps++){
      for(let t = 0; t < MIN * 60; t += 5){
        r = await steg(); aktiv += 5;
        if(r.niva !== sistNiva){ sistNiva = r.niva; nivaTid[r.niva] = { d, aktiv }; console.log(`dag ${d} pass ${ps + 1} · ${(aktiv / 60).toFixed(1)} min spelat · NIVÅ ${r.niva + 1} · ${r.stj} stjärnor · ${r.ips.toFixed(1)} mynt/s · salonger ${r.sal} · ${r.rum} rum`); if(r.niva >= 9) klarDag = d; }
        if(d === 1 && ps === 0 && t % 60 === 55) console.log(`  första passet minut ${(t + 5) / 60}: ${r.stj} stjärnor, ${r.mynt} mynt, ${r.ips.toFixed(1)}/s, salong ${r.sal}, ${r.saker} saker`);
      }
      const off = await p.evaluate((h) => { const W = window.SPEL, S = W.S(); const tak = W.VA.kassaTim() * 3600, m = Math.round((S.ips || 0) * Math.min(h * 3600, tak) * W.D.BORTA_ANDEL); S.mynt += m; return m; }, borta[ps]);
      if(ps === PASS - 1 && !process.argv.includes('--tyst')) console.log(`  ⇒ slut dag ${d}: nivå ${r.niva + 1}, ${r.stj} stjärnor, ${r.ips.toFixed(1)}/s, salonger ${r.sal}, ${r.saker} saker, personal ${r.pers}, ${r.aff} affischer, mynt ${r.mynt} (kassaskåpet i natt +${off})`);
    }
  }
  console.log(klarDag ? `\nPremiärpalatset (nivå 10) nåddes dag ${klarDag} efter ${(aktiv / 3600).toFixed(1)} h spel, utan köp.` : `\nEfter ${DAGAR} dagar: nivå ${r.niva + 1}, ${r.stj} stjärnor.`);
  console.log('nivåerna: ' + nivaTid.map((n, i) => n ? `${i + 1}: dag ${n.d} (${(n.aktiv / 60).toFixed(0)} min)` : '').filter(Boolean).join(' · '));
  console.log(`klar på ${Math.round((Date.now() - t0) / 1000)} s`);
  await b.close(); srv.close(); process.exit(0);
});
