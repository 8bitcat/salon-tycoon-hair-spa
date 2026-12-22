// Salon Tycoon: Hair & Spa. Startar allt, sparar, håller klockan och binder ihop salongen, scenen, menyerna och guiden.
//   ?test=1 öppnar window.__spel för proven   ?nytt=1 börjar om   ?stats=av stänger av statistiken
import { L } from './i18n.js';
import { Salong, nyttSpel } from './salong.js';
import { Scen } from './scen.js';
import { Guide } from './guide.js';
import { RUM, RUMSID, NIVAER, SALONGSNAMN, MOBELNIVA } from './data.js';
import { $, el, ik, F, tid, ikonknapp, ramarTillCss, oppen, ladaNu, ritaLada, stangLada, stangKort, ko, nastaRuta, rutSparr, besked, flyg, studs, stapel, narLadaStangs } from './ui.js';
import * as R from './rutor.js';
import { SARSKILDA, STAM, STRAND } from './gaster.js';
import * as P from './plattform.js';
import { ljud, ljudStart, musik } from './ljud.js';
import { ikon, url } from './ikon.js';

const Q = new URLSearchParams(location.search), HEM = 'salontycoon.spel', ORT = 'salontycoon.ort'; if(Q.has('nytt')) for(const k of [HEM, HEM + '.strand', ORT]) localStorage.removeItem(k);
const strand = localStorage.getItem(ORT) === 'strand' && !!localStorage.getItem(HEM + '.strand'), NYCKEL = strand ? HEM + '.strand' : HEM; if(strand){ for(const k in STRAND.rum) RUM[k].namn = STRAND.rum[k]; NIVAER.forEach((n, i) => { n.namn = STRAND.niva[i]; }); }
let sparat = null; try { sparat = JSON.parse(localStorage.getItem(NYCKEL) || localStorage.getItem(NYCKEL + '.kopia') || 'null'); } catch { try { sparat = JSON.parse(localStorage.getItem(NYCKEL + '.kopia') || 'null'); } catch { /* börjar om */ } }
let hopp = 0; const nu = () => Date.now() + hopp; const sal = new Salong(sparat, { nu }), S = sal.S; if(S.namn < 0) S.namn = Math.floor(Math.random() * SALONGSNAMN.length);
if(S.guide) sal.varm(100);
let nr = 0; const spara = () => { if(reser) return; S.sist = nu(); try { const t = JSON.stringify(S); localStorage.setItem(NYCKEL, t); if(++nr % 10 === 0) localStorage.setItem(NYCKEL + '.kopia', t); } catch { /* fullt */ } };
// resan mellan salongerna: spara här, lägg över det gemensamma och starta om på den andra platsen
let reser = false; const res = () => { spara(); const till = strand ? HEM : HEM + '.strand'; let a = null; try { a = JSON.parse(localStorage.getItem(till) || 'null'); } catch { /* börjar om där */ } const ut = sal.resa(a, nyttSpel()); if(!a) ut.sist = nu(); localStorage.setItem(till, JSON.stringify(ut)); localStorage.setItem(till + '.kopia', JSON.stringify(ut)); localStorage.setItem(ORT, strand ? 'hem' : 'strand'); reser = true; P.h(strand ? 'resa_hem' : a ? 'resa_strand' : 'strand_oppnad'); setTimeout(() => location.reload(), 250); };
P.startaStats(!!sparat); ramarTillCss();
const scen = new Scen($('#spel'), sal); scen.format = F; scen.tid = tid; scen.utbyggText = L(['Extend', 'Bygg ut']); scen.nivaText = (n) => L(['Lv {0}', 'Nv {0}'], n);
const guide = new Guide(sal, scen, { klar: (hoppad, om) => { spara(); if(!om) efterGuide(); setTimeout(nastaRuta, 300); } }); R.kopplaRutor({ sal, scen, guide, spara, res });

