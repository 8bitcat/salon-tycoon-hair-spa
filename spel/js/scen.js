// Salongen på skärmen: kameran, ritordningen, bubblorna, mynten, gnistorna och trycken i världen.
// En bildpunkt = 2×2 skärmpunkter (Z). Allt ritas på hela bildpunkter utan utjämning.
import { person, liggande, MITT, FOT } from './folk.js';
import * as R from './rum.js';
const { mul } = window.ARK, ser_ = (r, k, S) => r?.serie ? SERIER[r.serie].nyans : S.ort === 'strand' ? STRAND.ton[k] : 0, TIDQ = new URLSearchParams(location.search).get('tid');
import { ikon } from './ikon.js';
import { RUM, RUMSID, DEKOR, mobelsteg } from './data.js';
import { SARSKILDA, SERIER, STRAND } from './gaster.js';
import { BREDD, MITTX, REC, RUMH, DISK, lada, yta, plats, soffor } from './salong.js';
export const Z = 2;
const POSE = { klipp: 'sitt', tvatt: 'skum', farg: 'folie', naglar: 'sitt', smink: 'sitt', bastu: 'handduk', pool: 'bad', hud: 'mask', bar: 'sitt', sjo: 'bad' };
const VILA = { tvatt: 'sitt', farg: 'sitt', hud: 'sitt' };

export class Scen {
  constructor(canvas, sal){
    this.c = canvas; this.g = canvas.getContext('2d'); this.s = sal; this.cam = -86; this.mal = null; this.fart = 0; this.t = 0; this.gnistor = []; this.lappar = []; this.stallning = null; this.fokus = null; this.nyI = {}; this.duk = {}; this.skak = {}; this.topp = 60; this.botten = 60; this.fest = 0; this.du = { x: DISK.x - 12, y: DISK.y - 12, vag: [], mal: '', gick: 0 }; this.byggare = {};
    this.matt(); addEventListener('resize', () => this.matt()); this.tryck();
  }
  get duUt(){ return { kl: 0, roll: 'du', ...this.s.S.jag }; }
  matt(){ const d = Math.min(3, Math.max(1, Math.round(devicePixelRatio || 1))); this.d = d; this.W = innerWidth; this.H = innerHeight; this.c.width = this.W * d; this.c.height = this.H * d; this.c.style.width = this.W + 'px'; this.c.style.height = this.H + 'px'; this.bw = Math.ceil(this.W / Z); this.bh = Math.ceil(this.H / Z); this.ox = Math.floor((this.bw - BREDD) / 2); }
  // raderna som syns: de byggda, och under dem marken där nästa rad kan byggas (eller sjöbryggan)
  rader(){ return this.s.S.rad + (this.s.S.rad < 5 || this.synlig('sjo') ? 1 : 0); }
  synlig(k){ const S = this.s.S; return !!S.rum[k] || k === 'sjo' && S.rad === 5 && S.niva >= RUM.sjo.niva - 1; }
  husY(){ return REC + this.s.S.rad * RUMH; }
  slutY(){ return REC + this.rader() * RUMH; }
  minY(){ return -44 - this.topp / Z; }
  maxY(){ return Math.max(this.minY(), this.slutY() + 40 - (this.H - this.botten) / Z); }
  aka(y, direkt){ const m = Math.max(this.minY(), Math.min(this.maxY(), y - ((this.H - this.botten - this.topp) / 2 + this.topp) / Z)); this.fart = 0; if(direkt){ this.cam = m; this.mal = null; } else this.mal = m; }
  akaTill(k){ this.aka(lada(k).y + RUMH / 2); }
  // står kameran still får ingen skylt vara halv bakom hyllan: rulla de sista bildpunkterna så att den syns
  passa(dt){ this.stilla = (this.lastCam === this.cam ? this.stilla || 0 : 0) + dt; this.lastCam = this.cam; if(this.stilla < .12) return; const kant = this.cam + (this.H - this.botten) / Z, S = this.s, Y = []; for(const k of RUMSID) if(this.synlig(k)){ const y = lada(k).y; Y.push(S.byggt(k) ? [y + 1, y + 20] : S.S.rum[k]?.klar ? [y + 66, y + 92] : [y + 34, y + 79]); } for(const i of S.tomma()){ const y = yta(i).y; Y.push([y + 34, y + 79]); } if(S.nastaRad()) Y.push([this.husY() + 26, this.husY() + 79]);
    const v = Y.find(([a, b]) => a < kant && b + 3 > kant); if(v){ const m = Math.min(this.maxY(), this.cam + v[1] + 4 - kant); if(m - this.cam > .5) this.mal = m; } }
  // världens punkt (bildpunkter) → skärmpunkter
  ut(x, y){ return { x: (x + this.ox) * Z, y: (y - this.cam) * Z }; }

