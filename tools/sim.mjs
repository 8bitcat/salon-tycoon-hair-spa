// Balansen: spelar som en vanlig spelare utan köp. node tools/sim.mjs [dagar=8] [pass per dag=3] [minuter per pass=8]
import { Salong } from '../spel/js/salong.js'; import { RUM, RUMSID, NIVAER } from '../spel/js/data.js';
const [dagar = 8, pass = 3, min = 8] = process.argv.slice(2).map(Number); let t = Date.UTC(2026, 11, 23, 8), s0 = 5; const slump = () => { s0 = (s0 * 16807) % 2147483647; return s0 / 2147483647; };
const s = new Salong(null, { nu: () => t, slump }), S = s.S; S.rum.klipp.pers = 1; s.byggOm(); let akt = 0; const logg = [];
s.pa('niva', (n) => logg.push(`nivå ${n} ${NIVAER[n - 1].namn[1]}: dag ${1 + Math.floor((t - Date.UTC(2026, 11, 23)) / 864e5)}, aktiv ${(akt / 60).toFixed(0)} min`));
for(let d = 0; d < dagar; d++) for(let p = 0; p < pass; p++){
  if(d || p){ const f = s.franvaro(3600 * (p ? 4 : 14)); s.fa(f.mynt); S.glans += f.glans; } s.dag('d' + d); s.taGava('d' + d, 'd' + (d - 1)); s.nivakoll();
  for(let i = 0; i < min * 60 * 5; i++){ t += 200; akt += .2; s.steg(.2); const v = s.vidDisk(); if(v?.lage === 'disk') s.incheckning(v); for(const h of [...s.hogar]) if(h.t > 1.5 && slump() < .3) s.plocka(h); for(const k of s.kunder){ if(k.spegel && slump() < .05) s.styla(k, slump() < .8 ? k.onskar : k.val[0]); else if(k.lage === 'vill' && k.vantat > 1.5) s.hjalp(k); }
    if(i % 15 === 0){ S.uppdrag.l.forEach((_, j) => s.taUppdrag(j)); const n = s.nastaRum(); if(n && S.niva >= RUM[n].niva && s.byggRum(n) === 'ok'){} const spar = n && S.niva >= RUM[n].niva ? RUM[n].pris * .6 : 0; for(const k of RUMSID) if(s.byggKvar(k) && S.dia >= s.snabbDia(k)) s.snabba(k);
      if(!S.rec && S.mynt > 2500) s.anstallRec(); let b = null; for(const k of s.byggda()){ if(S.rum[k].pers < s.antal(k)) b = [0, () => s.anstall(k), s.prisPers(k)]; else if(s.antal(k) < 4){ const x = s.prisStol(k); if(!b || x < b[2]) b = [0, () => s.stall(k, S.rum[k].st.indexOf(0)), x]; } if(!s.max(k)){ const x = s.prisUpp(k); if(!b || x < b[2]) b = [0, () => s.uppgradera(k), x]; } } if(b && S.mynt - spar > b[2]) b[1](); } }
  t += 3600e3 * (p < pass - 1 ? 4 : 14) - min * 60e3; }
console.log(logg.join('\n')); console.log(`slut: nivå ${S.niva}, ${S.glans} glans, ${S.mynt} mynt, ${s.inkomst().toFixed(0)}/s, kunder ${S.kunder}, dia ${S.dia}`, RUMSID.map((k) => S.rum[k] ? `${k}:${S.rum[k].niva}/${s.antal(k)}/${S.rum[k].pers}` : '').join(' '));
