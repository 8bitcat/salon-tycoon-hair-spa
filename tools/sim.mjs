// Balansen: spelar som en vanlig spelare. node tools/sim.mjs [dagar=8] [pass per dag=3] [minuter per pass=8] [allt]
// «allt» = har köpt Allt i spa (x2 för alltid, VIP, lyx, 5 000 diamanter) och växlar alla diamanter mot mynt
import { Salong } from '../spel/js/salong.js'; import { RUM, RUMSID, NIVAER, DEKOR } from '../spel/js/data.js';
const [dagar = 8, pass = 3, min = 8] = process.argv.slice(2, 5).map(Number), allt = process.argv.includes('allt');
const START = Date.UTC(2026, 11, 23, 8); let t = START, s0 = 5, akt = 0; const slump = () => { s0 = (s0 * 16807) % 2147483647; return s0 / 2147483647; };
const s = new Salong(null, { nu: () => t, slump }), S = s.S; S.rum.klipp.pers = 1; s.byggOm(); if(allt) s.ge('allt');
let glansNar = 0; const logg = [];
s.pa('niva', (n, m) => { logg.push(`${m.stjarna ? 'stjärna ' + m.stjarna : 'nivå ' + n + ' ' + NIVAER[n - 1].namn[1]}: dag ${1 + Math.floor((t - START) / 864e5)}, aktiv ${(akt / 60).toFixed(0)} min` + (glansNar ? `, målen kom ${((akt - glansNar) / 60).toFixed(0)} min efter glansen` : '')); glansNar = 0; });

s.pa('upp', (k) => { if(s.max(k)) logg.push(`   ${k} fullt uppgraderat: aktiv ${(akt / 60).toFixed(0)} min`); });

// billigaste köpet i ett rum, eller null
function basta(){
  let b = null; const prova = (pris, f) => { if(!b || pris < b.pris) b = { pris, f }; };
  for(const k of s.byggda()){
    if(S.rum[k].pers < s.antal(k)) prova(s.prisPers(k), () => s.anstall(k));
    else if(s.antal(k) < 4) prova(s.prisStol(k), () => s.stall(k, S.rum[k].st.indexOf(0)));
    if(!s.max(k)) prova(s.prisUpp(k), () => s.uppgradera(k));
  }
  return b;
}
function handla(){
  S.uppdrag.l.forEach((_, j) => s.taUppdrag(j));
  if(allt) while(S.dia >= 30 && S.niva > 2){ S.dia -= 30; s.fa(s.vaxla()); }
  const rad = s.nastaRad(), kanRad = rad && !S.radKlar && S.niva >= rad.niva, rum = RUMSID.find((k) => !S.rum[k] && S.niva >= RUM[k].niva && (k === 'sjo' ? S.rad === 5 : s.tomma().length));
  if(kanRad) s.byggRad(); if(rum) s.byggRum(rum);
  if(!allt) for(const k of ['rad', ...RUMSID]) if(s.byggKvar(k) && S.dia >= s.snabbDia(k)) s.snabba(k);
  if(!S.rec && S.mynt > 2500) s.anstallRec();
  for(const [typ] of s.kravKvar()) if(typ === 'dekor'){ const k = s.byggda().find((k) => !S.rum[k].dv || !S.rum[k].dg), falt = k && (S.rum[k].dv ? 'dg' : 'dv'), d = falt === 'dv' ? 'tavla' : 'monstera'; if(k && S.mynt >= s.prisDekor(d) && s.kopDekor(d) === 'ok') s.hang(k, falt, d); }
  const spar = kanRad && s.nastaRad() === rad && !S.radKlar ? rad.pris * .6 : rum && !S.rum[rum] ? RUM[rum].pris * .6 : 0, b = basta(); if(b && S.mynt - spar > b.pris) b.f();
}
function spela(){
  s.steg(.2); const v = s.vidDisk(); if(v?.lage === 'disk') s.incheckning(v);
  for(const h of [...s.hogar]) if(h.t > 1.5 && slump() < .3) s.plocka(h);
  for(const k of s.kunder){ if(k.spegel && slump() < .05) s.styla(k, slump() < .8 ? k.onskar : k.val[0], k.onHf && (slump() < .8 ? k.onHf : k.valHf[0]), k.onSm && (slump() < .8 ? k.onSm : k.valSm[0])); else if(k.blyg && slump() < .05) s.trosta(k, slump() < .8 ? k.blyg : 'nalle'); else if(k.lage === 'vill' && k.vantat > 1.5) s.hjalp(k); }
}
for(let d = 0; d < dagar; d++) for(let p = 0; p < pass; p++){
  if(d || p){ const f = s.franvaro(3600 * (p ? 4 : 14)); s.fa(f.mynt); S.glans += f.glans; }
  s.dag('d' + d); s.taGava('d' + d, 'd' + (d - 1)); s.nivakoll(); if(p === 1 && s.rusOppen('d' + d)){ s.rusKlar('d' + d, 14 + Math.floor(slump() * 10)); akt += 90; }
  for(let i = 0; i < min * 300; i++){ t += 200; akt += .2; spela(); if(i % 15 === 0) handla(); if(!glansNar && S.glans >= s.nastaMal().glans) glansNar = akt; }
  t += 3600e3 * (p < pass - 1 ? 4 : 14) - min * 60e3;
}
console.log(logg.join('\n')); console.log('stamkunder', Object.values(S.stam).map((x) => x.n).join(' '), '· proven kvar', JSON.stringify(S.prov)); console.log(`slut: nivå ${S.niva}, ${S.glans} glans, ${S.mynt} mynt, ${s.inkomst().toFixed(0)}/s, kunder ${S.kunder}, dia ${S.dia}, rader ${S.rad}, kvar: ${JSON.stringify(s.kravKvar())}\n`, RUMSID.map((k) => S.rum[k] ? `${k}:${S.rum[k].niva}/${s.antal(k)}/${S.rum[k].pers}` : '').join(' '));
