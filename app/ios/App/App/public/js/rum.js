// Salongens rum, stationer och dekor, ritade i kod. Allt i bildpunkter (1 = 2×2 skärmpunkter), ljuset uppifrån vänster.
const { Pix, PAL, mix, mul, hash } = window.ARK;
export const RB = 74, RH = 104, VAGG = 28, RAD = 40;           // rummets bredd och höjd, väggens höjd
const V = PAL.vitt, TR = PAL.tra, VT = PAL.vatten, ST = PAL.sten, GU = PAL.gul;
const C = new Map(), minns = (k, f) => { let v = C.get(k); if(!v) C.set(k, v = f()); return v; };
const ROSA = [0xffc4cc, 0xe88a9a, 0xc06478, 0x8c4458], MINT = [0xb4e4cc, 0x7cc4a4, 0x549c84, 0x387466], KROM = [0xf4f8fc, 0xc0ccd8, 0x8494a4, 0x566474];
const bild = (w, h, f, kont = true) => { const P = Pix(w, h); f(P); if(kont) P.kontur(); return P.canvas(); };

// ---------- golv och väggar: tema per rum ----------
const TEMA = {
  klipp:   { vagg: [0xffe0cc, 0xf6c8b0, 0xe0a890], panel: ROSA, golv: 'tra' },
  tvatt:   { vagg: [0xe4f4ee, 0xc8e6dc, 0xa4ccc0], panel: MINT, golv: 'kakel', g: [0xf4ece0, 0xdcecE4, 0xb8d4cc] },
  farg:    { vagg: [0xf0dcf4, 0xdcc0e8, 0xbc9cd0], panel: PAL.lila, golv: 'schack', g: [0xf8f0e8, 0xe0c8e4, 0xc4a8cc] },
  naglar:  { vagg: [0xffe8ec, 0xffd0d8, 0xe8acb8], panel: ROSA, golv: 'schack', g: [0xfff4ec, 0xf8ccd0, 0xdcacb4] },
  smink:   { vagg: [0xf8dcd0, 0xe8b8ac, 0xc89488], panel: [0xc87868, 0xa8645a, 0x844840, 0x5c302c], golv: 'tra' },
  massage: { vagg: [0xe8e4cc, 0xd4ceac, 0xb0aa88], panel: [0xa8a878, 0x84885c, 0x606844, 0x444c34], golv: 'matta', g: [0xe8cc9c, 0xd8b884, 0xbc986c] },
  bastu:   { vagg: [0xe8b878, 0xd09a58, 0xa87440], panel: TR, golv: 'ribb' },
  hud:     { vagg: [0xe0f0e0, 0xc4dcc4, 0xa0c0a4], panel: MINT, golv: 'kakel', g: [0xf8f4e8, 0xe4e8d4, 0xc4ccb4] },
  pool:    { vagg: [0xd8f0f4, 0xb0dce8, 0x88bccc], panel: [0x8cd0dc, 0x54a8bc, 0x388098, 0x285c74], golv: 'kakel', g: [0xecf4f0, 0xcce4e4, 0xa4c8cc] },
  bar:     { vagg: [0xfff0d0, 0xf4dcac, 0xd8b884], panel: [0xf0b060, 0xd08c40, 0xa0642c, 0x70441c], golv: 'schack', g: [0xfff8e8, 0xf0d8b0, 0xd0b48c] },
  sjo:     { golv: 'brygga' },
  rec:     { vagg: [0xffe8d8, 0xf4d0bc, 0xd8ac98], panel: ROSA, golv: 'tra' },
};
function golv(P, x0, y0, w, h, t, lyx){
  const typ = lyx ? 'marmor' : t.golv, g = t.g;
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){
    let c;
    if(typ === 'tra'){ const r = Math.floor(y / 6), o = (r % 2) * 17 + (r % 3) * 5, k = Math.floor((x + o) / 26), n = hash(k, r, 3); c = n < .33 ? 0xdca468 : n < .7 ? 0xd49a5e : 0xcc9056; if(y % 6 === 5) c = 0xb47c48; else if((x + o) % 26 === 0) c = 0xb88450; else if(y % 6 === 0) c = mul(c, 1.06); }
    else if(typ === 'kakel'){ c = hash(x >> 3, y >> 3, 8) < .3 ? g[1] : g[0]; if(x % 8 === 7 || y % 8 === 7) c = g[2]; else if(y % 8 === 0) c = mul(c, 1.03); }
    else if(typ === 'schack'){ c = ((Math.floor(x / 10) + Math.floor(y / 8)) & 1) ? g[1] : g[0]; if(x % 10 === 9 || y % 8 === 7) c = mul(c, .93); }
    else if(typ === 'matta'){ c = g[1]; if((x + y * 2) % 6 === 0) c = g[0]; if((x * 3 + y) % 11 === 0) c = g[2]; }
    else if(typ === 'ribb'){ c = y % 5 === 4 ? 0x8c5c34 : hash(x >> 5, Math.floor(y / 5), 2) < .5 ? 0xd8a468 : 0xcc965a; if(y % 5 === 0) c = mul(c, 1.07); }
    else if(typ === 'brygga'){ c = x % 7 === 6 ? 0x7c5838 : hash(Math.floor(x / 7), y >> 5, 4) < .5 ? 0xc49468 : 0xb88860; if(x % 7 === 0) c = mul(c, 1.08); }
    else { const n = (Math.floor(x / 12) + Math.floor(y / 10)) & 1; c = n ? 0xf4ece4 : 0xfffaf2; if(x % 12 === 11 || y % 10 === 9) c = 0xdcc8b4; const v = (x * 2 + y * 3 + ((x * y) >> 5)) % 37; if(v === 0) c = 0xd8ccc4; else if(v === 1) c = 0xf0d8a0; }
    P.px(x0 + x, y0 + y, c);
  }
  // skuggan under väggen
  for(let x = 0; x < w; x++){ P.px(x0 + x, y0, 0x3a2420, .3); P.px(x0 + x, y0 + 1, 0x3a2420, .2); P.px(x0 + x, y0 + 2, 0x3a2420, .1); }
}
function vagg(P, x0, y0, w, t, lyx){
  const [l, b, m] = t.vagg, p = t.panel;
  P.rect(x0, y0, w, 3, 0x8a5a4c); P.rect(x0, y0, w, 1, 0xb07c68); P.rect(x0, y0 + 3, w, 1, 0x5c3630);
  P.rect(x0, y0 + 4, w, 14, b); P.rect(x0, y0 + 4, w, 1, m);
  for(let x = 0; x < w; x += 6) P.rect(x0 + x, y0 + 5, 2, 13, l);
  P.rect(x0, y0 + 18, w, 10, p[1]); P.rect(x0, y0 + 18, w, 1, lyx ? GU[1] : p[0]); P.rect(x0, y0 + 19, w, 1, lyx ? GU[2] : p[2]);
  for(let x = 3; x < w - 5; x += 12){ P.ram(x0 + x, y0 + 21, 9, 5, p[2]); P.rect(x0 + x, y0 + 25, 9, 1, p[0]); }
  P.rect(x0, y0 + 27, w, 1, p[3]);
}
const vimpel = (P, x0, y, w) => { for(let x = 0; x < w; x++) P.px(x0 + x, y + Math.round(Math.sin((x % 24) / 24 * Math.PI) * 2), V[2]); for(let x = 2, i = 0; x < w - 4; x += 6, i++){ const c = [0xe8604c, 0xf6d050, 0x7cc4a4, 0x5a90dc][i % 4], d = Math.round(Math.sin((x % 24) / 24 * Math.PI) * 2) + 1; P.rect(x0 + x, y + d, 4, 1, c); P.rect(x0 + x, y + d + 1, 3, 1, c); P.rect(x0 + x + 1, y + d + 2, 1, 2, c); } };
export function rumsbild(k, lyx = false, nt = 0){
  return minns('r' + k + (lyx ? 1 : 0) + nt, () => {
    const P = Pix(RB, RH), t = TEMA[k];
    if(k === 'sjo'){ golv(P, 0, 0, RB, RH, t, false); if(nt >= 1) for(const x of [2, 69]){ P.rect(x, 8, 3, 14, TR[3]); P.rect(x - 1, 3, 5, 6, GU[1]); P.rect(x, 4, 3, 4, 0xfffaf2); } if(nt >= 3) vimpel(P, 6, 5, 62); return P.canvas(); }
    vagg(P, 0, 0, RB, t, lyx); golv(P, 0, VAGG, RB, RH - VAGG - 3, t, lyx && k !== 'pool' && k !== 'bastu');
    P.rect(0, RH - 3, RB, 3, 0x8a5a4c); P.rect(0, RH - 3, RB, 1, 0xb07c68); P.rect(0, RH - 1, RB, 1, 0x5c3630);
    if(k === 'bastu') for(let y = 4; y < 27; y += 4){ P.rect(0, y, RB, 1, 0xa87440); P.rect(0, y + 1, RB, 1, 0xf0c488); }
    // finare för varje möbelsteg: vägglampor, matta, vimplar, guldlist och ett mönstrat golv
    const p = t.panel; if(nt >= 2 && k !== 'pool'){ P.rect(8, 36, 58, 60, p[1]); P.ram(8, 36, 58, 60, nt >= 4 ? GU[2] : p[3]); P.ram(10, 38, 54, 56, nt >= 4 ? GU[1] : p[0]); for(let y = 42; y < 92; y += 8) for(let x = 14 + (y >> 3) % 2 * 5; x < 62; x += 10){ P.px(x, y, p[0]); P.px(x + 1, y + 1, p[0]); P.px(x - 1, y + 1, p[0]); P.px(x, y + 2, p[0]); } if(nt >= 4) for(let y = 37; y < 96; y += 3){ P.px(7, y, GU[1]); P.px(66, y, GU[1]); } }
    if(nt >= 1) for(const x of [2, 68]){ P.rect(x, 9, 4, 5, 0xfff0a0); P.rect(x, 9, 4, 1, 0xffffff); P.rect(x + 1, 14, 2, 3, GU[2]); P.px(x + 1, 7, 0xfff4c8); P.px(x + 2, 7, 0xfff4c8); }
    if(nt >= 3) vimpel(P, 0, 4, RB); if(nt >= 4){ P.rect(0, 18, RB, 1, GU[1]); P.rect(0, 19, RB, 1, GU[2]); } if(nt >= 5) for(const [x, y] of [[3, 32], [68, 32], [3, 95], [68, 95]]){ P.rect(x, y + 1, 4, 2, GU[1]); P.rect(x + 1, y, 2, 4, GU[1]); P.px(x + 1, y + 1, GU[0]); }
    return P.canvas();
  });
}
export function receptionsbild(lyx, h){
  return minns('rec' + (lyx ? 1 : 0) + h, () => {
    const W = 184, P = Pix(W, h), t = TEMA.rec; vagg(P, 0, 0, W, t, lyx); golv(P, 0, VAGG, W, h - VAGG, t, lyx);
    // dörröppningen med matta
    P.rect(76, 0, 32, 28, 0x8a5a4c); P.rect(76, 0, 32, 1, 0xb07c68); P.rect(79, 3, 26, 25, 0xf0d4a8); P.rect(79, 3, 26, 2, 0xc89c78); P.rect(79, 3, 1, 25, 0x5c3630); P.rect(104, 3, 1, 25, 0x5c3630); P.rect(79, 25, 26, 3, 0xd8b088);
    P.rect(82, 30, 20, 9, 0xa8645a); P.ram(82, 30, 20, 9, 0x7c4640); P.ram(84, 32, 16, 5, 0xe8b8a0);
    return P.canvas();
  });
}
export function korridorbild(lyx){
  return minns('kor' + (lyx ? 1 : 0), () => { const P = Pix(30, RH); golv(P, 0, 0, 30, RH, { golv: 'tra' }, lyx); P.rect(5, 0, 20, RH, 0xc07468); P.rect(5, 0, 1, RH, 0x8c4c44); P.rect(24, 0, 1, RH, 0x8c4c44); P.rect(7, 0, 1, RH, 0xe8b8a0); P.rect(22, 0, 1, RH, 0xe8b8a0); for(let y = 6; y < RH; y += 14){ P.px(15, y, 0xe8b8a0); P.px(14, y + 1, 0xe8b8a0); P.px(16, y + 1, 0xe8b8a0); P.px(15, y + 2, 0xe8b8a0); } return P.canvas(); });
}
// tomt rum: råa plankor, murgrön på väg. Priset och låset ligger ovanpå (scen.js)
export function tomtrum(bygge, steg = 0){
  return minns('t' + (bygge ? 1 : 0) + steg, () => {
    const P = Pix(RB, RH); P.rect(0, 0, RB, VAGG, 0x9c8478); P.rect(0, 0, RB, 3, 0x7c5c50); P.rect(0, 0, RB, 1, 0x9c7c6c);
    for(let y = 4; y < 27; y += 6) for(let x = 0; x < RB; x++){ if((x + (y % 12 ? 5 : 0)) % 12 === 0) P.rect(x, y, 1, 5, 0x7c6860); P.px(x, y + 5, 0x7c6860); }
    for(let y = VAGG; y < RH; y++) for(let x = 0; x < RB; x++){ const n = hash(x >> 1, y >> 1, 7); P.px(x, y, n < .12 ? 0x9c8c7c : n > .9 ? 0xb8a898 : 0xac9c8c); }
    for(let x = 0; x < RB; x++){ P.px(x, VAGG, 0x3a2420, .35); P.px(x, VAGG + 1, 0x3a2420, .2); }
    P.rect(0, RH - 3, RB, 3, 0x7c5c50); P.rect(0, RH - 3, RB, 1, 0x9c7c6c);
    if(!bygge){ for(let x = 6; x < RB - 6; x += 6){ P.rect(x, 34, 3, 1, 0xf0e4cc); P.rect(x, RH - 9, 3, 1, 0xf0e4cc); } for(let y = 34; y < RH - 10; y += 6){ P.rect(6, y, 1, 3, 0xf0e4cc); P.rect(RB - 7, y, 1, 3, 0xf0e4cc); } }
    return P.canvas();
  });
}
// utstakad mark under huset: jordrutor med pinnar och snöre
export const tomtmark = () => minns('tomtmark', () => { const P = Pix(184, RH); for(const x0 of [6, 108]){ for(let y = 14; y < RH - 12; y++) for(let x = x0; x < x0 + 70; x++){ const n = hash(x >> 1, y >> 1, 3), k = Math.min(x - x0, x0 + 69 - x, y - 14, RH - 13 - y); if(k > 1 || n > .45) P.px(x, y, n < .14 ? 0xa87c54 : n > .9 ? 0xd8b088 : 0xc4986c); }
  for(let x = x0 + 3; x < x0 + 67; x += 5) for(const y of [12, RH - 14]) P.rect(x, y, 3, 1, 0xfff4e8); for(let y = 14; y < RH - 16; y += 5) for(const x of [x0, x0 + 69]) P.rect(x, y, 1, 3, 0xfff4e8);
  for(const [x, y] of [[x0 - 1, 9], [x0 + 68, 9], [x0 - 1, RH - 17], [x0 + 68, RH - 17]]){ P.rect(x, y, 3, 8, 0xb07840); P.rect(x, y, 1, 8, 0xe0ac70); P.rect(x, y, 3, 2, 0xe8604c); P.rect(x, y + 8, 3, 1, 0x5c3a24); } } return P.canvas(); });
