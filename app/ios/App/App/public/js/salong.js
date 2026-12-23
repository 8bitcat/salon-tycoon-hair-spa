// Salongen som modell: kunder, stationer, personal, pengar, nivåer, uppdrag och frånvaro. Ritar ingenting och rör inte
// webbläsaren, så tools/sim.mjs kan spela veckor på några sekunder. Scenen och menyerna lyssnar med pa(händelse, fn).
import { Gaster, SARSKILDA, STAMMAL, SERIELON, LYXPROV } from './gaster.js';
import { BALANS, RUM, RUMSID, NIVAER, RADER, GLANS1, DEKOR, TEMAN, TEMASTEG, STILAR, STILSTEG, UPPDRAG, UPPDRAGDIA, UPPDRAGROS, GAVOR, MAXRUM, PAR, PARLON } from './data.js';

export const BREDD = 184, MITTX = 92, REC = 88, RUMH = 104, RUMB = 74;    // samma mått som ritningarna i rum.js
export const DISK = { x: 40, y: 72 }, DORR = { x: 91, y: 26 };
const FART = 50, ROCK = new Set(['massage', 'bastu', 'pool', 'hud', 'sjo']);

// ytorna räknas uppifrån: 0 och 1 på första raden, 2 och 3 på nästa … Spelaren väljer yta, sjöbryggan ligger alltid vid vattnet
export const yta = (i) => ({ x: i % 2 ? BREDD - 3 - RUMB : 3, y: REC + (i >> 1) * RUMH, sida: i % 2 });
const LAGE = {}, STD = (k) => RUM[k].rad * 2 + RUM[k].sida;
export const lada = (k) => yta(k === 'sjo' ? 10 : LAGE[k] ?? STD(k));
// platsens övre vänstra hörn (stationsbilden är 36×46, kundens fötter på rad 40)
export const plats = (k, i) => { const l = lada(k); return k === 'sjo' ? { x: [4, 40, 108, 144][i], y: l.y + 38 } : { x: l.x + 1 + (i % 2) * 36, y: l.y + 15 + (i >> 1) * 40 }; };
export const soffor = (n) => { const P = []; for(let i = 0; i < n; i++) P.push({ x: 122 + (i % 3) * 21, y: 58 + Math.floor(i / 3) * 25 }); return P; };

export function nyttSpel(){
  return { v: 2, rad: 1, radKlar: 0, mynt: 0, dia: 10, glans: 0, niva: 1, rum: { klipp: { niva: 1, st: [1, 0, 0, 0], pers: 0 } }, rec: 0, dekor: {}, stil: {}, agt: {}, boost: 0, kunder: 0, spegel: 0, stj: 0,
    uppdrag: null, gava: { dag: '', n: 0, svit: 0 }, tema: { v: -1, ros: 0, tagna: 0 }, guide: 0, tips: {}, pass: 0, dagar: 0, sistDag: '', sist: 0, tx: [], erb: 0, namn: -1, notis: 0, idag: 0, brist: 0,
    prov: {}, stam: {}, svit: 0, rus: { dag: '', bast: 0 }, jag: { hy: 1, fr: 3, hf: 0, kd: 0 }, kd: [0], serier: [], lyxT: 0, hattar: [], ort: 'hem', andra: 0, hoppat: 0, nyStam: '' };
}

export class Salong {
  constructor(sparat, { nu = Date.now, slump = Math.random } = {}){
    this.S = { ...nyttSpel(), ...(sparat || {}) }; if(sparat && (sparat.v || 1) < 2) this.flyttaFran1(); this.nu = nu; this.r = slump; this.lyss = {};
    this.kunder = []; this.hogar = []; this.arb = []; this.t = 0; this.nasta = 1; this.recT = 0; this.spegelT = 6; this.duKo = []; this.nr = 1; this.takt = { sum: 0 }; this.guidad = false;
    this.byggOm();
  }
  // sparfiler från bygge 1: rummen står kvar, raderna de ligger på är redan byggda, och mätaren behåller sin andel
  flyttaFran1(){ const S = this.S, B = Object.keys(S.rum); S.v = 2; S.rad = Math.min(5, Math.max(...B.map((k) => RUM[k].rad)) + 1); for(const k of B) if(k !== 'sjo') S.rum[k].pl = STD(k);
    const n = S.niva, st = (j) => n < 10 ? GLANS1[n - 1 + j] : GLANS1[9] * Math.pow(1.5, S.stj + j), a = st(0), b = st(1), f = Math.max(0, Math.min(.99, (S.glans - a) / (b - a))), g0 = this.forraMal(), g1 = this.nastaGlans(); S.glans = Math.round(g0 + (g1 - g0) * f); }
  pa(h, f){ (this.lyss[h] ||= []).push(f); return this; }
  sag(h, ...a){ for(const f of this.lyss[h] || []) f(...a); }