// ---------- överkanten, sidan och hyllan ----------
const spegel = () => { const P2 = window.ARK.Pix(34, 37), G = window.ARK.PAL.gul; P2.rect(14, 27, 6, 9, G[2]); P2.rect(14, 27, 2, 9, G[1]); P2.ellips(16.5, 14, 14, 13, G[2]); P2.ellips(16, 14, 13, 12, G[1]); P2.ellips(16.5, 14, 11, 10, 0x9a4c60); P2.ellips(16.5, 15, 10, 9, 0xc06478); P2.linje(9, 11, 14, 6, 0xf0a8b4); P2.linje(9, 12, 15, 6, 0xf0a8b4); P2.px(5, 7, 0xffffff); P2.px(6, 6, 0xffffff); P2.kontur(); return P2.canvas(); };
const nivaEl = el('button', '', el('div', 'spegel'), el('span')); nivaEl.id = 'niva'; nivaEl.firstChild.append(Object.assign(el('img', 'ik'), { src: url('hspegel', spegel), width: 68, height: 74, alt: '' })); nivaEl.setAttribute('aria-label', L(['Level', 'Nivå']));
const plat = (id, k) => { const p = el('div', 'pl', ik(k, 36), el('b')); p.id = id; return p; }; const mal = el('button', '', el('i'), el('span')); mal.id = 'mal'; const chip = el('div', 'chip', ik('mynt'), el('span')); const nmal = el('button', '', ik('glans', 36), el('div', 'tx', el('div', 'rk', el('span'), el('b')), stapel(0, 1, 'guld'))), flask = el('button', '', ik('stol', 36), el('span')), nrad = el('div', '', nmal, flask); nmal.id = 'nmal'; flask.id = 'flask'; nrad.id = 'nasta';
$('#topp').append(el('div', 'rad1', plat('mynt', 'mynt'), plat('dia', 'dia'), el('div', 'luft'), ikonknapp('butik', L(['Shop', 'Butik']), () => R.butikLada('topp'), { id: 'butik' }), ikonknapp('meny', L(['Menu', 'Meny']), () => R.menyLada(), { id: 'meny' })), mal, nrad, el('div', 'chips', chip), nivaEl); const erbj = el('span', 'erbj'); $('[data-id="butik"]').append(erbj);
let nSteg = null, nFlask = null; nmal.onclick = () => { ljud('klick'); if(nSteg) R.gaTillSteg(nSteg); }; flask.onclick = () => { ljud('klick'); if(nFlask) R.flaskTryck(nFlask); };
function visaNasta(visa){ nrad.classList.toggle('pa', !!visa); if(!visa) return; nSteg = sal.nastaSteg(); const vantar = nSteg.typ === 'vanta', tot = !vantar ? nSteg.m : (nSteg.k === 'rad' ? sal.nastaRad()?.bygg : RUM[nSteg.k].bygg) || 1, n = vantar ? tot - sal.byggKvar(nSteg.k) / 1000 : nSteg.n, redo = (nSteg.typ === 'rum' || nSteg.typ === 'rad') && n >= tot, [i, t] = R.nastaText(nSteg), s = `${vantar ? tid(sal.byggKvar(nSteg.k) / 1000) : redo ? '' : nSteg.typ === 'krav' && nSteg.m === 1 ? '' : F(n) + '/' + F(tot)}`; if(nmal.dataset.i !== i){ nmal.dataset.i = i; nmal.firstChild.src = ik(i).src; } txt(nmal.children[1].firstChild.firstChild, t); txt(nmal.children[1].firstChild.lastChild, s); nmal.children[1].lastChild.firstChild.style.width = Math.max(0, Math.min(100, n / tot * 100)) + '%'; nmal.classList.toggle('redo', redo);
  nFlask = sal.flaskhals(); flask.classList.toggle('pa', !!nFlask); if(nFlask){ const [fi, ft] = R.flaskText(nFlask); if(flask.dataset.i !== fi){ flask.dataset.i = fi; flask.firstChild.src = ik(fi).src; } txt(flask.lastChild, ft); } }