export const stallning = () => minns('stallning', () => bild(70, 74, (P) => {
  for(const x of [4, 33, 62]){ P.rect(x, 4, 3, 68, TR[1]); P.rect(x, 4, 1, 68, TR[0]); P.rect(x + 2, 4, 1, 68, TR[3]); }
  for(const y of [16, 44]){ P.rect(1, y, 68, 4, TR[1]); P.rect(1, y, 68, 1, TR[0]); P.rect(1, y + 3, 68, 1, TR[3]); }
  P.linje(7, 43, 32, 20, TR[2]); P.linje(7, 42, 32, 19, TR[1]); P.linje(61, 71, 36, 48, TR[2]); P.linje(61, 70, 36, 47, TR[1]);
  P.rect(42, 36, 12, 8, ST[2]); P.rect(42, 36, 12, 1, ST[0]); P.rect(44, 34, 8, 2, 0xe88a9a); P.linje(43, 36, 48, 29, KROM[2]); P.linje(53, 36, 48, 29, KROM[2]);
  P.rect(12, 11, 9, 5, 0xe8604c); P.rect(12, 11, 9, 1, 0xff9a84); P.rect(15, 9, 3, 2, KROM[1]);
}));

// ---------- stationerna: bilden 36×44, golvlinjen (kundens fötter) på rad 40. bak = ritas före kunden, fram = efter ----------
let NT = 0;   // möbelsteget som ritas just nu (0–5, data.js MOBELNIVA)
const spegel = (P, x, y, w, h, guld) => { if(NT >= 1) for(const [a, b] of [[x - 2, y + 3], [x + w, y + 3], [x - 2, y + h - 7], [x + w, y + h - 7]]){ P.rect(a, b, 2, 2, 0xfff0a0); P.px(a, b, 0xffffff); } const f = guld ? GU : ROSA; P.rect(x, y + 2, w, h - 4, f[1]); P.rect(x + 2, y, w - 4, h, f[1]); P.rect(x + 2, y, w - 5, 1, f[0]); P.rect(x, y + 2, 1, h - 5, f[0]); P.rect(x + w - 1, y + 2, 1, h - 4, f[2]); P.rect(x + 2, y + 2, w - 4, h - 4, 0xb8dce8); P.linje(x + 3, y + h - 6, x + w - 6, y + 3, 0xe8f8fc); P.linje(x + 4, y + h - 5, x + w - 5, y + 4, 0xe8f8fc); P.rect(x + 2, y + h - 3, w - 4, 1, 0x8cb8cc); };
const stol = (P, x, y, f) => { P.rect(x + 6, y + 14, 3, 5, KROM[2]); P.rect(x + 6, y + 14, 1, 5, KROM[0]); P.ellips(x + 7, y + 19, 6, 1, KROM[1]); P.rect(x + 2, y + 20, 11, 1, KROM[2]); P.rect(x, y, 15, 13, f[1]); P.rect(x + 1, y - 1, 13, 1, f[1]); P.rect(x + 1, y, 13, 1, f[0]); P.rect(x, y, 1, 12, f[0]); P.rect(x + 14, y + 1, 1, 12, f[2]); P.rect(x, y + 12, 15, 3, f[2]);
  if(NT >= 1){ P.rect(x + 3, y - 3, 9, 4, V[0]); P.rect(x + 3, y - 3, 9, 1, 0xffffff); P.rect(x + 3, y, 9, 1, V[2]); } if(NT >= 2) for(const a of [x - 2, x + 14]){ P.rect(a, y + 6, 3, 7, f[2]); P.rect(a, y + 6, 3, 2, f[0]); }
  if(NT >= 3){ P.rect(x, y + 13, 15, 1, GU[1]); for(const [a, b] of [[4, 4], [10, 4], [7, 7]]) P.px(x + a, y + b, GU[0]); } if(NT >= 5){ P.rect(x + 5, y - 5, 5, 2, GU[1]); P.px(x + 5, y - 6, GU[0]); P.px(x + 7, y - 6, GU[0]); P.px(x + 9, y - 6, GU[0]); } };