  // ---------- frågor ----------
  byggt(k){ const r = this.S.rum[k]; return !!r && !r.klar; }
  byggda(){ return RUMSID.filter((k) => this.byggt(k)); }
  antal(k){ return this.S.rum[k] ? this.S.rum[k].st.reduce((a, b) => a + b, 0) : 0; }
  stolar(){ return Math.min(6, 3 + Math.floor(this.S.niva / 2)); }
  stilbonus(){ let n = 0; for(const v of Object.values(this.S.stil)) for(const s of STILSTEG) if(v >= s) n++; return 1 + n * .02; }
  dubbel(){ return (this.S.agt.allt ? 2 : 1) * (this.S.boost > this.nu() ? 2 : 1); }
  rumsfaktor(k, niva){ const r = this.S.rum[k]; const n = niva || r?.niva || 1; let f = (1 + (n - 1) * .22) * (n >= 10 ? 1.5 : 1) * (n >= 20 ? 1.6 : 1) * (n >= 30 ? 2 : 1); f *= 1 + (this.effekt(k, 'lon') + (this.par(k) ? PARLON : 0)) / 100; if(r?.serie) f *= 1 + SERIELON / 100; if(this.lyxPa()) f *= 1.2; return f; }
  lon(k, niva){ return Math.max(1, Math.round(RUM[k].lon * this.rumsfaktor(k, niva) * this.stilbonus() * (1 + (this.S.andra || 0) * .02) * this.dubbel())); }
  // dekorens effekter i ett rum, och de som gäller hela salongen
  effekt(k, typ){ const r = this.S.rum[k]; let n = 0; for(const d of [r?.dv, r?.dg]) if(d && DEKOR[d]?.ef[0] === typ) n += DEKOR[d].ef[1]; return n; }
  alltEffekt(typ){ return Math.min(100, this.byggda().reduce((n, k) => n + this.effekt(k, typ), 0)); }
  par(k){ const r = this.S.rum[k]; return !!r?.dv && !!r.dg && PAR.some(([v, g]) => v === r.dv && g === r.dg); }
  tid(k){ return RUM[k].tid / (1 + this.effekt(k, 'fart') / 100); }
  // mynt per sekund när allt rullar (för frånvaro, priser i «minuter» och tiden kvar till nästa mål)
  inkomst(){ const kap = this.byggda().map((k) => ({ k, c: Math.max(.35, Math.min(this.S.rum[k].pers, this.antal(k))) / (this.tid(k) + 5) })); const floden = 1 / this.intervall(); const snitt = this.behandlingar(); const tot = kap.length || 1;
    return kap.reduce((s, { k, c }) => s + this.lon(k) * (1 + this.effekt(k, 'dricks') / 100) * Math.min(c, floden * snitt / tot), 0); }
  behandlingar(){ const n = this.byggda().length; return Math.min(3, 1 + (n - 1) * .45); }
  intervall(){ const n = RUMSID.reduce((a, k) => a + (this.byggt(k) ? this.antal(k) : 0), 0); return Math.max(1.1, 7.5 / (1 + n * .28)); }
  prisUpp(k){ const r = this.S.rum[k]; return Math.round((k === 'klipp' ? 120 : RUM[k].pris) * BALANS.upp[0] * Math.pow(BALANS.upp[1], r.niva - 1) + RUM[k].lon * 2); }
  prisStol(k){ const n = this.antal(k); return Math.round(Math.max(RUM[k].pris * .35, k === 'klipp' ? 30 : 0) * [0, 1, 2.6, 6][n]) || 0; }
  prisPers(k){ const n = this.S.rum[k].pers; return Math.round(Math.max(RUM[k].pris * .3, k === 'klipp' ? 60 : 90) * [1, 1.8, 3.6, 7][n]); }
  prisRec(){ return 1200; }
  prisDekor(d){ return Math.max(60, Math.round(this.inkomst() * 60 * DEKOR[d].min)); }
  // ---------- ytorna och utbyggnaden ----------
  pa_(i){ return Object.keys(this.S.rum).find((k) => k !== 'sjo' && this.S.rum[k].pl === i); }
  tomma(){ const ut = []; for(let i = 0; i < this.S.rad * 2; i++) if(!this.pa_(i)) ut.push(i); return ut; }
  nastaRad(){ return RADER[this.S.rad] || null; }
  byggRad(){ const d = this.nastaRad(); if(!d || this.S.radKlar) return 'finns'; if(this.S.niva < d.niva) return 'niva'; if(!this.dra(d.pris)) return 'mynt'; this.S.radKlar = this.nu() + d.bygg * 1000; this.sag('bygge', 'rad'); return 'ok'; }
  // byter plats med rummet som står där; kunder och personal följer med
  flytta(k, i){ const r = this.S.rum[k]; if(k === 'sjo' || !r || i < 0 || i >= this.S.rad * 2) return 'nej'; const andra = this.pa_(i); if(andra === k) return 'samma'; if(andra) this.S.rum[andra].pl = r.pl; r.pl = i; this.byggOm();
    for(const c of this.kunder) if(c.rum === k || c.rum === andra && andra){ const q = plats(c.rum, c.pl); if(c.lage === 'till') this.ga(c, ...this.vagTill(c, q.x + 18, q.y + 43)); else { c.x = q.x + 18; c.y = q.y + 43; } } for(const a of this.arb) if(a.k === k || a.k === andra) a.x = a.y = null; this.sag('flyttat', k); return 'ok'; }
  // ---------- nivåernas mål ----------
  kravNu([t, a, b]){ const S = this.S; if(t === 'prov') return [S.prov[a] || 0, b]; const sum = (f) => Object.values(S.rum).reduce((n, r) => n + f(r), 0); return t === 'rum' ? [+this.byggt(a), 1] : t === 'rn' ? [S.rum[a]?.niva || 0, b] : t === 'stol' ? [sum((r) => r.st.reduce((x, y) => x + y, 0)), a] : t === 'pers' ? [sum((r) => r.pers), a] : t === 'rad' ? [S.rad, a] : t === 'stil' ? [Object.keys(S.stil).length, a] : [sum((r) => (r.dv ? 1 : 0) + (r.dg ? 1 : 0)), a]; }
  kravKlart(k){ const [n, m] = this.kravNu(k); return n >= m; }
  kravKvar(){ return (this.nastaMal().krav || []).filter((k) => !this.kravKlart(k)); }
  nastaGlans(){ return NIVAER[this.S.niva]?.glans || Math.round(NIVAER[9].glans * Math.pow(1.5, this.S.stj + 1) / 1000) * 1000; }
  // efter nivå 10 fortsätter målen som stjärnor, så att det alltid finns ett nästa steg
  nastaMal(){ return NIVAER[this.S.niva] || { stjarna: this.S.stj + 1, glans: this.nastaGlans(), krav: this.S.stj ? [] : [['rum', 'sjo']], dia: 60, mynt: Math.round(this.inkomst() * 1800) }; }
  forraMal(){ return this.S.niva < 10 ? NIVAER[this.S.niva - 1].glans : Math.round(NIVAER[9].glans * Math.pow(1.5, this.S.stj) / 1000) * 1000; }
  nastaRum(){ return RUMSID.find((k) => !this.S.rum[k]); }
  byggKvar(k){ const t = k === 'rad' ? this.S.radKlar : this.S.rum[k]?.klar; return t ? Math.max(0, t - this.nu()) : 0; }
  // första gången man hoppar över en väntan är det gratis. Sedan 10 min = 6, 45 min = 16, 2 h = 30, 6 h = 62
  snabbDia(k){ const m = this.byggKvar(k) / 60000; return !this.S.hoppat && m > 1 ? 0 : Math.max(1, Math.round(BALANS.hopp[0] * Math.pow(m / 10, BALANS.hopp[1]))); }
  max(k){ return this.S.rum[k].niva >= MAXRUM; }