$('#dia').onclick = () => { ljud('klick'); R.butikLada('dia'); };
const malInfo = () => { const m = sal.nastaMal(); besked(m.stjarna ? L(['{0} sparkle to the next spa star', '{0} glans till nästa spastjärna'], F(m.glans - S.glans)) : L(['{0} sparkle to level {1}. Happy guests give sparkle!', '{0} glans till nivå {1}. Nöjda kunder ger glans!'], F(m.glans - S.glans), S.niva + 1), 'glans'); ljud('klick'); }; mal.onclick = nivaEl.onclick = () => { if(guide.pa || !S.guide) return malInfo(); ljud('klick'); R.nivaLada(); };
const burk = (id, k, farg, namn, f) => { const b = el('button', 'burk', ik(k, 36), el('span', '', L(namn)), el('div', 'prick')); b.style.setProperty('--b', `var(--burk-${farg})`); b.dataset.id = id; b.onclick = () => { ljud('klick'); f(); }; return b; };
const B = { bygg: burk('bygg', 'bygg', 'rosa', ['Build', 'Bygg'], () => guide.pa ? R.rumLada('klipp') : R.byggLada()), personal: burk('personal', 'personal', 'mint', ['Staff', 'Personal'], () => R.personalLada()), stil: burk('stil', 'bok', 'lila', ['Styles', 'Stilar'], () => R.stilLada()), uppdrag: burk('uppdrag', 'uppdrag', 'gul', ['Goals', 'Uppdrag'], () => R.uppdragLada()) }; $('#hylla').append(el('div', 'burkar', Object.values(B)));
const matta = () => { const t = $('#topp').offsetHeight; scen.cam -= (t - scen.topp) / 2; scen.topp = t; scen.botten = $('#hylla').offsetHeight; }; addEventListener('resize', matta); matta();

let visM = S.mynt, sistT = {}; const txt = (e, s) => { if(sistT[e.id || e.className] !== s || e.textContent !== s) e.textContent = s; }; let hudT = 0;
function hud(dt){
  visM += (S.mynt - visM) * Math.min(1, dt * 9); if(Math.abs(S.mynt - visM) < 1) visM = S.mynt; txt($('#mynt b'), F(visM)); hudT -= dt; if(hudT > 0) return; hudT = .25; txt($('#dia b'), F(S.dia)); txt(nivaEl.lastChild, String(S.niva)); if(scen.topp !== $('#topp').offsetHeight) matta();
  const m = sal.nastaMal(), f = sal.forraMal(); mal.firstChild.style.width = Math.max(0, Math.min(1, (S.glans - f) / (m.glans - f))) * (mal.offsetWidth - 4) + 'px'; const nyttR = m.stjarna ? null : RUMSID.find((k) => RUM[k].niva === S.niva + 1); const krav = m.krav || [], klara = krav.length - sal.kravKvar().length, glKlar = S.glans >= m.glans, mt = `${glKlar ? 'ok' : F(S.glans)}/${F(m.glans)}|${nyttR || ''}|${klara}/${krav.length}|${glKlar ? sal.kravKvar().map((k) => sal.kravNu(k)[0]) : ''}`;
  if(mal.dataset.t !== mt){ mal.dataset.t = mt; const nk = glKlar && sal.kravKvar()[0], [kn, km] = nk ? sal.kravNu(nk) : []; mal.lastChild.replaceChildren(...(nk ? [ik(R.kravIkon(nk)), R.kravText(nk) + (km > 1 ? ` ${kn}/${km}` : '')] : [ik('glans'), `${F(S.glans)}/${F(m.glans)}`, ...(krav.length ? [ik('uppdrag'), `${klara}/${krav.length}`] : []), nyttR ? ik(nyttR) : ''])); }
  const dub = S.boost - nu(); chip.classList.toggle('pa', dub > 0); if(dub > 0) txt(chip.lastChild, `x2 ${tid(dub / 1000)}`);
  const visa = !guide.pa && S.guide; const er = visa && R.startAktiv(); erbj.classList.toggle('pa', !!er); if(er) txt(erbj, `${R.startKvar()} h`); visaNasta(visa);
  const pr = (b, n) => { const p = b.lastChild; p.classList.toggle('pa', !!visa && n > 0); txt(p, n > 9 ? '9' : String(n)); }; const nasta = sal.nastaRum(); pr(B.bygg, (nasta && S.niva >= RUM[nasta].niva && S.mynt >= RUM[nasta].pris && (nasta === 'sjo' ? S.rad === 5 : sal.tomma().length) ? 1 : 0) + (sal.nastaRad() && !S.radKlar && S.niva >= sal.nastaRad().niva && S.mynt >= sal.nastaRad().pris ? 1 : 0) + sal.byggda().filter((k) => sal.antal(k) < 4 && S.mynt >= sal.prisStol(k)).length); pr(B.personal, sal.byggda().filter((k) => S.rum[k].pers < sal.antal(k) && S.mynt >= sal.prisPers(k)).length); pr(B.uppdrag, (S.uppdrag?.l || []).filter((u) => !u.tagen && u.n >= u.mal).length + (sal.temaKlar() ? 1 : 0) + (sal.gavaKlar(R.idag()) ? 1 : 0));
}
// ---------- tryck i världen ----------
const TRYCK = { disk: (o) => { if(sal.incheckning(o)) ljud('klocka'); }, reception: () => { const v = sal.vidDisk(); if(v?.lage === 'disk') TRYCK.disk(v); }, plats: R.stallHar, skylt: (k) => R.rumLada(k), hog: (o, x, y) => plocka(o, x, y), kund: (o, x, y, s) => { if(o.blyg) R.trostKort(o); else if(s.spegel) R.spegelKort(o); else if(sal.hjalp(o)) ljud('pling'); }, tomt: (k) => S.rum[k] ? R.byggKort(k) : R.byggRum(k), yta: R.ytaTryck, utbygg: R.utbyggKort };
function plocka(o, x, y){ const n = sal.plocka(o); if(!n) return; const p = scen.mal_('hog', o); scen.lapp(p.x, p.y - 8, '+' + F(n), '#fff0a0'); scen.lapp(p.x, p.y + 5, '+25 %', '#f6d050'); flyg('mynt', x, y, 5); ljud('mynt'); }
scen.narTryck = (t, x, y) => { if(!t) return; if(guide.pa && ['tomt', 'skylt', 'yta', 'utbygg'].includes(t.typ)) return; TRYCK[t.typ](t.o, x, y, t); };