// rum utan stol får egna saker: handdukar, badankor, ljus och guldkant
const anka = (P, x, y) => { P.rect(x, y + 2, 5, 3, GU[1]); P.rect(x + 3, y, 3, 3, GU[1]); P.px(x + 4, y + 1, 0x2a1c1e); P.px(x + 6, y + 1, 0xe8604c); P.px(x, y + 1, GU[1]); }, ljus = (P, x, y) => { P.rect(x, y, 3, 5, V[0]); P.rect(x, y + 4, 3, 1, V[2]); P.px(x + 1, y - 1, 0xf6d050); P.px(x + 1, y - 2, 0xe8604c); };
const EXTRA = {
  massage(P, t){ if(t >= 1){ P.ellips(4, 23, 1, 1, 0xffc4cc); P.px(4, 23, 0xf6d050); } if(t >= 2) ljus(P, 31, 21); if(t >= 3) P.rect(1, 32, 34, 1, GU[1]); if(t >= 5) for(let x = 5; x < 32; x += 5) P.rect(x, 34, 1, 2, GU[1]); },
  bastu(P, t){ if(t >= 1){ P.rect(27, 9, 7, 3, V[0]); P.rect(27, 9, 7, 1, 0xffffff); P.rect(29, 9, 1, 3, 0xe88a9a); } if(t >= 2){ P.rect(14, 8, 5, 4, TR[1]); P.rect(14, 8, 5, 1, TR[0]); P.linje(18, 8, 22, 4, TR[2]); } if(t >= 3){ P.rect(1, 12, 34, 1, GU[1]); P.rect(1, 26, 34, 1, GU[1]); } if(t >= 5){ P.rect(2, 20, 9, 1, GU[1]); P.rect(2, 28, 9, 1, GU[2]); } },
  pool(P, t){ if(t >= 1) anka(P, 5, 22); if(t >= 2){ P.ellips(27, 25, 4, 3, 0xe8604c); P.ellips(27, 25, 2, 1, VT[1]); P.rect(23, 25, 2, 1, V[0]); P.rect(30, 25, 2, 1, V[0]); } if(t >= 3){ P.rect(0, 12, 36, 1, GU[1]); P.rect(0, 39, 36, 1, GU[2]); } if(t >= 5) for(const x of [0, 33]){ P.rect(x, 8, 3, 4, GU[1]); P.px(x + 1, 7, GU[0]); } },
  sjo(P, t){ if(t >= 1) anka(P, 24, 19); if(t >= 2) for(const [x, y] of [[8, 24], [14, 19], [27, 25]]) P.rect(x, y, 2, 1, 0xffc4d4); if(t >= 3) for(let a = 0; a < 40; a++) P.px(18 + Math.round(Math.cos(a * .157) * 16), 23 + Math.round(Math.sin(a * .157) * 9), GU[1]); if(t >= 5) for(const x of [1, 34]) P.rect(x, 12, 1, 8, GU[1]); },
};
const STN = {
  klipp: { bak(P, g){ spegel(P, 10, 0, 16, 20, g); P.rect(4, 19, 28, 5, V[1]); P.rect(4, 19, 28, 1, V[0]); P.rect(4, 23, 28, 1, V[2]); P.rect(6, 14, 3, 5, 0x7cc4a4); P.px(7, 13, V[0]); P.rect(27, 15, 2, 4, 0xe8604c); P.rect(30, 16, 2, 3, GU[1]); stol(P, 10, 22, g ? GU : ROSA); }, sx: 18, sy: 38, px: 33 },
  tvatt: { bak(P, g){ P.rect(8, 4, 20, 11, V[0]); P.rect(8, 4, 20, 2, 0xffffff); P.rect(11, 7, 14, 6, 0xa8dce8); P.rect(11, 7, 14, 1, 0x7cb8c8); P.rect(8, 14, 20, 2, V[2]); P.rect(16, 0, 3, 5, KROM[1]); P.rect(16, 0, 7, 2, KROM[1]); P.rect(21, 2, 2, 4, 0x8cd4ec); P.rect(16, 0, 1, 5, KROM[0]); stol(P, 10, 21, g ? GU : MINT); P.rect(3, 9, 4, 7, 0xe88a9a); P.rect(4, 7, 2, 2, V[0]); }, sx: 18, sy: 38, px: 33 },
  farg: { bak(P, g){ spegel(P, 11, 1, 14, 18, g); stol(P, 10, 21, g ? GU : PAL.lila); P.rect(1, 22, 8, 12, KROM[1]); P.rect(1, 22, 8, 1, KROM[0]); P.rect(1, 28, 8, 1, KROM[2]); P.ellips(3, 20, 2, 1, 0xe88a9a); P.ellips(7, 20, 1, 1, 0x7cc4a4); P.rect(2, 25, 3, 3, 0x9874c8); P.rect(5, 25, 3, 3, GU[1]); P.px(2, 35, 0x443e3c); P.px(7, 35, 0x443e3c); }, sx: 18, sy: 38, px: 33 },
  naglar: { bak(P, g){ stol(P, 10, 17, g ? GU : ROSA); P.rect(2, 3, 32, 8, TR[1]); P.rect(2, 3, 32, 1, TR[0]); P.rect(2, 10, 32, 1, TR[3]); ['#', 0xe8604c, 0xe88a9a, 0xa874d0, 0x5a90dc, 0x7cc4a4, 0xf6d050, 0xff9a84].forEach((c, i) => { if(i){ P.rect(i * 4 + 1, 6, 2, 4, c); P.px(i * 4 + 1, 5, 0x2a1c1e); P.px(i * 4 + 2, 5, 0x2a1c1e); } }); },
    fram(P, g){ P.rect(3, 30, 30, 8, V[0]); P.rect(3, 30, 30, 1, 0xffffff); P.rect(3, 36, 30, 2, g ? GU[2] : ROSA[2]); P.rect(5, 38, 2, 5, V[2]); P.rect(29, 38, 2, 5, V[2]); P.rect(11, 31, 14, 3, 0xffc4cc); P.rect(6, 24, 1, 6, KROM[1]); P.rect(5, 22, 6, 2, KROM[1]); P.rect(6, 24, 4, 1, 0xfff0a0); P.rect(28, 27, 2, 3, 0xe8604c); P.px(28, 26, 0x2a1c1e); }, sx: 18, sy: 33, px: 31, py: 36 },
  smink: { bak(P, g){ P.rect(6, 0, 24, 21, V[0]); P.rect(6, 0, 24, 1, 0xffffff); P.rect(9, 3, 18, 15, 0xc4dce8); P.linje(11, 14, 19, 5, 0xf0fcff); P.linje(12, 15, 20, 6, 0xf0fcff); for(const [x, y] of [[7, 2], [7, 8], [7, 14], [28, 2], [28, 8], [28, 14], [13, 1], [18, 1], [23, 1]]){ P.rect(x, y, 2, 2, 0xfff0a0); P.px(x, y, 0xffffff); } P.rect(3, 20, 30, 4, g ? GU[1] : 0xa8645a); P.rect(3, 20, 30, 1, g ? GU[0] : 0xc88070); P.rect(5, 16, 2, 4, 0xe8604c); P.ellips(31, 18, 2, 1, 0xe88a9a); stol(P, 10, 22, g ? GU : [0xc87868, 0xa8645a, 0x844840]); }, sx: 18, sy: 38, px: 33 },
  massage: { bak(P, g){ P.rect(1, 27, 34, 6, g ? GU[1] : MINT[1]); P.rect(1, 27, 34, 1, g ? GU[0] : MINT[0]); P.rect(1, 32, 34, 2, g ? GU[2] : MINT[2]); P.rect(3, 34, 2, 7, TR[2]); P.rect(31, 34, 2, 7, TR[2]); P.rect(5, 38, 26, 1, TR[3]); P.rect(1, 24, 8, 4, V[0]); P.rect(1, 24, 8, 1, 0xffffff); P.rect(27, 38, 1, 1, ST[2]); }, sx: 18, sy: 34, px: 20, py: 24, ligg: true },
  bastu: { bak(P){ P.rect(1, 12, 34, 5, TR[0]); P.rect(1, 16, 34, 2, TR[2]); P.rect(1, 18, 34, 8, TR[3]); P.rect(1, 26, 34, 5, TR[0]); P.rect(1, 30, 34, 2, TR[2]); P.rect(1, 32, 34, 8, TR[3]); for(let x = 6; x < 34; x += 7){ P.rect(x, 12, 1, 5, TR[1]); P.rect(x, 26, 1, 5, TR[1]); P.rect(x, 18, 1, 8, PAL.tra[4]); P.rect(x, 32, 1, 8, PAL.tra[4]); } P.rect(2, 20, 9, 9, 0x4e4850); P.rect(2, 20, 9, 1, 0x7c7480); P.rect(4, 24, 5, 3, 0xe8705a); P.rect(5, 25, 3, 2, 0xf6d050); for(const [x, y] of [[3, 18], [6, 17], [9, 18]]){ P.ellips(x, y, 1, 1, ST[2]); P.px(x - 1, y - 1, ST[0]); } }, sx: 21, sy: 35, px: 34, py: 38 },
  hud: { bak(P, g){ P.rect(5, 6, 26, 4, V[0]); P.rect(5, 9, 26, 1, V[2]); P.ellips(9, 4, 2, 2, 0x86c04a); P.rect(14, 2, 3, 4, 0x8cd0dc); P.rect(19, 1, 4, 5, ROSA[0]); P.rect(25, 3, 3, 3, GU[1]); stol(P, 10, 20, g ? GU : [0xfffaf2, 0xf0e4cc, 0xd0bc9c]); P.rect(30, 14, 1, 24, KROM[2]); P.ellips(28, 14, 3, 2, 0xfff0a0); P.ellips(28, 13, 3, 1, KROM[0]); }, sx: 18, sy: 38, px: 4 },
  pool: { bak(P){ P.rect(0, 12, 36, 28, 0xf4ece0); P.rect(0, 12, 36, 1, 0xffffff); P.rect(0, 39, 36, 1, 0xb8c8c4); P.rect(2, 14, 32, 24, VT[2]); P.rect(2, 14, 32, 3, VT[3]); P.rect(2, 17, 32, 21, VT[1]); for(const [x, y, w] of [[5, 21, 6], [20, 19, 8], [12, 28, 7], [25, 32, 6], [6, 34, 5]]) P.rect(x, y, w, 1, VT[0]); for(const y of [15, 18]){ P.rect(28, y - 4, 1, 9, KROM[1]); P.rect(32, y - 4, 1, 9, KROM[1]); } P.rect(28, 17, 5, 1, KROM[0]); },
    fram(P){ P.rect(8, 33, 20, 5, VT[1], .8); P.rect(7, 32, 22, 1, VT[0]); P.rect(10, 35, 9, 1, 0xe8fcff); }, sx: 18, sy: 45, px: 34, py: 40 },
  bar: { bak(P, g){ stol(P, 10, 18, g ? GU : [0xf0b060, 0xd08c40, 0xa0642c]); },
    fram(P){ P.ellips(18, 33, 14, 4, V[2]); P.ellips(18, 32, 14, 4, V[0]); P.ellips(16, 31, 8, 1, 0xffffff); P.rect(17, 36, 3, 6, TR[2]); P.rect(13, 42, 11, 1, TR[3]); P.rect(9, 27, 4, 5, 0xf0a030); P.rect(9, 27, 1, 5, 0xffd070); P.linje(11, 26, 13, 23, 0xe8604c); P.ellips(23, 31, 4, 1, 0xd8e8f0); P.ellips(23, 30, 3, 1, 0xd8944c); P.px(21, 29, 0xf0c080); P.px(24, 29, 0xb07038); }, sx: 18, sy: 34, px: 33, py: 38 },
  sjo: { bak(P){ P.ellips(18, 26, 16, 10, TR[3]); P.ellips(18, 23, 16, 9, TR[1]); P.ellips(18, 23, 14, 7, VT[3]); P.ellips(18, 24, 13, 6, VT[1]); P.rect(9, 22, 5, 1, VT[0]); P.rect(21, 27, 6, 1, VT[0]); },
    fram(P){ for(let x = -16; x <= 16; x++){ const y = Math.round(Math.sqrt(1 - (x * x) / 272) * 9); P.rect(18 + x, 23 + y - 2, 1, 14, x % 6 === 0 ? TR[3] : x < -8 ? TR[0] : TR[1]); P.px(18 + x, 23 + y - 2, TR[0]); P.px(18 + x, 23 + y + 3, KROM[2]); P.px(18 + x, 23 + y + 8, KROM[2]); } P.ellips(18, 26, 9, 2, VT[1], .85); P.rect(12, 25, 4, 1, 0xe8fcff); P.rect(20, 27, 4, 1, 0xe8fcff); }, sx: 18, sy: 40, px: 34, py: 42 },
};
export const STATION = STN;
export const station = (k, del, guld, t = 0) => STN[k][del] ? minns(`s${k}.${del}.${guld ? 1 : 0}.${t}`, () => { NT = t; const b = bild(36, 46, (P) => { STN[k][del](P, guld); if(del === 'bak') EXTRA[k]?.(P, t); }); NT = 0; return b; }) : null;
// ett helt rum som bild, för kortet «före och efter»
export const rumsmini = (k, t, lyx, st) => minns(`m${k}.${t}.${lyx ? 1 : 0}.${st.join('')}`, () => { const c = document.createElement('canvas'); c.width = RB; c.height = RH; const g = c.getContext('2d'); g.drawImage(rumsbild(k, lyx, t), 0, 0); for(let i = 0; i < 4; i++) if(st[i]) for(const d of ['bak', 'fram']){ const b = station(k, d, lyx || t >= 4, t); if(b) g.drawImage(b, 1 + (i % 2) * 36, 15 + (i >> 1) * 40); } return c; });