  // ---------- tryck och dragning ----------
  tryck(){
    let ner = null; const c = this.c;
    c.addEventListener('pointerdown', (e) => { ner = { x: e.clientX, y: e.clientY, cy: this.cam, t: performance.now(), drag: false, sy: e.clientY, st: performance.now() }; this.fart = 0; this.mal = null; try { c.setPointerCapture(e.pointerId); } catch { /* ok */ } this.narNer?.(); });
    c.addEventListener('pointermove', (e) => { if(!ner) return; const d = e.clientY - ner.y; if(!ner.drag && Math.hypot(d, e.clientX - ner.x) > 9) ner.drag = true; if(ner.drag && !this.lasKamera){ const n = performance.now(); this.fart = -(e.clientY - ner.sy) / Z / Math.max(8, n - ner.st) * 1000; ner.sy = e.clientY; ner.st = n; this.cam = Math.max(this.minY() - 12, Math.min(this.maxY() + 12, ner.cy - d / Z)); } });
    const upp = (e) => { if(!ner) return; const n = ner; ner = null; if(n.drag){ if(performance.now() - n.st > 90) this.fart = 0; return; } this.fart = 0; if(e.type === 'pointerup') this.traff(e.clientX / Z - this.ox, e.clientY / Z + this.cam, e.clientX, e.clientY); };
    // utan detta blir samma tryck också ett klick på menyn som just öppnades, och den stängs direkt
    c.addEventListener('touchend', (e) => e.preventDefault(), { passive: false });
    c.addEventListener('pointerup', upp); c.addEventListener('pointercancel', () => { ner = null; });
    this.drar = () => !!ner?.drag;
  }
  // var på skärmen något i världen sitter: guiden, proven och trycken använder samma ställen
  mal_(typ, o){
    if(typ === 'disk') return { x: DISK.x + 14, y: DISK.y - 22 };
    if(typ === 'kund'){ const v = this.kundPos(o); return { x: v.x, y: v.y - 36 }; }
    if(typ === 'hog'){ const q = plats(o.k, o.i); return { x: q.x + 18, y: q.y + 34 }; }
    if(typ === 'plats'){ const q = plats(o.k, o.i); return { x: q.x + 18, y: q.y + 24 }; }
    if(typ === 'skylt'){ const l = lada(o); return { x: l.x + (l.sida ? 74 - 14 : 14), y: l.y + 11 }; }
    if(typ === 'tomt'){ const l = lada(o); return { x: l.x + (o === 'sjo' ? 89 : 37), y: l.y + 62 }; }
    if(typ === 'yta'){ const l = yta(o); return { x: l.x + 37, y: l.y + 62 }; }
    if(typ === 'utbygg') return { x: MITTX, y: this.husY() + 60 };
    return { x: 0, y: 0 };
  }
  skarm(typ, o){ const p = this.mal_(typ, o); return this.ut(p.x, p.y); }
  saker(){
    const S = this.s, ut = []; if(this.stallning) return this.stallning.ytor ? this.stallning.ytor.map((i) => ({ typ: 'yta', o: i, r: 36 })) : this.stallning.lediga.map((i) => ({ typ: 'plats', o: { k: this.stallning.k, i }, r: 20 }));
    for(const h of S.hogar) ut.push({ typ: 'hog', o: h, r: 17 });
    for(const k of S.kunder){ if(k.spegel) ut.push({ typ: 'kund', o: k, r: 18, spegel: true }); else if(k.lage === 'vill' && !S.duKo.includes(k)) ut.push({ typ: 'kund', o: k, r: k.blyg ? 20 : 17 }); }
    if(S.vidDisk()?.lage === 'disk') ut.push({ typ: 'disk', o: S.vidDisk(), r: 24 });
    for(const k of RUMSID){ if(S.byggt(k)) ut.push({ typ: 'skylt', o: k, r: 12 }); else if(this.synlig(k)) ut.push({ typ: 'tomt', o: k, r: 26 }); }
    for(const i of S.tomma()) ut.push({ typ: 'yta', o: i, r: 26 }); if(S.nastaRad()) ut.push({ typ: 'utbygg', o: 0, r: 30 });
    return ut;
  }
  traff(x, y, sx, sy){
    let b = null, bd = 1e9; for(const s of this.saker()){ const p = this.mal_(s.typ, s.o), d = Math.hypot(p.x - x, p.y - y) / (s.typ === 'skylt' ? .8 : 1); if(d < s.r && d < bd){ bd = d; b = s; } }
    if(!b && !this.stallning){ const k = this.s.kunder.find((k) => (k.spegel || k.lage === 'vill') && Math.abs(this.kundPos(k).x - x) < 13 && y < this.kundPos(k).y + 4 && y > this.kundPos(k).y - 34); if(k) b = { typ: 'kund', o: k, spegel: k.spegel }; }
    if(!b && !this.stallning) for(const k of RUMSID){ const l = lada(k), w = k === 'sjo' ? BREDD : 74; if(x > l.x && x < l.x + w && y > l.y && y < l.y + RUMH && this.synlig(k)) b = { typ: this.s.byggt(k) ? 'skylt' : 'tomt', o: k }; }
    if(!b && (!this.stallning || this.stallning.ytor)) for(const i of this.stallning?.ytor || this.s.tomma()){ const l = yta(i); if(x > l.x && x < l.x + 74 && y > l.y && y < l.y + RUMH) b = { typ: 'yta', o: i }; }
    if(!b && !this.stallning && this.s.nastaRad() && y > this.husY() + 6 && y < this.husY() + RUMH && x > 0 && x < BREDD) b = { typ: 'utbygg', o: 0 };
    if(!b && !this.stallning && y > 40 && y < REC && x > 6 && x < 66) b = { typ: 'reception' };
    this.gnista(x, y, 'ring', 1); this.narTryck?.(b, sx, sy, { x, y });
  }

  // ---------- gnistor och siffror ----------
  gnista(x, y, typ, n = 6, farg){ for(let i = 0; i < n; i++) if(this.gnistor.length < 260) this.gnistor.push({ x, y, typ, farg, t: 0, liv: typ === 'ring' ? .28 : typ === 'anga' ? 1.6 : .7 + Math.random() * .4, vx: (Math.random() - .5) * (typ === 'konfetti' ? 90 : typ === 'anga' ? 8 : 40), vy: typ === 'anga' ? -16 - Math.random() * 8 : -20 - Math.random() * (typ === 'konfetti' ? 90 : 34), i }); }
  lapp(x, y, text, farg = '#fff8ec'){ this.lappar.push({ x, y, text, farg, t: 0 }); }
  kundPos(k){
    if(k.rum && (k.lage === 'vill' || k.lage === 'jobb' || k.lage === 'kvar')){ const q = plats(k.rum, k.pl), T = R.STATION[k.rum]; return { x: q.x + T.sx, y: q.y + T.sy, sitter: true }; } if(k.lage === 'vantar' && k.soffa != null && !k.vag.length) return { x: k.x, y: k.y - 4, sitter: true }; return { x: k.x, y: k.y };
  }