// ---------- händelser ----------
const syns = (y) => y > scen.cam - 20 && y < scen.cam + scen.bh + 20; let sfxT = 0, glT = 0; const uppade = new Set(), nyaMobler = new Set();
narLadaStangs(() => { for(const k of uppade) scen.glans(k); uppade.clear(); for(const k of nyaMobler) R.mobelKort(k); nyaMobler.clear(); if(!guide.pa && !scen.stallning && scen.cam < scen.minY() + 60) scen.aka(-999); });
sal.pa('dorr', () => ljud('dorr')).pa('start', (k) => { const p = scen.kundPos(k); if(syns(p.y) && sal.t > sfxT){ sfxT = sal.t + 2.5; ljud({ klipp: 'sax', tvatt: 'vatten', farg: 'fon', bastu: 'anga', pool: 'bubblor', sjo: 'bubblor' }[k.rum] || 'fniss'); } })
  .pa('klar', (k, rum) => { const h = sal.hogar.at(-1), p = scen.mal_('hog', h); if(!syns(p.y)) return; scen.gnista(p.x, p.y - 12, 'stjarna', 6); }).pa('nojd', (k) => { if(syns(k.y)){ scen.gnista(k.x, k.y - 34, 'hjarta', 3); if(sal.t > glT && !oppen() && !guide.pa){ glT = sal.t + .7; const p = scen.ut(k.x, k.y - 30); flyg('glans', p.x, p.y, 1); } if(Math.random() < .3) ljud('fniss'); } })
  .pa('plockad', (h, n, tryck) => { guide.handelse('plockad'); if(!tryck){ const p = scen.mal_('hog', h); if(syns(p.y)) scen.lapp(p.x, p.y - 4, '+' + F(n)); } }).pa('upp', (k) => { uppade.add(k); if(MOBELNIVA.includes(S.rum[k].niva)) nyaMobler.add(k); if(!ladaNu()){ scen.glans(k); uppade.clear(); } })
  .pa('invigt', (k) => { P.h((strand ? 'strand_rum_' : 'rum_') + k); if(k === 'sjo' && !strand) ko(R.strandKort); scen.duk[k] = { t: 0 }; ko(() => { if(ladaNu()) stangLada(); scen.akaTill(k); setTimeout(() => { scen.narNy(k); ljud('avtack'); besked(L(['{0} is open!', '{0} har öppnat!'], L(RUM[k].namn)), k); }, 650); return false; }, true); spara(); })
  .pa('sarskild', (k) => { P.h('sar_' + k.sar); if(!guide.pa){ ljud(k.sar === 'regn' ? 'vatten' : 'pling'); besked(L(SARSKILDA[k.sar].in), SARSKILDA[k.sar].ikon); } })
  .pa('sarklar', (k, u) => { if(!u.hann) return; P.h('sar_klar'); const p = scen.ut(k.x, k.y - 30); if(u.dia) flyg('dia', p.x, p.y, 3); if(u.ros) flyg('ros', p.x, p.y, 4); scen.gnista(k.x, k.y - 30, 'konfetti', 10); ljud('kassa'); if(!oppen()) besked(`${L(SARSKILDA[k.sar].namn)}: ` + (u.dia ? L(['+{0} diamonds', '+{0} diamanter'], u.dia) : u.ros ? L(['+{0} rosettes', '+{0} rosetter'], u.ros) : L(['+{0} sparkle', '+{0} glans'], u.glans)), u.dia ? 'dia' : u.ros ? 'ros' : 'glans'); })
  .pa('stamkund', (k) => { const n = S.stam[k.stam]?.n; if(n && !oppen()) besked(L(['{0} is back!', '{0} är tillbaka!'], STAM[k.stam].namn), 'hjarta'); }).pa('stamgava', (k) => { P.h('stam_gava'); R.stamgavaKort(k.stam); })
  .pa('utbyggd', (rad) => { P.h((strand ? 'strand_utbyggd_' : 'utbyggd_') + rad); ko(() => { if(ladaNu()) stangLada(); const y = scen.husY() - 52; scen.aka(y); setTimeout(() => { for(const x of [40, 92, 144]) scen.gnista(x, y, 'konfetti', 12); ljud('avtack'); besked(L(['Two new spaces! Tap one and choose a room.', 'Två nya ytor! Tryck på en och välj ett rum.']), 'bygg'); }, 650); return false; }, true); spara(); })
  .pa('niva', (n, m) => { P.h((strand ? 'strand_' : '') + (m.stjarna ? 'stjarna_' + m.stjarna : 'niva_' + n)); ko(() => { if(ladaNu()) stangLada(); const ny = m.stjarna ? null : RUMSID.find((k) => RUM[k].niva === n), tom = sal.tomma()[0]; ljud('fanfar'); scen.festa(ny && tom != null ? scen.mal_('yta', tom).y : -999, () => R.nivaKort(n, m)); return false; }, true); if(n === 4 && !m.stjarna) ko(R.lyxProvKort); musik(n >= 5 ? 'spa' : 'salong'); P.tillServern(); spara(); }).pa('uppdrag', (u) => { studs('[data-id="uppdrag"]'); ljud('pling'); besked(L(['A goal is done!', 'Ett uppdrag är klart!']), 'uppdrag'); });