// ---------- receptionens möbler ----------
export const disk = (lyx) => minns('disk' + (lyx ? 1 : 0), () => bild(44, 28, (P) => {
  P.rect(2, 8, 40, 18, lyx ? V[0] : ROSA[1]); P.rect(2, 8, 40, 1, lyx ? 0xffffff : ROSA[0]); for(let x = 5; x < 40; x += 9){ P.rect(x, 13, 7, 10, lyx ? V[1] : ROSA[2]); P.rect(x, 13, 7, 1, lyx ? V[2] : ROSA[3]); P.rect(x + 1, 14, 6, 9, lyx ? 0xfffaf2 : 0xf09cac); }
  P.rect(1, 4, 42, 5, lyx ? GU[1] : TR[1]); P.rect(1, 4, 42, 1, lyx ? GU[0] : TR[0]); P.rect(1, 8, 42, 1, lyx ? GU[2] : TR[3]);
  P.rect(5, 0, 9, 5, KROM[2]); P.rect(5, 0, 9, 1, KROM[0]); P.rect(6, 1, 5, 2, 0xa8e4c0); P.rect(28, 3, 7, 2, GU[2]); P.ellips(31, 2, 2, 1, GU[1]); P.px(30, 1, GU[0]); P.px(31, 0, GU[2]);
}));
export const soffa = (i) => minns('soffa' + i, () => bild(18, 22, (P) => { const f = i % 2 ? MINT : ROSA; P.rect(1, 1, 16, 12, f[1]); P.rect(2, 0, 14, 1, f[0]); P.rect(1, 1, 16, 1, f[0]); P.rect(9, 2, 1, 9, f[2]); P.rect(0, 8, 3, 10, f[1]); P.rect(0, 8, 3, 1, f[0]); P.rect(15, 8, 3, 10, f[2]); P.rect(3, 12, 12, 4, f[0]); P.rect(3, 16, 12, 3, f[2]); P.rect(1, 19, 2, 2, TR[3]); P.rect(15, 19, 2, 2, TR[3]); }));