  // ---------- pengar ----------
  fa(n){ this.S.mynt += Math.round(n); this.sag('mynt'); }
  dra(n){ if(this.S.mynt < n) return false; this.S.mynt -= n; this.sag('mynt'); return true; }
  draDia(n){ if(this.S.dia < n) return false; this.S.dia -= n; this.sag('mynt'); return true; }
  faDia(n){ this.S.dia += n; this.sag('mynt'); }
  // ---------- köp i salongen: svarar 'ok' eller vad som fattas ----------
  byggRum(k, i = this.tomma()[0]){ const d = RUM[k]; if(this.S.rum[k]) return 'finns'; if(this.S.niva < d.niva) return 'niva'; if(k === 'sjo' ? this.S.rad < 5 : i == null || !this.tomma().includes(i)) return 'plats'; if(!this.dra(d.pris)) return 'mynt';
    if(k !== 'sjo') LAGE[k] = i; this.S.rum[k] = { pl: k === 'sjo' ? 10 : i, niva: 1, st: [1, 0, 0, 0], pers: 0, klar: this.nu() + d.bygg * 1000 }; this.sag('bygge', k); return 'ok'; }
  snabba(k){ if(!this.byggKvar(k)) return 'klar'; const p = this.snabbDia(k); if(p && !this.draDia(p)) return 'dia'; if(!p) this.S.hoppat = 1; if(k === 'rad') this.S.radKlar = this.nu(); else this.S.rum[k].klar = this.nu(); return 'ok'; }
  stall(k, i){ const r = this.S.rum[k]; if(r.st[i]) return 'upptagen'; if(!this.dra(this.prisStol(k))) return 'mynt'; r.st[i] = 1; this.byggOm(); this.sag('stol', k, i); return 'ok'; }
  anstall(k){ const r = this.S.rum[k]; if(r.pers >= this.antal(k)) return 'stol'; if(!this.dra(this.prisPers(k))) return 'mynt'; r.pers++; this.byggOm(); this.sag('anstalld', k); return 'ok'; }
  anstallRec(){ if(this.S.rec) return 'finns'; if(!this.dra(this.prisRec())) return 'mynt'; this.S.rec = 1; this.sag('anstalld', 'rec'); return 'ok'; }
  uppgradera(k){ if(this.max(k)) return 'max'; if(!this.dra(this.prisUpp(k))) return 'mynt'; this.S.rum[k].niva++; this.rakna('upp', 1); this.sag('upp', k); return 'ok'; }
  kopDekor(d){ const D = DEKOR[d]; if(D.dia ? !this.draDia(D.dia) : !this.dra(this.prisDekor(d))) return D.dia ? 'dia' : 'mynt'; this.S.dekor[d] = (this.S.dekor[d] || 0) + 1; return 'ok'; }
  dekorKvar(d){ let n = this.S.dekor[d] || 0; for(const r of Object.values(this.S.rum)) if(r.dv === d || r.dg === d) n--; return n; }
  hang(k, falt, d){ const r = this.S.rum[k]; if(d && this.dekorKvar(d) < 1) return 'slut'; r[falt] = d || undefined; this.sag('dekor', k); return 'ok'; }