// ---------- passet: frånvaro, erbjudanden, gåvor ----------
function nyttPass(){
  S.pass++; sal.dag(R.idag()); const borta = S.sist ? (nu() - S.sist) / 1000 : 0, klara = [...RUMSID.filter((k) => S.rum[k]?.klar && S.rum[k].klar <= nu()), ...(S.radKlar && S.radKlar <= nu() ? ['rad'] : [])]; recVisad = false; R.fattas.visat = false; passT = 0;
  if(!S.guide || guide.pa) return; if(borta > 300) R.tillbakaKort(sal.franvaro(borta), klara); else if(borta > 20){ const f = sal.franvaro(borta); sal.fa(f.mynt); S.glans += f.glans; }
  if(S.pass >= 3 && S.niva >= 2 && !S.erb && !S.agt.startpaket && !S.agt.allt){ S.erb = nu(); if(borta <= 300) ko(R.startErbjudande); } R.hamtaGavor().catch(() => {}); spara();
}
let recVisad = false, passT = 0, tips = 0;
function efterGuide(){ sal.nyKund(); scen.aka(-999); besked(L(['The salon is open!', 'Salongen är öppen!']), 'sax2'); }
function sakta(){ // en gång i sekunden: kön, tips om vad man kan göra
  if(!recVisad && S.pass >= 2 && S.niva >= 2 && S.niva <= 3 && !S.agt.receptionist && !sal.trangt && sal.ute().length >= 5 && !oppen() && passT > 40){ recVisad = true; ko(R.recErbjudande); }
  if(!guide.pa && S.lyxT && S.lyxT < nu() && !S.tips.lyx && !S.agt.lyx && !oppen()){ S.tips.lyx = 1; ko(R.lyxSlutKort); }
  if(!guide.pa && S.guide && !oppen() && !S.tips.tvatt && S.mynt >= RUM.tvatt.pris && !S.rum.tvatt){ S.tips.tvatt = 1; scen.akaTill('tvatt'); besked(L(['You can afford the Wash Corner. Tap it!', 'Du har råd med Tvätthörnan. Tryck på den!']), 'tvatt'); }
}
let sist = performance.now(), t1 = 0, tS = 0, dolt = 0;
function varv(t){ const dt = Math.min(.1, (t - sist) / 1000); sist = t; steg(dt); requestAnimationFrame(varv); }
function steg(dt){ passT += dt; if(!guide.pa || !document.querySelector('[data-kort="spegel"]')) sal.steg(dt); guide.steg_(dt); scen.rita(dt); hud(dt); t1 += dt; tS += dt; if(t1 > 1){ t1 = 0; sakta(); } if(tS > 5){ tS = 0; spara(); } }
rutSparr(() => guide.pa || !!scen.stallning || scen.fest > 0);
document.addEventListener('visibilitychange', () => { if(document.hidden){ dolt = Date.now(); spara(); } else { sist = performance.now(); if(dolt && Date.now() - dolt > 6e4) { if(Date.now() - dolt > 30 * 6e4) nyttPass(); else { const f = sal.franvaro((Date.now() - dolt) / 1000); if(!guide.pa){ sal.fa(f.mynt); S.glans += f.glans; } } } sal.dag(R.idag()); setTimeout(nastaRuta, 500); } }); addEventListener('pagehide', spara);
for(const h of ['pointerdown', 'touchend']) addEventListener(h, () => { ljudStart(); musik(S.niva >= 5 ? 'spa' : 'salong'); }, { passive: true });
P.kopKopplingar({ ge: (k) => { const r = sal.ge(k); spara(); return r; }, harTx: (id) => S.tx.includes(id), sparaTx: (id) => { S.tx.push(id); if(S.tx.length > 400) S.tx.shift(); spara(); }, agt: (k) => !!S.agt[k] }); P.startaButik(() => ritaLada());
P.startaNotiser({ lage: () => { const B = RUMSID.filter((k) => S.rum[k]?.klar).map((k) => ({ t: S.rum[k].klar, namn: L(RUM[k].namn) })); if(S.radKlar) B.push({ t: S.radKlar, namn: L(['Extension', 'Utbyggnaden']) }); const b = B.sort((a, c) => a.t - c.t)[0]; return { kassaFull: S.guide ? nu() + sal.taksek() * 1000 : null, kassaSumma: F(sal.franvaro(sal.taksek()).mynt), bygge: b || null }; }, serverInfo: () => ({ namn: R.salongsnamn(), stjarnor: Math.max(S.niva, S.andra || 0), svit: S.gava.svit, idag: S.idag }), oppnad: () => {} }); P.startaUppdatering();
try { window.Capacitor?.Plugins?.App?.addListener?.('appUrlOpen', async ({ url: u }) => { const kod = P.vanner.kodUrLank(u); if(kod){ const r = await P.vanner.laggTill(kod); besked(r.ok ? L(['New friend added!', 'Ny kompis tillagd!']) : L(['No connection right now.', 'Ingen kontakt just nu.']), 'kompis'); } }); } catch { /* webben */ }
await document.fonts.load('20px Jersey').catch(() => {}); matta(); scen.aka(70, true); nyttPass(); if(!S.guide) guide.start(); requestAnimationFrame(varv);
setTimeout(() => { try { window.Capacitor?.Plugins?.SplashScreen?.hide?.(); } catch { /* webben */ } }, 200);
if(Q.has('test')) window.__spel = { sal, scen, guide, R, P, spara, steg, hopp: (ms) => { hopp += ms; }, nyttPass, NIVAER, stangLada, stangKort, ikon };