// ---------- dekor ----------
const krukv = (P, x, y, f) => { P.rect(x, y, 8, 6, f[1]); P.rect(x, y, 8, 1, f[0]); P.rect(x + 7, y, 1, 6, f[2]); P.rect(x + 1, y + 6, 6, 1, f[2]); };
const DEK = {
  monstera: ['golv', (P) => { krukv(P, 6, 17, PAL.rod); for(const [x, y, r] of [[5, 9, 4], [14, 8, 4], [10, 4, 4], [10, 12, 4]]){ P.ellips(x, y, r, r - 1, PAL.gras[2]); P.ellips(x - 1, y - 1, r - 2, 1, PAL.gras[0]); P.linje(x - 2, y + 1, x + 2, y + 1, PAL.gras[4]); } }],
  palm: ['golv', (P) => { krukv(P, 6, 17, PAL.bla); P.rect(9, 9, 2, 8, PAL.jord[2]); for(const [x, y] of [[1, 8], [3, 3], [10, 0], [17, 3], [19, 8]]){ P.linje(10, 8, x, y, PAL.gras[2]); P.linje(10, 7, x, y - 1, PAL.gras[1]); P.linje(11, 9, x, y + 1, PAL.gras[3]); } }],
  lampa: ['golv', (P) => { P.rect(9, 8, 2, 14, KROM[2]); P.rect(5, 22, 10, 2, KROM[2]); P.rect(5, 1, 10, 8, 0xfff0c0); P.rect(4, 5, 12, 4, 0xffe8a8); P.rect(5, 1, 10, 1, 0xffffff); P.rect(4, 8, 12, 1, GU[2]); }],
  rosor: ['golv', (P) => { krukv(P, 6, 17, MINT); for(const [x, y] of [[6, 10], [10, 7], [14, 10], [8, 13], [12, 14]]){ P.rect(x, y + 2, 1, 5, PAL.gras[3]); P.ellips(x, y, 2, 2, ROSA[1]); P.px(x - 1, y - 1, ROSA[0]); P.px(x, y, ROSA[3]); } }],
  katt: ['golv', (P) => { P.ellips(10, 20, 8, 3, 0xc06478); P.ellips(10, 19, 7, 2, 0xffc4cc); P.ellips(10, 16, 5, 3, 0xf0a060); P.ellips(6, 13, 3, 3, 0xf0a060); P.px(4, 10, 0xf0a060); P.px(8, 10, 0xf0a060); P.px(5, 13, 0x2a1c1e); P.px(7, 13, 0x2a1c1e); P.rect(9, 14, 1, 4, 0xc87840); P.rect(12, 14, 1, 4, 0xc87840); P.linje(14, 17, 17, 14, 0xf0a060); }],
  fontan: ['golv', (P) => { P.ellips(10, 21, 9, 3, ST[1]); P.ellips(10, 20, 7, 2, VT[1]); P.rect(9, 10, 3, 10, ST[0]); P.ellips(10, 10, 5, 2, ST[1]); P.ellips(10, 9, 4, 1, VT[1]); P.rect(10, 4, 1, 5, VT[0]); P.px(8, 6, VT[0]); P.px(12, 6, VT[0]); P.linje(5, 11, 4, 18, VT[0]); P.linje(15, 11, 16, 18, VT[0]); }],
  guldpalm: ['golv', (P) => { krukv(P, 6, 17, V.concat(0xc8b090)); P.rect(9, 9, 2, 8, GU[3]); for(const [x, y] of [[1, 8], [3, 3], [10, 0], [17, 3], [19, 8]]){ P.linje(10, 8, x, y, GU[1]); P.linje(10, 7, x, y - 1, GU[0]); P.linje(11, 9, x, y + 1, GU[2]); } }],
  tavla: ['vagg', (P) => { P.rect(2, 2, 16, 12, TR[1]); P.rect(2, 2, 16, 1, TR[0]); P.rect(4, 4, 12, 8, 0xb8dcf0); P.rect(4, 9, 12, 3, PAL.gras[1]); P.ellips(12, 6, 1, 1, GU[1]); P.linje(4, 9, 8, 6, PAL.gras[3]); P.linje(8, 6, 11, 9, PAL.gras[3]); }],
  hjartan: ['vagg', (P) => { for(const [x, y, c] of [[5, 5, 0xe8604c], [13, 4, 0xe88a9a], [10, 10, 0xffc4cc]]){ P.rect(x - 2, y - 2, 2, 2, c); P.rect(x + 1, y - 2, 2, 2, c); P.rect(x - 2, y, 5, 1, c); P.rect(x - 1, y + 1, 3, 1, c); P.px(x, y + 2, c); P.px(x, y - 1, c); P.px(x - 2, y - 2, 0xffffff); } }],
  klocka: ['vagg', (P) => { P.ellips(10, 8, 6, 6, TR[2]); P.ellips(10, 8, 5, 5, V[0]); P.linje(10, 8, 10, 5, 0x2a1c1e); P.linje(10, 8, 12, 9, 0xe8604c); for(const [x, y] of [[10, 4], [14, 8], [10, 12], [6, 8]]) P.px(x, y, ST[2]); }],
  neon: ['vagg', (P) => { P.rect(1, 2, 18, 12, 0x4a3048); P.rect(1, 2, 18, 1, 0x6c4c68); P.linje(4, 11, 9, 4, 0xff9ab4); P.linje(9, 11, 4, 4, 0xff9ab4); P.ellips(4, 12, 1, 1, 0xffd0dc); P.ellips(9, 12, 1, 1, 0xffd0dc); P.rect(12, 5, 5, 1, 0x9cf0d4); P.rect(12, 8, 4, 1, 0x9cf0d4); P.rect(12, 11, 5, 1, 0x9cf0d4); }],
  hylla: ['vagg', (P) => { P.rect(1, 11, 18, 2, TR[1]); P.rect(1, 11, 18, 1, TR[0]); P.rect(3, 5, 3, 6, MINT[1]); P.px(4, 4, V[0]); P.rect(7, 7, 3, 4, ROSA[1]); P.rect(11, 4, 2, 7, GU[1]); P.ellips(16, 9, 2, 2, PAL.gras[2]); P.px(15, 7, PAL.gras[0]); }],
  foto: ['vagg', (P) => { P.rect(3, 1, 14, 14, GU[2]); P.rect(3, 1, 14, 1, GU[0]); P.rect(5, 3, 10, 10, 0xb4e4cc); P.ellips(10, 7, 3, 3, 0x74401f); P.rect(8, 7, 5, 4, 0xf0b890); P.px(8, 8, 0x2c2024); P.px(11, 8, 0x2c2024); P.rect(9, 10, 2, 1, 0xb05048); P.rect(6, 11, 8, 2, 0xe88a9a); P.rect(14, 11, 2, 2, 0xe8604c); P.px(15, 13, 0xe8604c); }],
  guldspegel: ['vagg', (P) => { P.ellips(10, 8, 7, 7, GU[1]); P.ellips(9, 7, 6, 6, GU[0]); P.ellips(10, 8, 5, 5, 0xb8dce8); P.linje(7, 10, 11, 5, 0xffffff); P.px(10, 0, GU[2]); }],
  // veckans teman
  tarta: ['golv', (P) => { P.rect(3, 19, 14, 4, TR[1]); P.rect(4, 14, 12, 5, V[0]); P.rect(6, 9, 8, 5, V[0]); P.rect(8, 5, 4, 4, V[0]); for(const [y, x, w] of [[14, 4, 12], [9, 6, 8], [5, 8, 4]]) for(let i = 0; i < w; i += 2) P.px(x + i, y, ROSA[1]); P.rect(9, 2, 2, 3, 0xe8604c); P.px(9, 1, 0xffffff); }],
  baage: ['golv', (P) => { for(let a = 0; a <= 20; a++){ const t = Math.PI * a / 20, x = 10 - Math.cos(t) * 8, y = 12 - Math.sin(t) * 10; P.ellips(x, y, 1, 1, a % 3 ? PAL.gras[1] : V[0]); if(a % 4 === 0) P.px(x, y, ROSA[1]); } for(let y = 12; y < 23; y++){ P.rect(1, y, 3, 1, y % 3 ? PAL.gras[2] : ROSA[0]); P.rect(17, y, 3, 1, y % 3 ? PAL.gras[2] : ROSA[0]); } }],
  duvor: ['vagg', (P) => { for(const [x, d] of [[5, 1], [14, -1]]){ P.ellips(x, 9, 3, 2, V[0]); P.ellips(x + d * 2, 6, 2, 2, V[0]); P.px(x + d * 4, 6, GU[2]); P.px(x + d * 2, 5, 0x2a1c1e); P.linje(x - d * 3, 9, x - d * 5, 7, V[2]); } P.rect(9, 4, 2, 2, 0xe8604c); }],
  parasoll: ['golv', (P) => { P.rect(9, 6, 2, 17, V[2]); for(let y = 0; y < 8; y++){ const w = 2 + y * 1.2; for(let x = -w; x <= w; x++) P.px(10 + x, 1 + y, Math.floor((x + 12) / 4) % 2 ? 0xe8604c : V[0]); } P.rect(5, 22, 10, 2, ST[1]); }],
  ananas: ['golv', (P) => { P.ellips(10, 16, 5, 6, GU[2]); for(let y = 11; y < 22; y++) for(let x = 5; x < 16; x++) if(P.get(x, y) >= 0 && (x + y) % 3 === 0) P.px(x, y, GU[1]); for(const x of [6, 8, 10, 12, 14]) P.linje(10, 10, x, 2 + Math.abs(x - 10), PAL.gras[2]); P.rect(10, 1, 1, 9, PAL.gras[1]); }],
  surf: ['vagg', (P) => { P.ellips(10, 7, 9, 4, 0x5ac0d0); P.ellips(9, 6, 7, 2, 0xa8e8f0); P.rect(2, 7, 17, 1, V[0]); P.rect(9, 3, 2, 9, 0xf0a030); }],
  gran: ['golv', (P) => { krukv(P, 6, 18, PAL.rod); for(let y = 2; y < 18; y++){ const w = ((y - 2) % 6) + (y / 4); for(let x = -w; x <= w; x++) P.px(10 + x, y, x < -w / 3 ? PAL.gras[2] : PAL.gras[4]); } for(const [x, y, c] of [[8, 8, 0xe8604c], [12, 11, GU[1]], [7, 14, GU[1]], [13, 16, 0xe88a9a], [10, 5, 0xe88a9a]]) P.rect(x, y, 2, 2, c); P.rect(9, 0, 3, 3, GU[1]); }],
  lyktor: ['golv', (P) => { for(const [x, y, h] of [[2, 11, 12], [11, 7, 16]]){ P.rect(x, y, 8, h, 0x4a3a40); P.rect(x + 1, y + 3, 6, h - 5, 0xf6d050); P.rect(x + 3, y + h - 7, 2, 4, 0xfff8ec); P.px(x + 3, y + h - 8, 0xe8604c); P.rect(x + 2, y - 2, 4, 2, 0x4a3a40); } }],
  krans: ['vagg', (P) => { for(let a = 0; a < 22; a++){ const t = a / 22 * 6.283, x = 10 + Math.cos(t) * 5, y = 7 + Math.sin(t) * 5; P.ellips(x, y, 1, 1, a % 2 ? PAL.gras[2] : PAL.gras[3]); if(a % 5 === 0) P.px(x, y, 0xe8604c); } P.rect(7, 11, 7, 2, 0xe8604c); P.px(8, 13, 0xe8604c); P.px(12, 13, 0xe8604c); }],
  korsbar: ['golv', (P) => { krukv(P, 6, 18, MINT); P.linje(10, 17, 9, 9, PAL.jord[3]); P.linje(11, 17, 10, 9, PAL.jord[2]); P.linje(9, 10, 4, 6, PAL.jord[3]); P.linje(10, 9, 15, 5, PAL.jord[3]); for(const [x, y, r] of [[4, 6, 3], [9, 3, 3], [15, 5, 3], [12, 9, 2]]){ P.ellips(x, y, r, r - 1, 0xffc4d4); P.px(x - 1, y - 1, 0xffffff); P.px(x + 1, y + 1, ROSA[1]); } }],
  tehylla: ['golv', (P) => { P.rect(2, 15, 16, 3, TR[1]); P.rect(2, 15, 16, 1, TR[0]); P.rect(3, 18, 2, 5, TR[3]); P.rect(15, 18, 2, 5, TR[3]); P.ellips(9, 11, 4, 3, MINT[1]); P.px(7, 9, MINT[0]); P.linje(13, 11, 15, 9, MINT[2]); P.px(9, 7, MINT[2]); P.rect(14, 13, 3, 2, V[0]); P.px(8, 5, V[1]); P.px(9, 4, V[1]); }],
  solfjader: ['vagg', (P) => { for(let a = 0; a <= 16; a++){ const t = Math.PI * a / 16; P.linje(10, 13, 10 - Math.cos(t) * 9, 13 - Math.sin(t) * 10, a % 2 ? ROSA[1] : ROSA[0]); } P.ellips(10, 7, 2, 1, V[0]); P.px(10, 13, GU[2]); }],
};
// möbelserierna: rummets egen huvudfärg (den vanligaste nyansen som inte är trä eller guld) byter ton, resten är orört
const FARGAT = new WeakMap(), HUVUD = {}, nyansAv = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), v = mx - mn; return [v ? (60 * (mx === r ? (g - b) / v : mx === g ? 2 + (b - r) / v : 4 + (r - g) / v) + 360) % 360 : 0, (mx + mn) / 2, v]; };
function huvud(k){ if(HUVUD[k] != null) return HUVUD[k]; const H = new Float64Array(24); for(const b of [station(k, 'bak'), rumsbild(k)]){ const p = b.getContext('2d').getImageData(0, 0, b.width, b.height).data; for(let i = 0; i < p.length; i += 4){ if(!p[i + 3]) continue; const [h, , v] = nyansAv(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255); if(v > .1 && !(h > 16 && h < 65)) H[Math.floor(h / 15)] += v * (b.width === 36 ? 3 : 1); } } let m = 0, bast = -1; for(let i = 0; i < 24; i++){ const s = H[(i + 23) % 24] + H[i] * 1.5 + H[(i + 1) % 24]; if(s > bast){ bast = s; m = i; } } return HUVUD[k] = m * 15 + 7; }
export function farga(b, nyans, k){ if(!nyans || !b) return b; const bas = huvud(k); let m = FARGAT.get(b); if(!m) FARGAT.set(b, m = {}); if(m[nyans]) return m[nyans]; const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const g = c.getContext('2d'); g.drawImage(b, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
  for(let i = 0; i < p.length; i += 4){ if(!p[i + 3]) continue; const [h, l, v] = nyansAv(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255), s = v / (1 - Math.abs(2 * l - 1) || 1), av = Math.abs((h - bas + 540) % 360 - 180); if(v < .05 || l < .28 || av > 30 || h > 17 && h < 60) continue;
    const S = Math.min(1, s * (nyans === 40 ? 1.05 : .8)), C = (1 - Math.abs(2 * l - 1)) * S, q = nyans / 60, X = C * (1 - Math.abs(q % 2 - 1)), M = l - C / 2, [a, e, f] = q < 1 ? [C, X, 0] : q < 2 ? [X, C, 0] : q < 3 ? [0, C, X] : q < 4 ? [0, X, C] : q < 5 ? [X, 0, C] : [C, 0, X]; p[i] = (a + M) * 255; p[i + 1] = (e + M) * 255; p[i + 2] = (f + M) * 255; }
  g.putImageData(d, 0, 0); return m[nyans] = c; }
// stranden: gräset blir sand
const SAND = new WeakMap(); export function sand(b){ let c = SAND.get(b); if(c) return c; c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const g = c.getContext('2d'); g.drawImage(b, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), p = d.data; for(let i = 0; i < p.length; i += 4){ const [h, l] = nyansAv(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255); if(p[i + 3] && h > 62 && h < 150){ const q = Math.min(1, .62 + l * .55); p[i] = 250 * q; p[i + 1] = 222 * q; p[i + 2] = 168 * q; } } g.putImageData(d, 0, 0); SAND.set(b, c); return c; }
export const DEKORTYP = (k) => DEK[k]?.[0];
export const dekor = (k) => minns('d' + k, () => bild(22, 26, (P) => { const Q = Pix(20, 24); DEK[k][1](Q); for(let y = 0; y < 24; y++) for(let x = 0; x < 20; x++){ const c = Q.get(x, y); if(c >= 0) P.px(x + 1, y + 1, c); } }));

// ---------- gatan och sjön ----------
export function gata(w, h){
  return minns('gata' + w + '.' + h, () => {
    const P = Pix(w, h);
    for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const ny = h - y;
      let c; if(ny > 48){ const n = hash(x >> 1, y >> 1, 5); c = n < .1 ? 0x67a63e : n > .92 ? 0xa8d65a : 0x86c04a; }
      else { const r = Math.floor(ny / 9), o = (r % 2) * 7; c = hash(Math.floor((x + o) / 14), r, 6) < .4 ? 0xe4d0b8 : 0xdcc6ac; if((x + o) % 14 === 0 || ny % 9 === 0) c = 0xc0a88c; }
      if(ny > 45 && ny <= 48) c = ny === 48 ? 0xf0e4cc : 0xb0a088; P.px(x, y, c); }
    for(let i = 0; i < w / 9; i++){ const x = Math.floor(hash(i, 2, 1) * w), y = Math.floor(hash(i, 3, 1) * (h - 52)); P.px(x, y, 0xfff8ec); P.px(x + 1, y, 0xf6d050); P.px(x, y + 1, 0xe88a9a); }
    for(let x = 0; x < w; x += 24){ const m = x > w / 2 - 26 && x < w / 2 + 4; if(m) continue; P.rect(x + 3, h - 8, 18, 6, TR[1]); P.rect(x + 3, h - 8, 18, 1, TR[0]); P.rect(x + 3, h - 3, 18, 1, TR[3]); for(let i = 0; i < 5; i++){ P.ellips(x + 5 + i * 3.6, h - 10 - (i % 2), 2, 2, PAL.gras[2]); P.px(x + 5 + i * 3.6, h - 11 - (i % 2), i % 2 ? 0xe8604c : 0xffc4cc); } }
    return P.canvas();
  });
}
export function gron(w, h, sjo){      // marken runt och nedanför salongen; sjo = vattnet tar över
  return minns('gron' + w + '.' + h + sjo, () => { const P = Pix(w, h);
    for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const n = hash(x >> 1, y >> 1, 9), s = sjo ? y - 34 - Math.sin(x * .12) * 3 : -9;
      let c = n < .1 ? 0x67a63e : n > .92 ? 0xa8d65a : 0x86c04a; if(s > -4) c = 0xf2dca0; if(s > 0) c = 0xa8e4f0; if(s > 2) c = (Math.floor(y / 3) * 7 + Math.floor(x / 5)) % 19 === 0 ? VT[0] : s > 26 ? VT[2] : VT[1]; P.px(x, y, c); }
    return P.canvas(); });
}