  // ---------- personalen ----------
  byggOm(){ this.bemanna(); for(const k of RUMSID) delete LAGE[k]; for(const k in this.S.rum){ this.S.rum[k].pl ??= STD(k); LAGE[k] = this.S.rum[k].pl; } const gammal = this.arb; this.arb = []; for(const k of RUMSID){ const r = this.S.rum[k]; if(!r) continue; for(let i = 0; i < r.pers; i++) this.arb.push(gammal.find((a) => a.k === k && a.i === i) || { k, i, plats: -1, kund: null }); } }
  // ---------- kunderna ----------
  // hur belagt ett rum är: de som sitter där, är på väg dit eller har det kvar på sin lista, per stol
  tryck_(k){ return this.kunder.reduce((n, c) => n + (c.rum === k || c.vill.includes(k) ? 1 : 0), 0) / Math.max(1, this.antal(k)); }
  // kunden vill ha en till fyra saker och väljer helst rum som inte är fulla, så att hela salongen används
  onskemal(){ const kvar = this.byggda(), n = Math.min(kvar.length, 1 + Math.floor(this.r() * (kvar.length > 6 ? 3.6 : 2.2))), tr = Object.fromEntries(kvar.map((k) => [k, this.tryck_(k) + this.r() * .5])), ut = [];
    while(ut.length < n){ kvar.sort((a, b) => tr[a] - tr[b]); ut.push(kvar.splice(this.r() < .75 ? 0 : Math.floor(this.r() * kvar.length), 1)[0]); } return ut.sort((a, b) => RUM[a].niva - RUM[b].niva); }
  nyKund(o = {}){
    const i = (n) => Math.floor(this.r() * n), h = this.r() < .5, k = { nr: this.nr++, ut: { hy: i(5), fr: 0, hf: i(4), kl: i(8), roll: null }, vill: o.vill || this.onskemal(), lage: 'ute', x: h ? -24 : BREDD + 24, y: -8, rikt: h ? 3 : 2, vag: [], gick: 0, vantat: 0 };
    if(this.S.ort === 'strand' && this.r() < .35) k.ut.ha = 2; else if(this.S.hattar.length && this.r() < .4) k.ut.ha = this.S.hattar[i(this.S.hattar.length)];
    this.kunder.push(k); this.kosta(); return k;
  }
  ute(){ return this.kunder.filter((k) => k.lage === 'ute'); }
  vidDisk(){ return this.kunder.find((k) => k.lage === 'disk' || k.lage === 'tilldisk'); }
  kosta(){ this.ute().forEach((k, i) => { const x = DORR.x - 4 - i * 15, y = -9; if(k.mx !== x){ k.mx = x; k.vag = [[x, y]]; } }); }
  ga(k, ...p){ k.vag = p; }
  // vägen: genom mittgången till raden och in i rummet
  vagTill(k, x, y){ const p = []; if(Math.abs(k.x - MITTX) > 14 && Math.abs(k.y - y) > 3) p.push([MITTX + (k.nr % 5) - 2, k.y]); if(Math.abs(k.y - y) > 3) p.push([MITTX + (k.nr % 5) - 2, y]); p.push([x, y]); return p; }
  incheckning(k, tryck = true){ if(!k || k.lage !== 'disk') return false; k.lage = 'vidare'; if(tryck) this.rakna('disk', 1); this.sag('incheckad', k, tryck); this.vidare(k); return true; }
  // lediga soffor, när de som redan är på väg till disken räknats bort. Ingen släpps in utan soffa (kön står på gatan)
  friaSoffor(){ return this.stolar() - this.kunder.filter((c) => c.soffa != null || c.lage === 'disk' || c.lage === 'tilldisk').length; }
  // vad som håller upp kunderna: rummet där flest väntar och vad som fattas där (stol, personal eller receptionist)
  flaskhals(){ const S = this.S, v = {}, u = {}; for(const c of this.kunder){ if(c.lage === 'vantar' || c.lage === 'kvar') v[c.vill[0]] = (v[c.vill[0]] || 0) + 1; else if(c.lage === 'vill' && !c.spegel && c.vantat > 5 && !this.duKo.includes(c)) u[c.rum] = (u[c.rum] || 0) + 1; }
    const ute = this.ute().length, L = []; for(const k in u) if(S.rum[k].pers < this.antal(k)) L.push({ k, typ: 'pers', n: u[k] + (v[k] || 0) }); for(const k in v) if(this.byggt(k) && this.antal(k) < 4) L.push({ k, typ: 'stol', n: v[k] + (this.friaSoffor() <= 0 ? this.ute().filter((c) => c.vill[0] === k).length : 0) });
    if(!S.rec && !S.agt.receptionist && ute >= 4 && this.friaSoffor() > 0) L.push({ k: 'rec', typ: 'rec', n: ute }); return L.filter((x) => x.n >= 3).sort((a, b) => b.n - a.n)[0] || null; }
  // nästa steg: första ogjorda målet för nivån, med siffror och vad man ska göra
  nastaSteg(){ const S = this.S, kv = this.kravKvar(), byggs = (k) => k === 'rad' ? !!S.radKlar : !!S.rum[k]?.klar, rum = (k) => RUM[k].niva > S.niva ? null : k !== 'sjo' && !this.tomma().length ? rad() : { typ: 'rum', k, n: S.mynt, m: RUM[k].pris }, rad = () => { const d = this.nastaRad(); return !d || d.niva > S.niva ? null : { typ: byggs('rad') ? 'vanta' : 'rad', k: 'rad', n: S.mynt, m: d.pris }; };
    let vanta = null; for(const q of kv){ const [t, a] = q; let s = null; if(t === 'rum') s = byggs(a) ? { typ: 'vanta', k: a } : rum(a); else if(t === 'rad') s = rad(); else { const [n, m] = this.kravNu(q); s = { typ: 'krav', q, n, m }; } if(s?.typ === 'vanta'){ vanta ||= s; continue; } if(s) return s; }
    return vanta || { typ: 'glans', n: S.glans, m: this.nastaGlans() }; }
  ledig(k){ const r = this.S.rum[k]; if(!this.byggt(k)) return -1; let b = -1, s = 9; for(let i = 0; i < 4; i++) if(r.st[i] && !this.kunder.some((c) => c.rum === k && c.pl === i)){ const v = i + this.r() * .5; if(v < s){ s = v; b = i; } } return b; }
  vidare(k){
    // är rummet kunden vill till först fullt går kunden till ett annat av sina rum under tiden
    const j = k.vill.findIndex((r) => this.ledig(r) >= 0); if(j > 0) k.vill.unshift(...k.vill.splice(j, 1));
    const n = k.vill[0]; if(!n){ this.hem(k); return; }
    const p = this.ledig(n);
    if(p >= 0){ this.lamnaSoffa(k); k.rum = n; k.pl = p; k.lage = 'till'; const q = plats(n, p); k.ut.roll = ROCK.has(n) ? 'rock' : k.roll || null; this.ga(k, ...this.vagTill(k, q.x + 18, q.y + 43)); return; }
    if(k.lage === 'vantar') return;
    const S = soffor(this.stolar()), i = S.findIndex((_, j) => !this.kunder.some((c) => c.soffa === j)); k.lage = 'vantar'; k.rum = null; k.pl = -1;
    if(i >= 0){ k.soffa = i; this.ga(k, ...this.vagTill(k, S[i].x, S[i].y + 2)); } else { k.soffa = null; this.ga(k, [MITTX + (k.nr % 7) * 4 - 12, 60 + (k.nr % 4) * 6]); }
  }
  lamnaSoffa(k){ k.soffa = null; }
  // på väg hem: en titt på dekorationen (eller en klapp på katten) och en vinkning vid dörren
  hem(k){ const r = k.sist && this.S.rum[k.sist], l = r && lada(k.sist), d = r && k.sist !== 'sjo' && this.r() < .4 && (r.dg && this.r() < .6 ? [l.sida ? l.x + 26 : l.x + 48, l.y + 60, 1.5, l.sida ? 2 : 3, r.dg] : r.dv ? [l.x + 37, l.y + 50, 1.5, 1, r.dv] : 0); k.lage = 'hem'; k.rum = null; k.pl = -1; k.ut.roll = k.roll || null; k.glad = 1; const h = d ? { ...k, x: d[0], y: d[1] } : k;
    this.ga(k, ...(d ? [d] : []), ...this.vagTill(h, MITTX + 4, 40).slice(0, -1), [MITTX + 4, 40, this.r() < .5 ? .7 : 0, 0, 'vinka'], [DORR.x + 3, 24], [DORR.x + 6, -14], [this.r() < .5 ? -30 : BREDD + 30, -22]); }
  // spelaren arbetar själv i stolar utan ledig personal, en kund i taget
  hjalp(k){ if(k.lage !== 'vill' || k.blyg) return false; if(this.duKo.includes(k)) return false; this.duKo.push(k); this.sag('hjalp', k); return true; }
  starta(k, vem){ k.lage = 'jobb'; k.t = 0; k.tid = this.tid(k.rum) * (vem === 'du' ? .7 : 1 / (1 + this.bonus(vem, 'snabb') / 100)); k.vem = vem; this.sag('start', k); }
  klar(k){
    const rum = k.rum, n = this.lon(rum) * (k.stil ? k.sf || 1 : 1) * (k.sar ? (k.kvar > 0 ? (SARSKILDA[k.sar].lon * (k.trost || 1)) : 1) : 1);
    const dr = this.r() < (this.effekt(rum, 'dricks') + this.bonus(k.vem, 'rolig')) / 100; this.nyttHar(k);
    this.hogar.push({ k: rum, i: k.pl, n: Math.round(n) * (dr ? 2 : 1), dr, t: 0, id: this.nr++ }); this.S.glans += Math.floor(RUM[rum].g * (1 + (this.effekt(rum, 'glans') + this.bonus(k.vem, 'noga')) / 100) + this.r()); this.sag('klar', k, rum);
    k.vill.shift(); k.sist = rum; k.visat = false; if(k.sar === 'regn') k.roll = null; k.vem = null; k.stil = 0; k.spegel = false; if(k.vill.length && !k.vill.some((r) => this.ledig(r) >= 0) && this.friaSoffor() <= 0){ k.lage = 'kvar'; k.koll = 0; k.satt = 0; this.nivakoll(); return; } k.lage = 'vidare'; k.rum = null; k.pl = -1; k.ut.roll = k.roll || null;
    if(!k.vill.length){ this.S.glans += 1; this.S.kunder++; this.S.idag++; this.rakna('kunder', 1); this.sag('nojd', k); if(k.sar) this.sarKlar(k); } this.nivakoll(); this.vidare(k);
  }
  // håret är klart strax före behandlingen, så att kunden hinner visa upp det
  nyttHar(k){ if(k.visat) return; k.visat = true; if(k.rum === 'klipp' && (!k.ut.fr || k.stam == null && !k.stylad && k.sar)) k.ut.fr = 1 + Math.floor(this.r() * 10); if(k.rum === 'farg') k.ut.hf = 2 + Math.floor(this.r() * 6); }
  plocka(h, tryck = true){ const i = this.hogar.indexOf(h); if(i < 0) return 0; this.hogar.splice(i, 1); const n = tryck ? Math.round(h.n * 1.25) : h.n; this.fa(n); if(tryck) this.rakna('mynt', 1); this.sag('plockad', h, n, tryck); return n; }
  // spegelstunden: rätt frisyr ger 3×, annan 1,5×. Färg och smink lägger till 1× när det blir rätt
  styla(k, fr, hf = 0, sm = 0){ const ratt = fr === k.onskar, rf = k.onHf && hf === k.onHf, rs = k.onSm && sm === k.onSm; k.ut.fr = fr; if(hf) k.ut.hf = hf; if(sm) k.ut.sm = sm; k.stil = ratt ? 2 : 1; k.sf = (ratt ? 3 : 1.5) + (rf ? 1 : 0) + (rs ? 1 : 0); this.prov('spegel'); if(ratt) this.prov('ratt'); this.S.svit = ratt && (!hf || rf) && (!sm || rs) ? this.S.svit + 1 : 0; this.prov('svit', this.S.svit, true); if(ratt && rf && rs) this.prov('allt');
    if(k.stam != null){ const st = this.S.stam[k.stam] ||= { n: 0 }; st.n++; st.fr = fr; if(hf) st.hf = hf; st.dag = this.S.sistDag; if(st.n === STAMMAL){ this.S.dekor.foto = (this.S.dekor.foto || 0) + 1; this.faDia(25); this.sag('stamgava', k); } } k.spegel = false; k.stylad = true; this.S.stil[fr] = (this.S.stil[fr] || 0) + 1; this.S.spegel++; this.S.glans += ratt ? 4 + this.S.niva * 2 : 2; this.rakna('spegel', 1); this.ros(ratt ? 3 : 1); this.sag('stylad', k, ratt); if(k.lage === 'vill') this.starta(k, 'du'); this.nivakoll(); return ratt; }

