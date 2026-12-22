// Hur full är salongen? Andel upptagna stolar, väntande inne och kö ute, per nivå. node tools/belaggning.mjs
import { createRequire } from 'module'; import { Salong } from '../spel/js/salong.js'; const { spar } = createRequire(import.meta.url)('./spar.cjs');
for(const typ of ['tidig', 'mitt', 'slut']){
  let s0 = 7, t = Date.UTC(2026, 11, 23); const slump = () => { s0 = (s0 * 16807) % 2147483647; return s0 / 2147483647; }; const s = new Salong(spar(typ), { nu: () => t, slump }); s.nivakoll = () => {};
  let n = 0, jobb = 0, vantar = 0, ute = 0; const per = {}, k0 = s.S.kunder, g0 = s.S.glans; s.S.mynt = 0;
  for(let i = 0; i < 9000; i++){ t += 100; s.steg(.1); const v = s.vidDisk(); if(v && !s.S.rec) s.incheckning(v); for(const h of [...s.hogar]) if(h.t > 1.5) s.plocka(h); if(i > 900 && i % 10 === 0){ n++; for(const k of s.kunder){ if(k.lage === 'jobb'){ jobb++; per[k.rum] = (per[k.rum] || 0) + 1; } else if(k.lage === 'vantar') vantar++; else if(k.lage === 'ute') ute++; } } }
  const st = s.byggda().reduce((a, k) => a + s.antal(k), 0); console.log(`${typ}: ${st} stolar, ${(jobb / n / st * 100).toFixed(0)} % upptagna, väntar inne ${(vantar / n).toFixed(1)}, kö ute ${(ute / n).toFixed(1)}, ${((s.S.kunder - k0) / 15).toFixed(0)} kunder/min, ${((s.S.glans - g0) / 15).toFixed(0)} glans/min, ${(s.S.mynt / 900).toFixed(0)} mynt/s`, Object.entries(per).map(([k, v]) => `${k} ${(v / n / s.antal(k) * 100).toFixed(0)}%`).join(' '));
}