  rita(dt){
    this.t += dt; this.dt = dt; if(this.fest > 0){ this.fest -= dt; if(this.fest <= 0){ this.fest = 0; const f = this.festSlut; this.festSlut = null; f?.(); } } const g = this.g, S = this.s, T = this.t, d = this.d;
    if(this.mal != null){ this.cam += (this.mal - this.cam) * Math.min(1, dt * 7); if(Math.abs(this.mal - this.cam) < .3){ this.cam = this.mal; this.mal = null; } }
    else if(!this.drar()){ if(!this.fart && !this.lasKamera && !this.stallning) this.passa(dt); if(this.fart){ this.cam += this.fart * dt; this.fart *= Math.pow(.03, dt); if(Math.abs(this.fart) < 4) this.fart = 0; } const a = this.minY(), b = this.maxY(); if(this.cam < a) this.cam += (a - this.cam) * Math.min(1, dt * 12); if(this.cam > b) this.cam += (b - this.cam) * Math.min(1, dt * 12); }
    const cy = Math.round(this.cam * Z * d) / (Z * d), z = Z * d; g.setTransform(z, 0, 0, z, this.ox * z, -cy * z); g.imageSmoothingEnabled = false;
    const y0 = cy - 4, y1 = cy + this.bh + 4, ser = (y, h) => y < y1 && y + h > y0, bi = (b, x, y) => g.drawImage(b, Math.round(x), Math.round(y)); const lyx = S.lyxPa(), slut = this.slutY();
    // marken, gatan och sjön
    const str = S.S.ort === 'strand', mark = (b) => str ? R.sand(b) : b; g.fillStyle = str ? '#e8cd9a' : '#86c04a'; g.fillRect(-this.ox, y0, this.bw + 1, this.bh + 8); if(ser(-120, 120)) bi(mark(R.gata(this.bw + 1, 120)), -this.ox, -120);
    for(let y = 0; y < slut - 20; y += 60) if(ser(y, 60)){ const r = mark(R.gron(this.bw + 1, 60, 0)); g.drawImage(r, 0, 0, this.ox + 1, 60, -this.ox, y, this.ox + 1, 60); g.drawImage(r, 0, 0, this.ox + 1, 60, BREDD, y, this.ox + 1, 60); }
    const mh = 180; if(ser(slut - 20, mh)) { bi(mark(R.gron(this.bw + 1, mh, 1)), -this.ox, slut - 20); g.fillStyle = '#3e9ad0'; g.fillRect(-this.ox, slut - 20 + mh, this.bw + 1, 200); }
    // huset
    if(ser(0, REC)) bi(str ? R.farga(R.receptionsbild(lyx, REC), 188, 'klipp') : R.receptionsbild(lyx, REC), 0, 0);
    const F = []; // allt som sorteras på höjden: [y, rita]
    const lagg = (y, f) => F.push([y, f]);
    for(let r = 0; r < S.S.rad; r++){ const y = REC + r * RUMH; if(ser(y, RUMH)) bi(R.korridorbild(lyx), 77, y); }
    for(const i of S.tomma()){ const l = yta(i); if(ser(l.y, RUMH)) bi(R.tomtrum(false), l.x, l.y); }
    // marken där nästa rad kan byggas: gräs med utstakade ytor, ställningar när bygget är i gång
    const hy = this.husY(); if(S.nastaRad() && ser(hy, RUMH)){ bi(mark(R.gron(BREDD, RUMH, 0)), 0, hy); bi(R.tomtmark(), 0, hy); if(S.S.radKlar) lagg(hy + 100, () => { for(const x of [5, 109]) bi(R.stallning(), x, hy + 28); }); if(S.S.radKlar) this.bygget('rad', 5, hy, 174, lagg); }
    for(const k of RUMSID){ if(!this.synlig(k)) continue; const l = lada(k), r = S.S.rum[k]; if(!ser(l.y, RUMH)) continue; const ny = this.nyI[k];
      if(S.byggt(k)){ if(k === 'sjo'){ const sb = R.farga(R.rumsbild('sjo', false, mobelsteg(r.niva)), ser_(r, k, S.S), 'sjo'); g.drawImage(sb, 0, l.y); g.drawImage(sb, 74, l.y); g.drawImage(sb, 0, 0, 36, RUMH, 148, l.y, 36, RUMH); } else bi(R.farga(R.rumsbild(k, lyx, mobelsteg(r.niva)), ser_(r, k, S.S), k), l.x, l.y); this.rum(k, l, r, lagg, T); }
      else { if(k === 'sjo'){ for(const x of [0, 74, 110]) bi(R.tomtrum(!!r), x, l.y); } else bi(R.tomtrum(!!r), l.x, l.y); if(r) lagg(l.y + 100, () => { bi(R.stallning(), l.x + (k === 'sjo' ? 57 : 2), l.y + 28); }); if(r) this.bygget(k, l.x + (k === 'sjo' ? 57 : 2), l.y, 70, lagg); }
      if(ny){ ny.t += dt; if(ny.t > 1.1) delete this.nyI[k]; } }
    if(ser(0, slut)){ g.fillStyle = '#5c3630'; for(const x of [0, BREDD - 3]) g.fillRect(x, 0, 3, hy); g.fillStyle = '#b07c68'; for(const x of [1, BREDD - 2]) g.fillRect(x, 0, 1, hy); { const b = hy; g.fillStyle = '#8a5a4c'; g.fillRect(77, b - 3, 30, 3); g.fillStyle = '#5c3630'; g.fillRect(0, b, BREDD, 2); g.fillStyle = 'rgba(30,26,20,.26)'; g.fillRect(2, b + 2, BREDD, 5); } }
    // receptionen
    if(ser(20, 80)){ lagg(DISK.y + 1, () => bi(R.disk(lyx), DISK.x - 23, DISK.y - 28)); soffor(S.stolar()).forEach((q, i) => lagg(q.y - 6, () => bi(R.soffa(i), q.x - 10, q.y - 20)));
      const vip = S.S.agt.receptionist; if(vip || S.S.rec) lagg(DISK.y - 6, () => this.figur({ hy: vip ? 3 : 0, fr: vip ? 4 : 1, hf: vip ? 1 : 2, kl: 0, roll: vip ? 'vip' : 'personal' }, DISK.x + 6, DISK.y - 12, 0, 0, S.vidDisk()?.lage === 'disk' ? 'jobb' : null, 3)); }
    // du själv: går mellan disken och stolen du hjälper vid
    const jag = S.duKo.find((k) => k.vem === 'du'), D = this.du, jp = jag && plats(jag.rum, jag.pl), JP = jag && R.STATION[jag.rum], tx = jag ? jp.x + JP.px : DISK.x - 12, ty = jag ? jp.y + (JP.py || 40) : DISK.y - 12, mk = tx + ',' + ty; if(D.mal !== mk){ D.mal = mk; D.gick = 0; D.vag = Math.abs(D.y - ty) < 4 && Math.abs(D.x - tx) < 40 ? [[tx, ty]] : [[MITTX - 4, D.y], [MITTX - 4, ty], [tx, ty]]; }
    let gar = 170 * dt; while(gar > 0 && D.vag.length){ const [vx, vy] = D.vag[0], dx = vx - D.x, dy = vy - D.y, d = Math.hypot(dx, dy); if(d > .5) D.rikt = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 2 : 3) : dy < 0 ? 1 : 0; if(d <= gar){ D.x = vx; D.y = vy; D.vag.shift(); gar -= d; } else { D.x += dx / d * gar; D.y += dy / d * gar; gar = 0; } } D.gick += dt;
    if(D.vag.length) lagg(D.y + .6, () => { this.skugga(D.x, D.y - 1, 7); this.figur(this.duUt, D.x, D.y, D.rikt || 0, Math.floor(D.gick * 12)); }); else if(jag) lagg(D.y + 1, () => this.figur(this.duUt, D.x, D.y, JP.px < 18 ? 3 : 2, Math.floor(T * 6), 'jobb')); else lagg(DISK.y - 5, () => this.figur(this.duUt, D.x, D.y, 0, 0, this.fest ? 'jubel' : null, 1));
    // hela kön vänder sig om när någon kommer springande
    this.blickar = S.kunder.find((k) => k.sar && k.lage === 'ute' && k.vag.length) || null; for(const k of S.kunder) this.kund(k, lagg, T);
    F.sort((a, b) => a[0] - b[0]); for(const f of F) f[1]();
    this.ljus(g, S, y0, y1);
    this.vader(g, S, y0); this.overlag(g, S, T, bi, dt);
  }
  // ---------- dagens ljus: klockan i telefonen färgar gatan och trädgården, och på kvällen lyser salongen ----------
  kvall(){ const d = new Date(this.s.nu()), t = TIDQ != null ? +TIDQ : d.getHours() + d.getMinutes() / 60, P = [[0, 1], [5, 1], [7.5, 0], [16, 0], [18, .55], [20.5, 1], [24, 1]]; for(let i = 1; i < P.length; i++) if(t <= P[i][0]){ const [a, x] = P[i - 1], [b, y] = P[i]; return { m: x + (y - x) * (t - a) / (b - a), t }; } return { m: 1, t }; }
  ljus(g, S, y0, y1){ const { m, t } = this.kvall(), regn = S.regnT > 0 ? .3 : 0; this.natt = m; if(m < .02 && !regn) { return; } const hy = this.husY(), X = -this.ox, W = this.bw + 1, skymning = t > 15 && t < 20;
    const farg = skymning ? '#d890a0' : t > 5 && t < 9 ? '#e8b8a8' : '#6070b0', ute = (a, f) => { g.globalAlpha = a; g.fillStyle = f; g.fillRect(X, y0, W, Math.max(0, -y0)); g.fillRect(X, 0, this.ox, hy + 2); g.fillRect(BREDD, 0, W - BREDD - this.ox, hy + 2); g.fillRect(X, hy + 2, W, Math.max(0, y1 - hy)); };
    g.globalCompositeOperation = 'multiply'; if(m > .02) ute(m * .75, farg); if(regn) ute(regn, '#7888a8'); g.globalAlpha = m * .16; g.fillStyle = farg; g.fillRect(0, 0, BREDD, hy); g.globalAlpha = 1;
    // lampskenet: platta fält i två steg, varmast i mitten
    g.globalCompositeOperation = 'screen'; const sken = (x, y, rx, ry, a, f = '#ffcc80') => { g.fillStyle = f; for(const s of [1, .62]){ g.globalAlpha = a * m; for(let i = -4; i <= 4; i++){ const w = Math.round(rx * s * Math.sqrt(1 - i * i / 25)); g.fillRect(Math.round(x) - w, Math.round(y + i * ry * s / 4.5 - ry * s / 9), w * 2, Math.ceil(ry * s / 4.5)); } } };
    if(m > .05){ sken(92, -12, 26, 12, .22); sken(DISK.x, DISK.y - 20, 34, 20, .09); for(let r = 0; r < S.S.rad; r++) sken(MITTX, REC + r * RUMH + 30, 14, 34, .08); for(const k of RUMSID){ const r = S.S.rum[k]; if(!S.byggt(k)) continue; const l = lada(k); if(l.y > y1 || l.y + RUMH < y0) continue; sken(l.x + (k === 'sjo' ? 90 : 37), l.y + 18, k === 'sjo' ? 80 : 34, 20, .1); if(r.dg === 'lampa' || r.dg === 'lyktor') sken((l.sida ? l.x + 7 : l.x + 66), l.y + 26, 20, 18, .22); if(r.dv === 'neon') sken(l.x + 36, l.y + 12, 26, 18, .3, Math.sin(this.t * 9) > .96 ? '#603050' : '#ff70a8'); } }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
  // regnet utanför och fotograferna runt filmstjärnan
  vader(g, S, y0){ const T = this.t; if(S.regnT > 0 && y0 < 0){ g.fillStyle = '#b8dcf0'; g.globalAlpha = Math.min(.8, S.regnT / 4); for(let i = 0; i < 46; i++){ const x = (i * 37 + T * 26) % (this.bw + 8) - this.ox - 4, y = -120 + ((i * 53 + T * (170 + i % 5 * 18)) % 118); g.fillRect(Math.round(x), Math.round(y), 1, 4); if(i % 4 === 0) g.fillRect(Math.round(x) - 1, -4 + i % 3, 3, 1); } g.globalAlpha = 1; }
    for(const k of S.kunder) if(k.sar === 'stjarna' && k.kvar > 0){ const ute = k.lage === 'ute' || k.lage === 'tilldisk', p = this.kundPos(k); for(const s of ute ? [-1, 1] : []){ const x = k.x + s * 20, y = Math.min(k.y + 2, -6); this.skugga(x, y - 1, 7); this.figur({ hy: s > 0 ? 3 : 1, fr: s > 0 ? 6 : 9, hf: 1, kl: s > 0 ? 6 : 3, roll: null }, x, y, s > 0 ? 2 : 3, k.vag.length ? Math.floor(T * 9) : 0, null, s + 2); g.fillStyle = '#3a2c44'; g.fillRect(Math.round(x - s * 7) - 3, Math.round(y) - 20, 6, 5); g.fillStyle = '#c4f0f8'; g.fillRect(Math.round(x - s * 7) - 1, Math.round(y) - 19, 2, 2); }
      if(Math.sin(T * 7 + k.nr) > .93){ const x = Math.round(p.x + (Math.floor(T * 3) % 2 ? 13 : -13)), y = Math.round(p.y - 18); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 5, 2, 10); g.fillRect(x - 5, y - 1, 10, 2); g.fillRect(x - 3, y - 3, 6, 6); } } }
  figur(ut, x, y, rikt, steg, pose, nr = 0){ const b = Math.floor(this.t * 2.2 + nr * 1.7), and = !pose && !steg && b % 4 === 1 ? 1 : 0, bild = person(ut, rikt, steg % 4, pose, (this.t * .9 + nr * .77) % 3.1 < .12); this.g.drawImage(bild, Math.round(x) - MITT - 1, Math.round(y) - FOT + (and ? 1 : 0)); }
  skugga(x, y, rx = 8){ const g = this.g; g.fillStyle = 'rgba(30,26,20,.24)'; g.fillRect(Math.round(x) - rx + 1, Math.round(y) - 1, rx * 2 - 2, 1); g.fillRect(Math.round(x) - rx, Math.round(y), rx * 2, 2); g.fillRect(Math.round(x) - rx + 1, Math.round(y) + 2, rx * 2 - 2, 1); }

  rum(k, l, r, lagg, T){
    const g = this.g, lyx = this.s.lyxPa(), ny_ = ser_(r, k, this.s.S), guld = lyx || r.niva >= 20, ST = R.STATION[k], nt = mobelsteg(r.niva);
    if(r.dv) g.drawImage(R.dekor(r.dv), l.x + 26 + (k === 'sjo' ? 52 : 0), l.y + (k === 'sjo' ? 20 : 3)); if(r.dg){ const x = k === 'sjo' ? 80 : l.sida ? l.x - 3 : l.x + 55, y = l.y + (k === 'sjo' ? 90 : 42); lagg(y - 8, () => g.drawImage(R.dekor(r.dg), x, y - 25)); }
    for(let i = 0; i < 4; i++){ if(!r.st[i]) continue; const q = plats(k, i), ny = this.nyI[k + i], dy = !ny ? 0 : ny.studs ? Math.abs(Math.sin(Math.max(0, ny.t) * 10.5)) * 5 * Math.max(0, 1 - ny.t / .6) : Math.max(0, 1 - ny.t * 4) * 16; if(ny){ ny.t += this.dt; if(ny.t > .6) delete this.nyI[k + i]; }
      if(k !== 'pool' && k !== 'bastu' && k !== 'sjo') this.skugga(q.x + 18, q.y + 42, 12); lagg(q.y + 24, () => g.drawImage(R.farga(R.station(k, 'bak', guld, nt), ny_, k), q.x, q.y - dy)); if(ST.fram) lagg(q.y + 41.5, () => g.drawImage(R.farga(R.station(k, 'fram', guld, nt), ny_, k), q.x, q.y - dy));
      if((k === 'bastu' || k === 'sjo') && Math.random() < .02) this.gnista(q.x + (k === 'bastu' ? 7 : 18), q.y + (k === 'bastu' ? 14 : 12), 'anga', 1);
      if(k === 'pool'){ const f = Math.floor(T * 1.6 + i) % 4; lagg(q.y + 24.5, () => { g.fillStyle = '#e8fcff'; g.fillRect(q.x + 5 + f * 6, q.y + 20 + (f % 2) * 9, 5, 1); g.fillRect(q.x + 24 - f * 4, q.y + 35 - f, 4, 1); }); } }
    // personalen: vid sin kund, annars vid väggen
    this.s.arb.filter((a) => a.k === k).forEach((a, i) => { const c = a.kund, lediga = [0, 1, 2, 3].filter((j) => r.st[j]), pl = c ? c.pl : a.plats >= 0 && r.st[a.plats] ? a.plats : lediga[a.i % lediga.length], q = plats(k, pl), x = q.x + ST.px, y = q.y + (ST.py || 40); if(a.x == null){ a.x = x; a.y = y; } const ax = x - a.x, ay = y - a.y, ad = Math.hypot(ax, ay), ak = 62 * this.dt; if(ad <= ak){ a.x = x; a.y = y; } else { a.x += ax / ad * ak; a.y += ay / ad * ak; } const gar = ad > ak + .5, ar = !gar ? (ST.px < 18 ? 3 : 2) : Math.abs(ax) > Math.abs(ay) ? (ax < 0 ? 2 : 3) : ay < 0 ? 1 : 0; lagg(a.y + .5, () => { this.skugga(a.x, a.y - 1, 7); this.figur({ hy: (a.i * 2 + RUM[k].niva) % 5, fr: [3, 6, 4, 9, 1, 8][(a.i + RUM[k].niva) % 6], hf: (a.i + RUM[k].niva * 3) % 4, kl: a.i + RUM[k].niva, roll: 'personal' }, a.x, a.y, this.fest ? 0 : ar, this.fest ? 0 : gar ? Math.floor(T * 8) : c ? Math.floor(T * 5) : 0, this.fest ? 'jubel' : c && !gar ? 'jobb' : null, i); }); });
  }
  // byggarna: en hamrar på ställningen, en går fram och tillbaka med en planka
  bygget(k, x, y, w, lagg){ const T = this.t, n = k === 'rad' ? 2 : 1; for(let i = 0; i < n; i++){ const bx = x + 14 + i * 104, slag = Math.floor(T * 5 + i) % 6 < 4; lagg(y + 100.5, () => { this.skugga(bx, y + 97, 7); this.figur({ hy: i ? 3 : 0, fr: 6, hf: 1, kl: 0, roll: 'bygg' }, bx, y + 98, 3, Math.floor(T * 5 + i), slag ? 'jobb' : null, i); }); if(slag && Math.random() < .05) this.gnista(bx + 11, y + 84, 'damm', 1); }
    const L = w - 34, p = (T * 22) % (L * 2), h = p < L, gx = x + 17 + (h ? p : L * 2 - p); lagg(y + 101, () => { this.skugga(gx, y + 101, 7); this.figur({ hy: 1, fr: 9, hf: 0, kl: 0, roll: 'bygg' }, gx, y + 102, h ? 3 : 2, Math.floor(T * 7), h ? 'bar' : null, 3); }); }
  // efter en uppgradering: möblerna studsar till och glittrar när lådan stängs
  glans(k){ const r = this.s.S.rum[k]; if(!r) return; for(let i = 0; i < 4; i++) if(r.st[i]){ const q = plats(k, i); this.nyI[k + i] = { t: -i * .07, studs: true }; this.gnista(q.x + 18, q.y + 20, 'stjarna', 7); } }
  kund(k, lagg, T){
    const p = this.kundPos(k), rorelse = k.vag.length > 0;
    if(k.rum && (k.lage === 'vill' || k.lage === 'jobb' || k.lage === 'kvar')){ const q = plats(k.rum, k.pl), ST = R.STATION[k.rum], jobb = k.lage === 'jobb';
      if(ST.ligg){ lagg(q.y + 39, () => this.g.drawImage(liggande(k.ut, jobb ? Math.floor(T * 2) % 2 : 0), q.x + 1, q.y + 17)); return; }
      const kvar = k.tid - k.t, pose = k.rum === 'klipp' && jobb && kvar > 1.2 ? 'kappa' : (k.rum === 'klipp' || k.rum === 'farg' || k.rum === 'smink') && (jobb && kvar <= 1.2 || k.lage === 'kvar') ? 'glad' : !jobb && VILA[k.rum] ? VILA[k.rum] : POSE[k.rum], dy = pose === 'bad' ? Math.round(Math.sin(T * 2 + k.nr)) : 0; const bild = person(k.ut, 0, 0, pose, (T + k.nr * .7) % 3 < .12); lagg(q.y + 40, () => this.g.drawImage(bild, q.x + ST.sx - MITT - 1, q.y + ST.sy - FOT + dy));
      // kappan dras av åt sidan när håret är klart
      if(k.rum === 'klipp' && jobb && kvar <= 1.2){ if(!k.avtagen){ k.avtagen = true; this.gnista(p.x, p.y - 22, 'stjarna', 5); } const u = (1.2 - kvar) / .5; if(u < 1) lagg(q.y + 40.2, () => { const g = this.g, x = Math.round(p.x - 8 - u * 16), y = Math.round(p.y - 16 - Math.sin(u * 3.1) * 7), w = Math.round(16 - u * 6); g.fillStyle = '#549c84'; g.fillRect(x, y, w, 9); g.fillStyle = '#7cc4a4'; g.fillRect(x, y, w, 7); g.fillStyle = '#b4e4cc'; g.fillRect(x, y, w, 1); }); } else k.avtagen = false; return; }
    lagg(k.y, () => { if(!p.sitter) this.skugga(p.x, p.y - 1, 7); this.figur(k.ut, p.x, p.y, !rorelse && k.lage === 'ute' && this.blickar ? (this.blickar.x < k.x ? 2 : 3) : k.rikt, k.paus > 0 ? Math.floor(T * 6) : rorelse ? Math.floor(k.gick * (k.spring && k.y < 0 ? 13 : 7) + k.nr) : 0, k.paus > 0 ? (k.ser === 'vinka' ? 'vinka' : k.ser === 'katt' ? 'jobb' : null) : p.sitter ? (k.nr % 3 === 0 && k.lage === 'vantar' ? 'las' : 'sitt') : k.glad && k.lage === 'hem' && k.gick < .7 ? 'jubel' : null, k.nr); });
  }

  bubbla(x, y, ik, farg = '#fffaf4', puls = 0){
    const g = this.g, b = Math.round(Math.sin(this.t * 5) * puls), X = Math.round(x) - 11, Y = Math.round(y) - 12 + b, K = '#4a2e30'; g.fillStyle = K; g.fillRect(X + 1, Y - 1, 20, 23); g.fillRect(X - 1, Y + 1, 24, 19); g.fillRect(X, Y, 22, 21); g.fillStyle = farg; g.fillRect(X + 1, Y, 20, 21); g.fillRect(X, Y + 1, 22, 19); g.fillStyle = '#ffffff'; g.fillRect(X + 1, Y, 20, 1); g.fillRect(X, Y + 1, 1, 18); g.fillStyle = 'rgba(90,40,40,.2)'; g.fillRect(X + 1, Y + 19, 20, 2); g.fillRect(X + 21, Y + 2, 1, 17); g.fillStyle = K; g.fillRect(X + 8, Y + 22, 6, 1); g.fillRect(X + 9, Y + 23, 4, 1); g.fillRect(X + 10, Y + 24, 2, 1); g.fillStyle = farg; g.fillRect(X + 9, Y + 21, 4, 1); g.fillRect(X + 10, Y + 22, 2, 1); g.drawImage(ikon(ik), X + 2, Y + 1);
  }
  text(s, x, y, farg = '#fff8ec', st = 11, just = 'center'){ const g = this.g; g.font = `${st}px Jersey`; g.textAlign = just; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 2.2; g.strokeStyle = '#3c2224'; g.strokeText(s, x, y); g.fillStyle = farg; g.fillText(s, x, y); }
  // träskylten: rundade hörn, ljus överkant, skuggad underkant och mässingsnitar
  skylt(x, y, w, h, f = '#a8645a'){ const g = this.g; g.fillStyle = '#3c2224'; g.fillRect(x + 1, y, w - 2, h); g.fillRect(x, y + 1, w, h - 2); g.fillStyle = f; g.fillRect(x + 1, y + 1, w - 2, h - 2); g.fillStyle = 'rgba(255,240,210,.42)'; g.fillRect(x + 2, y + 1, w - 4, 1); g.fillRect(x + 1, y + 2, 1, h - 5); g.fillStyle = 'rgba(60,20,40,.3)'; g.fillRect(x + 1, y + h - 3, w - 2, 2); g.fillRect(x + w - 2, y + 2, 1, h - 5); g.fillStyle = 'rgba(30,20,20,.22)'; g.fillRect(x + 1, y + h, w - 2, 1); g.fillStyle = '#f6d050'; g.fillRect(x + 2, y + 2, 1, 1); g.fillRect(x + w - 3, y + 2, 1, 1); }
  overlag(g, S, T, bi, dt){
    const y0 = this.cam - 10, y1 = this.cam + this.bh + 10, F = this.format;
    // nya rum är täckta av ett randigt skynke tills kameran är framme, sedan dras det upp
    for(const k in this.duk){ const d = this.duk[k], l = lada(k), w = k === 'sjo' ? BREDD - 6 : 74; if(d.upp) d.t += dt; const u = Math.min(1, d.t / .9), h = Math.round((RUMH - 3) * (1 - u * u)); if(u >= 1){ delete this.duk[k]; continue; }
      for(let x = 0; x < w; x += 8){ const v = Math.round(Math.sin(x * .7 + T * 3 + u * 8) * (1 + u * 3)), i = (x >> 3) % 2, hh = Math.max(3, h + v - 3); g.fillStyle = i ? '#fff4e8' : '#e88a9a'; g.fillRect(l.x + x, l.y, Math.min(8, w - x), hh); g.fillStyle = i ? '#e8cdb8' : '#c06478'; g.fillRect(l.x + x + 6, l.y, Math.min(2, Math.max(0, w - x - 6)), hh); g.fillRect(l.x + x, l.y + hh - 3, Math.min(8, w - x), 2); g.fillStyle = '#5c3434'; g.fillRect(l.x + x, l.y + hh - 1, Math.min(8, w - x), 1); } g.fillStyle = '#d8a030'; g.fillRect(l.x, l.y - 1, w, 3); g.fillStyle = '#fff0a0'; g.fillRect(l.x, l.y - 1, w, 1); }
    // rummens skyltar, lås och priser
    for(const k of RUMSID){ if(!this.synlig(k)) continue; const l = lada(k), r = S.S.rum[k]; if(l.y > y1 || l.y + RUMH < y0) continue; const cx = l.x + (k === 'sjo' ? 89 : 37); if(this.duk[k]) continue;
      if(S.byggt(k)){ const x = l.sida ? l.x + 74 - 31 : l.x + 1, y = l.y + 1; this.skylt(x, y, 30, 19, r.niva >= 20 ? '#c48a28' : r.niva >= 10 ? '#549c84' : '#a8645a'); bi(ikon(k), x, y); this.text(String(r.niva), x + 23, y + 10.5, '#fff8ec', 11); if(!S.max(k) && S.S.mynt >= S.prisUpp(k) && !this.stallning){ const px = x + 21, py = y - 7 + Math.round(Math.sin(T * 4)); g.fillStyle = '#2c4c24'; g.fillRect(px - 1, py + 2, 9, 3); g.fillRect(px + 1, py - 1, 5, 9); g.fillRect(px, py, 7, 5); g.fillStyle = '#a8e06a'; for(let i = 0; i < 4; i++) g.fillRect(px + 3 - i, py + i, 1 + i * 2, 1); g.fillRect(px + 2, py + 4, 3, 3); } }
      else if(r?.klar){ const kv = S.byggKvar(k) / 1000, tot = RUM[k].bygg || 1; this.skylt(cx - 30, l.y + 66, 60, 26); bi(ikon('klocka'), cx - 29, l.y + 68); this.text(this.tid(kv), cx + 8, l.y + 76, '#fff8ec', 11); g.fillStyle = '#3c2224'; g.fillRect(cx - 9, l.y + 83, 34, 5); g.fillStyle = '#7cc4a4'; g.fillRect(cx - 8, l.y + 84, Math.max(1, Math.round(32 * (1 - kv / tot))), 3); if(Math.random() < .03) this.gnista(cx + (Math.random() - .5) * 50, l.y + 90, 'damm', 2); }
      else { const kan = S.S.niva >= RUM[k].niva, rad = S.S.mynt >= RUM[k].pris, b = kan && rad ? Math.round(Math.sin(T * 4)) : 0; g.globalAlpha = kan ? 1 : .8; bi(ikon(k), cx - 9, l.y + 34); g.globalAlpha = 1; if(kan){ this.skylt(cx - 27, l.y + 58 + b, 54, 20, rad ? '#549c84' : '#8c7068'); bi(ikon('mynt'), cx - 27, l.y + 59 + b); this.text(F(RUM[k].pris), cx + 8, l.y + 68.5 + b, '#fff8ec', 12); } else { this.skylt(cx - 24, l.y + 58, 48, 20, '#8c7068'); bi(ikon('las'), cx - 24, l.y + 59); this.text(this.nivaText(RUM[k].niva), cx + 9, l.y + 68.5, '#fff8ec', 11); } } }
    // tomma ytor: ett plus och vad som väntar. Marken under huset: hammaren och priset för nästa rad
    const prisskylt = (cx, y, pris, niva) => { const kan = S.S.niva >= niva, rad = S.S.mynt >= pris, b = kan && rad ? Math.round(Math.sin(T * 4)) : 0; if(kan){ this.skylt(cx - 27, y + b, 54, 20, rad ? '#549c84' : '#8c7068'); bi(ikon('mynt'), cx - 27, y + 1 + b); this.text(F(pris), cx + 8, y + 10.5 + b, '#fff8ec', 12); } else { this.skylt(cx - 24, y, 48, 20, '#8c7068'); bi(ikon('las'), cx - 24, y + 1); this.text(this.nivaText(niva), cx + 9, y + 10.5, '#fff8ec', 11); } };
    const nr = S.nastaRum(); if(!this.stallning?.ytor) for(const i of S.tomma()){ const l = yta(i); if(l.y > y1 || l.y + RUMH < y0) continue; bi(ikon('plus'), l.x + 28, l.y + 36 + Math.round(Math.sin(T * 3 + i))); if(nr && nr !== 'sjo') prisskylt(l.x + 37, l.y + 58, RUM[nr].pris, RUM[nr].niva); }
    const nrad = S.nastaRad(), hy = this.husY(); if(nrad && hy < y1 && !this.stallning){ if(S.S.radKlar){ const kv = S.byggKvar('rad') / 1000; this.skylt(MITTX - 30, hy + 50, 60, 26); bi(ikon('klocka'), MITTX - 29, hy + 52); this.text(this.tid(kv), MITTX + 8, hy + 60, '#fff8ec', 11); g.fillStyle = '#3c2224'; g.fillRect(MITTX - 9, hy + 67, 34, 5); g.fillStyle = '#7cc4a4'; g.fillRect(MITTX - 8, hy + 68, Math.max(1, Math.round(32 * (1 - kv / nrad.bygg))), 3); if(Math.random() < .04) this.gnista(20 + Math.random() * 144, hy + 88, 'damm', 2); } else { bi(ikon('bygg'), MITTX - 9, hy + 26); this.text(this.utbyggText, MITTX, hy + 50, '#fff8ec', 11); prisskylt(MITTX, hy + 58, nrad.pris, nrad.niva); } }
    // bubblor och staplar över kunderna
    for(const k of S.kunder){ const p = this.kundPos(k); if(p.y < y0 || p.y - 40 > y1) continue; const h = k.rum === 'massage' ? 26 : 36;
      if(k.paus > 0 && k.ser !== 'vinka') bi(ikon('hjarta'), p.x - 8, p.y - 49 + Math.round(Math.sin(T * 6))); if(k.sar && k.kvar > 0 && k.lage !== 'hem'){ const a = k.lage === 'ute' ? -41 : -h - 9, w = 22, x = Math.round(p.x) - 11, y = Math.round(p.y) + a, u = k.kvar / k.tid0; if(k.lage === 'ute' || k.lage === 'tilldisk') bi(ikon(SARSKILDA[k.sar].ikon), p.x - 8, y - 17); if(k.lage === 'vantar' || k.lage === 'ute' || k.lage === 'jobb'){ const y2 = k.lage === 'jobb' ? y + 1 : y; g.fillStyle = '#3c2224'; g.fillRect(x, y2, w, 5); g.fillStyle = u > .5 ? '#7cc4a4' : u > .25 ? '#f6d050' : '#e8604c'; g.fillRect(x + 1, y2 + 1, Math.max(1, Math.round((w - 2) * u)), 3); } }
      if(k.blyg) this.bubbla(p.x, p.y - h, 'nalle', '#c4ecff', 1.6); else if(k.spegel && k.lage !== 'hem') this.bubbla(p.x, p.y - h, 'spegel', '#ffd0d8', 1.6); else if(k.lage === 'disk') { if(!S.S.agt.receptionist && (!S.S.rec || S.vidDisk() === k)) this.bubbla(p.x, p.y - h - 2, 'ringa', '#fffaf4', S.S.rec ? 0 : 1.6); }
      else if(k.lage === 'vill' && !S.duKo.includes(k) && (!S.arb.some((a) => a.k === k.rum && !a.kund) || S.guidad)) this.bubbla(p.x, p.y - h, k.rum, '#fff0b8', 1.2); else if(k.lage === 'kvar' || k.lage === 'vantar' && !k.vag.length) bi(ikon(k.vill[0]), p.x - 9, p.y - h - 12);
      else if(k.lage === 'jobb'){ const w = 20, x = Math.round(p.x) - 10, y = Math.round(p.y) - h - 1; g.fillStyle = '#3c2224'; g.fillRect(x - 1, y - 1, w + 2, 5); g.fillStyle = '#fff0dc'; g.fillRect(x, y, w, 3); g.fillStyle = k.stil === 2 ? '#e88a9a' : '#7cc4a4'; g.fillRect(x, y, Math.round(w * Math.min(1, k.t / k.tid)), 3);
        if(Math.random() < .05) this.effekt(k, p); } }
    // mynten på stationerna
    for(const h of S.hogar){ const q = plats(h.k, h.i), hopp = Math.abs(Math.sin(Math.min(h.t * 5, 3.14) + (h.t > .7 ? T * 3 : 0))) * (h.t < .63 ? 12 : 3), x = q.x + 9, y = q.y + 25 - hopp; bi(ikon('mynt'), x - 4, y + 1); bi(ikon('mynt'), x + 4, y); this.text(F(h.n), x + 9, y + 17, '#fff0a0', 11); if(h.dr) bi(ikon('hjarta'), x, y - 12); }
    // välj yta: för ett nytt rum eller ett rum som flyttas
    if(this.stallning?.ytor) for(const i of this.stallning.ytor){ const l = yta(i), upptagen = S.pa_(i); g.globalAlpha = .35 + Math.sin(T * 5) * .12; g.fillStyle = '#fff0a0'; g.fillRect(l.x + 2, l.y + 2, 70, RUMH - 7); g.globalAlpha = 1; for(const [x, y, w, h] of [[2, 2, 70, 2], [2, RUMH - 7, 70, 2], [2, 2, 2, RUMH - 7], [70, 2, 2, RUMH - 7]]) g.fillRect(l.x + x, l.y + y, w, h); this.bubbla(l.x + 37, l.y + 58, upptagen ? 'byt' : this.stallning.k, '#fff0b8', 1.6); }
    // lediga platser när något ställs ut
    if(this.stallning?.lediga){ const a = .55 + Math.sin(T * 5) * .25; for(const i of this.stallning.lediga){ const q = plats(this.stallning.k, i); g.globalAlpha = .75; bi(R.station(this.stallning.k, 'bak'), q.x, q.y); if(R.STATION[this.stallning.k].fram) bi(R.station(this.stallning.k, 'fram'), q.x, q.y); g.globalAlpha = a; g.fillStyle = '#fff0a0'; g.fillRect(q.x + 1, q.y + 8, 34, 2); g.fillRect(q.x + 1, q.y + 41, 34, 2); g.fillRect(q.x + 1, q.y + 8, 2, 35); g.fillRect(q.x + 33, q.y + 8, 2, 35); g.globalAlpha = 1; bi(ikon('plus'), q.x + 9, q.y + 14 + Math.round(Math.sin(T * 5))); } }
    // gnistor
    for(let i = this.gnistor.length - 1; i >= 0; i--){ const p = this.gnistor[i]; p.t += dt; if(p.t > p.liv){ this.gnistor.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; if(p.typ !== 'anga' && p.typ !== 'ring' && p.typ !== 'hjarta') p.vy += 120 * dt; const u = p.t / p.liv, x = Math.round(p.x), y = Math.round(p.y); g.globalAlpha = p.typ === 'anga' ? .6 * (1 - u) : u > .7 ? (1 - u) / .3 : 1;
      if(p.typ === 'ring'){ const r = 3 + Math.round(u * 8); g.fillStyle = '#fff8ec'; for(let a = 0; a < 8; a++) g.fillRect(Math.round(p.x + Math.cos(a * .785) * r), Math.round(p.y + Math.sin(a * .785) * r), 1, 1); } else if(p.typ === 'anga'){ const r = 2 + Math.round(u * 3); g.fillStyle = '#fff8ec'; g.fillRect(x - r, y - 1, r * 2, 3); g.fillRect(x - r + 1, y - 2, r * 2 - 2, 5); } else if(p.typ === 'hjarta'){ g.fillStyle = '#e8604c'; g.fillRect(x - 2, y - 1, 2, 2); g.fillRect(x + 1, y - 1, 2, 2); g.fillRect(x - 2, y, 5, 1); g.fillRect(x - 1, y + 1, 3, 1); g.fillRect(x, y + 2, 1, 1); } else if(p.typ === 'damm'){ g.fillStyle = '#e8d8c4'; g.fillRect(x - 1, y - 1, 3, 3); } else if(p.typ === 'stjarna'){ g.fillStyle = '#fff0a0'; g.fillRect(x, y - 1, 1, 3); g.fillRect(x - 1, y, 3, 1); } else { g.fillStyle = p.farg || ['#e88a9a', '#7cc4a4', '#f6d050', '#fff8ec', '#a874d0'][p.i % 5]; g.fillRect(x, y, 2, p.typ === 'konfetti' ? 1 + (Math.floor(p.t * 12) % 2) : 2); } g.globalAlpha = 1; }
    for(let i = this.lappar.length - 1; i >= 0; i--){ const l = this.lappar[i]; l.t += dt; if(l.t > 1.2){ this.lappar.splice(i, 1); continue; } g.globalAlpha = l.t > .8 ? (1.2 - l.t) / .4 : 1; this.text(l.text, l.x, l.y - Math.min(1, l.t * 2.5) * 14, l.farg, 13); g.globalAlpha = 1; }
  }
  // varje rum har sin egen rörelse
  effekt(k, p){ const r = k.rum; if(r === 'klipp') this.gnista(p.x + 5, p.y - 22, 'har', 2, '#74401f'); else if(r === 'tvatt') this.gnista(p.x, p.y - 28, 'droppe', 2, '#8cd4ec'); else if(r === 'farg') this.gnista(p.x, p.y - 28, 'droppe', 1, ['#e27894', '#62b698', '#9874c8'][k.nr % 3]); else if(r === 'massage' || r === 'naglar' || r === 'bar') this.gnista(p.x, p.y - 24, 'hjarta', 1); else if(r === 'bastu' || r === 'sjo') this.gnista(p.x - 8, p.y - 20, 'anga', 2); else this.gnista(p.x, p.y - 24, 'stjarna', 1); }
  // ny nivå: konfetti, jublande personal och kameran till det nya
  festa(y, slut){ this.fest = 1.9; this.festSlut = slut; this.aka(y); for(let i = 0; i < 6; i++) setTimeout(() => { const c = this.cam + this.topp / Z + 20; for(const x of [24, 92, 160]) this.gnista(x + Math.random() * 20 - 10, c + 40 + Math.random() * 60, 'konfetti', 10); }, i * 230); }
  narNy(k){ const l = lada(k); if(this.duk[k]) this.duk[k].upp = true; this.nyI[k] = { t: 0 }; for(let i = 0; i < 5; i++) this.gnista(l.x + 10 + i * 13, l.y + 60, 'konfetti', 9); this.gnista(l.x + 37, l.y + 80, 'damm', 14); }
}
export { DEKOR };