  steg(dt){
    this.t += dt; const S = this.S, nu = this.nu(); this.liv(dt);
    for(const k of RUMSID){ const r = S.rum[k]; if(r?.klar && r.klar <= nu){ delete r.klar; r.pers = Math.max(r.pers, 1); this.byggOm(); this.sag('invigt', k); } }
    if(S.radKlar && S.radKlar <= nu){ S.radKlar = 0; S.rad++; this.sag('utbyggd', S.rad); }
    if(!this.guidad){ this.nasta -= dt; if(this.nasta <= 0){ this.nasta = this.intervall() * (.7 + this.r() * .6); if(this.ute().length < 6 && this.kunder.length < 42) this.nyKund(); } }
    // framme vid disken?
    // med receptionist släpps flera in samtidigt, annars en i taget
    const rec = S.rec || S.agt.receptionist, inne = this.kunder.filter((k) => k.lage === 'disk' || k.lage === 'tilldisk'); this.dorrT = (this.dorrT || 0) - dt;
    // är alla soffor tagna väntar nästa kund ute på gatan i stället för att trängas i dörren
    const trangt = this.trangt = this.friaSoffor() <= 0;
    if(!trangt && inne.length < (rec ? 4 : 1) && this.dorrT <= 0){ const k = this.ute()[0]; if(k && !k.vag.length){ this.dorrT = rec ? .8 : 0; k.lage = 'tilldisk'; const n = rec ? [0, 1, 2, 3].find((i) => !inne.some((c) => c.dp === i)) : 0; k.dp = n; this.ga(k, [DORR.x, -4], [DORR.x, 38], [DISK.x + 14 + (n % 2) * 13, DISK.y + 10 - (n >> 1) * 9 + n % 2 * 3]); this.kosta(); this.sag('dorr'); } }
    const v = this.kunder.find((k) => k.lage === 'disk'); if(v && rec){ this.recT += dt; if(this.recT > (S.agt.receptionist ? .4 : 1.7 / (1 + (S.rad - 1) * .25))){ this.recT = 0; this.incheckning(v, false); } } else this.recT = 0;
    for(const k of [...this.kunder]){
      if(k.paus > 0){ k.paus -= dt; continue; }
      if(k.vag.length){ let kvar = FART * (k.lage === 'hem' ? 1.15 : k.spring && (k.lage === 'ute' || k.lage === 'tilldisk') ? 2.2 : 1) * dt; while(kvar > 0 && k.vag.length){ const [tx, ty] = k.vag[0], dx = tx - k.x, dy = ty - k.y, d = Math.hypot(dx, dy); if(d <= kvar){ k.x = tx; k.y = ty; const [, , p, r, s] = k.vag.shift(); kvar -= d; if(p){ k.paus = p; k.rikt = r; k.ser = s; kvar = 0; } } else { k.x += dx / d * kvar; k.y += dy / d * kvar; k.rikt = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 2 : 3) : dy < 0 ? 1 : 0; kvar = 0; } } k.gick += dt; if(k.vag.length || k.paus > 0) continue; k.rikt = 0; k.gick = 0; }
      if(k.lage === 'tilldisk'){ k.lage = 'disk'; k.rikt = 1; this.sag('vidDisk', k); }
      else if(k.lage === 'till'){ k.lage = 'vill'; k.vantat = 0; if(!this.villStol(k) && k.rum === 'klipp' && !this.guidad && this.spegelT <= 0 && !k.stylad){ this.spegelT = (26 + this.r() * 22) / (1 + this.alltEffekt('spegel') / 100); this.spegla(k); } }
      // kunder som väntar på varandras stolar byter plats, och ingen behåller stolen för länge. Annars låser sig salongen
      else if(k.lage === 'kvar'){ k.koll += dt; k.satt += dt; if(k.koll > .4){ k.koll = 0; if(k.satt > 6 || k.vill.some((r) => this.ledig(r) >= 0) || this.friaSoffor() > 0 || this.kunder.some((c) => c.lage === 'kvar' && c.vill[0] === k.rum && k.vill.includes(c.rum))){ k.ut.roll = k.roll || null; k.lage = 'vidare'; const r = k.rum, p = k.pl; k.rum = null; k.pl = -1; const q = plats(r, p); k.x = q.x + 18; k.y = q.y + 43; this.vidare(k); } } }
      else if(k.lage === 'vantar'){ k.koll = (k.koll || 0) + dt; if(k.koll > .4){ k.koll = 0; if(k.vill.some((r) => this.ledig(r) >= 0)) this.vidare(k); } }
      else if(k.lage === 'vill'){ k.vantat += dt; if(k.spegel && k.vantat < (k.sar || k.stam != null ? 26 : 14) || k.blyg && k.vantat < 20) continue; k.blyg = null; const a = this.arb.find((a) => a.k === k.rum && !a.kund); if(a && k.vantat > .3 && !this.duKo.includes(k)){ a.kund = k; a.plats = k.pl; this.starta(k, a); } }
      else if(k.lage === 'jobb'){ k.t += dt; if(k.t > k.tid - 1.2) this.nyttHar(k); if(k.spegel && k.t > k.tid - .5) k.spegel = false; if(k.t >= k.tid){ if(k.vem !== 'du' && k.vem) k.vem.kund = null; else this.duKo = this.duKo.filter((x) => x !== k); this.klar(k); } }
      else if(k.lage === 'hem'){ this.kunder.splice(this.kunder.indexOf(k), 1); }
    }
    if(this.duKo.length && this.duKo[0].lage === 'vill') this.starta(this.duKo[0], 'du'); this.duKo = this.duKo.filter((k) => this.kunder.includes(k) && k.rum);
    this.spegelT -= dt;
    for(const h of [...this.hogar]){ h.t += dt; if(h.t > 7 && !this.guidad) this.plocka(h, false); }
  }
  spegla(k){ k.spegel = true; this.onska(k); k.onskar = 1 + Math.floor(this.r() * 10); const v = new Set([k.onskar]); while(v.size < 3) v.add(1 + Math.floor(this.r() * 10)); k.val = [...v].sort(() => this.r() - .5); this.sag('spegel', k); }
  nivakoll(){ const m = this.nastaMal(); if(this.S.glans >= m.glans && !this.kravKvar().length){ if(m.stjarna) this.S.stj++; else { this.S.niva++; if(this.S.niva === 4 && !this.S.agt.lyx && !this.S.lyxT) this.S.lyxT = this.nu() + LYXPROV; } this.S.prov = {}; this.fa(m.mynt); this.faDia(m.dia); this.sag('niva', this.S.niva, m); } }

  // salongen är redan i gång när spelaren kommer: kör en stund utan att räkna pengar, glans, uppdrag eller byggen
  varm(sek){ const S = this.S, koll = this.nivakoll, F = ['mynt', 'glans', 'kunder', 'spegel', 'idag', 'dia'], f = F.map((k) => S[k]), u = JSON.stringify(S.uppdrag), t = JSON.stringify(S.tema), rk = S.radKlar, B = RUMSID.filter((k) => S.rum[k]?.klar); S.radKlar = 0; this.nivakoll = () => {}; for(const k of B) S.rum[k].klar += 1e13; this.spegelT = 1e6; this.varmer = true;
    for(let i = 0; i < sek * 10; i++){ this.steg(.1); const v = this.vidDisk(); if(v) this.incheckning(v, false); } this.nivakoll = koll; S.radKlar = rk; for(const k of B) S.rum[k].klar -= 1e13; F.forEach((k, i) => { S[k] = f[i]; }); S.uppdrag = JSON.parse(u); S.tema = JSON.parse(t); this.hogar = []; this.spegelT = 5; this.varmer = false; }
  // ---------- frånvaro ----------
  taksek(){ return (this.S.agt.receptionist ? 12 : 8) * 3600; }
  franvaro(sek){ const t = Math.min(sek, this.taksek()); return { mynt: Math.round(this.inkomst() * t * BALANS.borta * (1 + this.alltEffekt('borta') / 100)), glans: Math.round(t / 3600 * this.byggda().reduce((s, k) => s + RUM[k].g, 0) * BALANS.bortaGlans), full: sek >= this.taksek(), t }; }
  // ---------- dag, uppdrag, gåva, tema ----------
  dag(d){ const S = this.S; if(S.sistDag !== d){ S.dagar++; S.sistDag = d; S.idag = 0; } if(S.uppdrag?.dag !== d){ const f = [...d].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7), id = Object.keys(UPPDRAG), n = Math.min(2, Math.floor((S.niva - 1) / 3)); S.uppdrag = { dag: d, l: [0, 1, 2].map((i) => { const k = id[(f + i * 2) % id.length]; return { k, mal: UPPDRAG[k].mal[n], n: 0, tagen: 0 }; }) }; }
    const v = Math.floor((this.nu() / 864e5 + 3) / 7); if(S.tema.v !== v) S.tema = { v, ros: 0, tagna: 0 }; }
  tema(){ return TEMAN[((this.S.tema.v % TEMAN.length) + TEMAN.length) % TEMAN.length]; }
  rakna(k, n){ for(const u of this.S.uppdrag?.l || []) if(u.k === k && u.n < u.mal){ u.n = Math.min(u.mal, u.n + n); if(u.n >= u.mal) this.sag('uppdrag', u); } }
  taUppdrag(i){ const u = this.S.uppdrag.l[i]; if(!u || u.tagen || u.n < u.mal) return null; u.tagen = 1; this.faDia(UPPDRAGDIA); this.ros(UPPDRAGROS); return { dia: UPPDRAGDIA, ros: UPPDRAGROS }; }
  ros(n){ this.S.tema.ros += n; }
  temaKlar(){ const t = this.S.tema; return t.tagna < 3 && t.ros >= TEMASTEG[t.tagna]; }
  taTema(){ if(!this.temaKlar()) return null; const d = this.tema().steg[this.S.tema.tagna++]; this.S.dekor[d] = (this.S.dekor[d] || 0) + 1; return d; }
  gavaKlar(d){ return this.S.gava.dag !== d; }
  // en missad dag tar aldrig något: både kortet och bonusen står kvar
  taGava(d){ const g = this.S.gava; if(g.dag === d) return null; g.svit++; g.dag = d; const G = GAVOR[g.n % 7], b = 1 + Math.min(10, g.svit - 1) * .1, ut = {}; g.n++; if(G.dia) this.faDia(ut.dia = Math.round(G.dia * b)); if(G.mynt) this.fa(ut.mynt = Math.max(100, Math.round(this.inkomst() * 60 * G.mynt * b))); if(G.ros) this.ros(ut.ros = G.ros); return ut; }
  // ---------- köpen i App Store ----------
  ge(k){ const S = this.S; if(k === 'startpaket'){ this.faDia(500); S.dekor.guldpalm = (S.dekor.guldpalm || 0) + 1; S.boost = Math.max(S.boost, this.nu()) + 72e5; S.agt[k] = 1; }
    else if(k === 'receptionist' || k === 'lyx') S.agt[k] = 1; else if(k === 'kista') this.faDia(3000); else if(k === 'pase') this.faDia(200); else if(k === 'tema'){ this.faDia(300); for(const d of this.tema().steg) S.dekor[d] = (S.dekor[d] || 0) + 1; const n = TEMAN.indexOf(this.tema()) + 1; if(!S.hattar.includes(n)) S.hattar.push(n); }
    else if(k === 'allt'){ S.agt.allt = S.agt.receptionist = S.agt.lyx = 1; this.faDia(5000); } else return false; this.sag('kopt', k); return true; }
  vaxla(){ const n = Math.max(100, Math.round(this.inkomst() * 900)); return n; }
}
Object.assign(Salong.prototype, Gaster);
export { STILAR };
