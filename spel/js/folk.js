// Folket i salongen: kunder, personal och spegelporträtt, ritade i kod med kit.js (Drömgården-stilen, 1 bildpunkt = 2×2).
// Kunderna kommer in rufsiga och går ut med den frisyr de fick, så varje frisyr finns i liten och stor storlek.
const { Pix, PAL, mix, mul } = window.ARK;

// frisyrerna: nyckel = plats i listan. 0 är den rufsiga som alla kommer in med.
export const FRISYRER = ['rufs', 'page', 'svall', 'hastsvans', 'knut', 'moln', 'kort', 'lockar', 'flator', 'snedlugg', 'vagor'];
export const HARF = [
  [0x9a5c34, 0x74401f, 0x4e2a16], [0x54464a, 0x382c34, 0x241c24], [0xf6d884, 0xdcae52, 0xaa7a34], [0xea8450, 0xc25a32, 0x8a3a24],
  [0xf8a8bc, 0xe27894, 0xaa4c70], [0x9ce0c4, 0x62b698, 0x3c8478], [0xc8a4ea, 0x9874c8, 0x684c98], [0xe4dcd4, 0xbcb0ac, 0x8c8084],
];
const KLADER = [[0xe88a9a, 0x3d6cb8], [0x7cc4a4, 0x74482c], [0xf6d050, 0x5a4a7c], [0x5a90dc, 0x645e58], [0xe8604c, 0x364e68], [0xa874d0, 0x4e6e86], [0xfff0dc, 0x7a4ca8], [0xf0a060, 0x4c8a36]];
// dina kläder: [tröja, byxor, förkläde (0 = inget), snitt]
const DUKL = [[0xf6d050, 0x3d6cb8, 0xa8645a], [0xfff0dc, 0x5a4a7c, 0x7cc4a4], [0xfff8ec, 0x364e68, 0, 'sjoman'], [0xe88a9a, 0xe88a9a, 0, 'klanning'], [0x9874c8, 0x9874c8, 0, 'kimono'], [0xf6d050, 0x3a2c44, 0, 'kavaj']];
const SKO = [0xa87858, 0x74483a, 0x4a2c2a], VIT = 0xfff8ec, OGA = 0x2c2024, KIND = 0xf09a90;
const CACHE = new Map();
const minns = (k, f) => { let v = CACHE.get(k); if(!v){ v = f(); if(CACHE.size > 1400) CACHE.clear(); CACHE.set(k, v); } return v; };

const rad = (P, y, x0, x1, c) => { for(let x = x0; x <= x1; x++) P.px(x, y, c); };
// håret som hänger bakom kroppen (ritas först), framifrån
function harBak(P, s, h, d){
  const [l, b, m] = h;
  if(s === 1) for(let y = 7; y < 17; y++) rad(P, y, 3, 18, y > 14 ? m : b);
  if(s === 2) for(let y = 7; y < 23; y++) rad(P, y, y < 20 ? 3 : 4, y < 20 ? 18 : 17, y > 19 ? m : b);
  if(s === 5){ P.ellips(10.5, 8, 9, 8, m); P.ellips(10.5, 7, 9, 7, b); P.ellips(8, 4, 4, 2, l); }
  if(s === 7) for(const [x, y] of [[4, 9], [3, 12], [4, 15], [17, 9], [18, 12], [17, 15]]){ P.ellips(x, y, 2, 2, b); P.px(x - 1, y - 1, l); P.px(x + 1, y + 1, m); }
  if(s === 10) for(let y = 7; y < 21; y++){ const o = (y >> 1) % 2; rad(P, y, 3 + o, 18 - o, y > 18 ? m : b); }
  if(s === 3){ const x = d ? 9 : 14; P.ellips(x + 1, 3, 3, 3, b); P.px(x, 1, l); if(d) for(let y = 6; y < 19; y++) rad(P, y, 9, 12, y % 3 ? b : m); }
  if(s === 4){ P.ellips(10.5, 3, 3, 3, b); P.px(9, 1, l); P.px(10, 1, l); P.px(12, 4, m); }
}
function harFram(P, s, h){
  const [l, b, m] = h;
  rad(P, 4, 7, 14, b); rad(P, 5, 6, 15, b); rad(P, 6, 5, 16, b); rad(P, 7, 5, 16, b); rad(P, 5, 7, 11, l); rad(P, 6, 6, 8, l);
  const sida = (n) => { for(let y = 8; y <= n; y++){ P.px(5, y, b); P.px(16, y, m); } };
  if(s === 0){ sida(10); for(const [x, y] of [[6, 3], [9, 2], [9, 3], [12, 3], [15, 3], [4, 6], [17, 5], [17, 8], [4, 9]]) P.px(x, y, b); for(const x of [6, 7, 10, 13, 15]) P.px(x, 8, b); P.px(7, 9, m); P.px(14, 9, m); P.px(11, 9, b); }
  if(s === 1){ rad(P, 8, 5, 16, b); rad(P, 9, 6, 15, m); for(let y = 8; y < 16; y++){ P.px(4, y, b); P.px(5, y, b); P.px(16, y, m); P.px(17, y, m); } P.px(4, 10, l); }
  if(s === 2){ sida(15); rad(P, 8, 5, 8, b); rad(P, 8, 13, 16, b); P.px(6, 9, b); P.px(15, 9, m); P.px(4, 11, l); P.px(4, 12, l); }
  if(s === 3 || s === 4){ sida(8); rad(P, 8, 6, 7, b); rad(P, 8, 14, 15, m); }
  if(s === 5){ rad(P, 4, 5, 16, b); rad(P, 8, 5, 16, m); sida(10); }
  if(s === 6){ sida(9); rad(P, 3, 7, 13, b); rad(P, 3, 8, 10, l); rad(P, 8, 11, 15, b); P.px(15, 9, m); }
  if(s === 7){ sida(10); for(const x of [6, 9, 12, 15]){ P.px(x, 3, b); P.px(x, 8, b); P.px(x + 1, 8, m); } P.px(7, 3, l); }
  if(s === 8){ sida(9); rad(P, 8, 6, 8, b); rad(P, 8, 13, 15, b); for(let y = 13; y < 23; y++){ const c = y % 3 === 0 ? m : y % 3 === 1 ? l : b; rad(P, y, 3, 5, c); rad(P, y, 16, 18, c); } rad(P, 22, 3, 5, 0xe8604c); rad(P, 22, 16, 18, 0xe8604c); }
  if(s === 9){ sida(11); rad(P, 8, 5, 12, b); rad(P, 9, 5, 9, b); rad(P, 10, 5, 7, m); P.px(8, 8, l); P.px(9, 7, l); P.px(4, 8, b); P.px(4, 11, m); }
  if(s === 10){ sida(16); rad(P, 8, 5, 7, b); rad(P, 8, 11, 16, b); P.px(6, 9, b); P.px(14, 9, m); P.px(4, 10, l); P.px(4, 14, l); }
}
const harSido = (P, s, h) => {      // profil, ansiktet åt vänster
  const [l, b, m] = h;
  if(s === 5){ P.ellips(12, 7, 7, 7, b); P.ellips(10, 3, 3, 1, l); for(let y = 8; y < 14; y++) rad(P, y, 5, 9, -1); return; }
  rad(P, 4, 7, 14, b); rad(P, 5, 6, 15, b); rad(P, 6, 6, 16, b); rad(P, 7, 6, 16, b); rad(P, 5, 8, 11, l);
  for(let y = 8; y < 13; y++) rad(P, y, 12, 16, y > 11 ? m : b); rad(P, 8, 6, 8, b); P.px(15, 13, m);
  if(s === 0){ for(const [x, y] of [[7, 3], [11, 3], [14, 3], [17, 7], [17, 10], [16, 13]]) P.px(x, y, b); }
  if(s === 1) for(let y = 8; y < 16; y++) rad(P, y, 10, 17, y > 14 ? m : b);
  if(s === 2 || s === 10) for(let y = 8; y < (s === 2 ? 22 : 20); y++) rad(P, y, 12 + (s === 10 ? (y >> 1) % 2 : 0), 17, y > 18 ? m : b);
  if(s === 3){ P.ellips(18, 6, 2, 2, b); for(let y = 7; y < 16; y++) rad(P, y, 18, 20, y % 3 ? b : m); }
  if(s === 4){ P.ellips(15, 3, 3, 2, b); P.px(14, 2, l); }
  if(s === 7) for(const [x, y] of [[13, 13], [16, 11], [16, 15], [13, 16]]){ P.ellips(x, y, 2, 2, b); P.px(x - 1, y - 1, l); }
  if(s === 8) for(let y = 13; y < 23; y++) rad(P, y, 13, 15, y % 3 === 0 ? m : y % 3 === 1 ? l : b);
  if(s === 9) { rad(P, 8, 6, 11, b); rad(P, 9, 6, 8, b); }
};

// ---------- toner efter formen: ljus kant uppe till vänster, skugga nere till höger, slingor i håret och veck i tyget ----------
const blank = (h) => mix(h[0], 0xfff4dc, .42), djup = (h) => mul(mix(h[2], 0x3a1c30, .18), .86);
function harTon(Q, h, y1 = 33){
  const s = Q.d.slice(), w = Q.w, H = new Set(h), ar = (x, y) => x >= 0 && y >= 0 && x < w && y < Q.h && H.has(s[y * w + x]), L = blank(h), D = djup(h);
  for(let x = 0; x < w; x++){ let topp = -1; for(let y = 0; y < y1; y++){ if(!ar(x, y)){ topp = -1; continue; } if(topp < 0) topp = y; const n = y - topp, hoger = !ar(x + 1, y), under = !ar(x, y + 1), vanster = !ar(x - 1, y), i = y * w + x; let c = h[1];
    if((x * 2 + (y >> 2)) % 5 === 0 && n > 2) c = h[2]; if((x * 2 + (y >> 2)) % 5 === 2 && n > 3 && x < 12) c = h[0];
    if(n === 0 && x < 14) c = h[0]; if(vanster && x < 11 && !hoger) c = h[0]; if(n === 2 && x > 6 && x < 12) c = L; if(n === 1 && x > 7 && x < 14) c = h[0];
    if(hoger && !vanster) c = h[2]; if(under && n > 0) c = hoger ? D : h[2]; Q.d[i] = c; } }
}
function tygTon(Q, T, y0 = 16){
  const s = Q.d.slice(), w = Q.w, ar = (x, y) => y >= 0 && y < Q.h && x >= 0 && x < w && s[y * w + x] === T, L = mix(mul(T, 1.1), 0xfff0d0, .22), M = mix(mul(T, .82), 0x5a2850, .1), D = mix(mul(T, .68), 0x4a2048, .14);
  for(let y = y0; y < Q.h; y++) for(let x = 0; x < w; x++){ if(!ar(x, y)) continue; const i = y * w + x, h = !ar(x + 1, y), v = !ar(x - 1, y), u = !ar(x, y + 1), o = !ar(x, y - 1); let c = T; if((x === 9 && y > 19) || (x === 13 && y > 18 && y < 22)) c = M; if(o && x < 13) c = L; if(v && x < 10) c = L; if(h) c = M; if(u) c = h ? D : M; Q.d[i] = c; }
}
// luggens skugga i pannan, hakans skugga på halsen och ljuset på kinden
function hyTon(Q, h, hy){ const [sl, sb, sm] = hy, w = Q.w, H = new Set([...h, blank(h), djup(h)]), s = Q.d.slice(); for(let y = 7; y < 15; y++) for(let x = 5; x < 17; x++){ const c = s[y * w + x]; if(c !== sb && c !== sl) continue; if(H.has(s[(y - 1) * w + x])) Q.d[y * w + x] = mix(sb, sm, .75); else if(x > 14) Q.d[y * w + x] = mix(sb, sm, .5); } }

// temats huvudbonader för kunderna: 1 blomkrans, 2 solhatt, 3 vintermössa, 4 körsbärskvist
function hatt(Q, n){ if(!n) return; if(n === 1){ Q.rect(5, 5, 12, 1, 0x62a04a); for(const [x, c] of [[5, 0xffc4cc], [8, 0xffffff], [11, 0xffc4cc], [14, 0xfff0a0]]) Q.rect(x, 4, 2, 2, c); } if(n === 2){ Q.rect(7, 2, 8, 3, 0xf6d884); Q.rect(3, 5, 16, 2, 0xf6d884); Q.rect(3, 6, 16, 1, 0xdcae52); Q.rect(7, 4, 8, 1, 0xe8604c); } if(n === 3){ Q.rect(6, 3, 10, 3, 0xe8604c); Q.rect(5, 6, 12, 2, 0xfff8ec); Q.rect(5, 7, 12, 1, 0xd8c8ac); Q.rect(10, 1, 3, 2, 0xffffff); Q.rect(7, 3, 2, 2, 0xff9a84); } if(n === 4){ for(const [x, y] of [[13, 4], [15, 6], [16, 8]]){ Q.rect(x, y, 2, 2, 0xffc4cc); Q.px(x, y, 0xffffff); } Q.px(12, 5, 0x74482c); } }

// o: { hy hudton, fr frisyr, hf hårfärg, kl klädset, roll: null|'personal'|'du'|'vip'|'rock' }, rikt 0 fram 1 bak 2 vänster 3 höger,
// steg 0–3 (gång), pose: null | 'sitt' | 'jobb' | 'jubel' | 'bad' | 'mask' | 'skum' | 'folie' | 'handduk'
export function person(o, rikt = 0, steg = 0, pose = null, blink = false){
  return minns(`p${o.hy}.${o.fr}.${o.hf}.${o.kl}.${o.roll || ''}${o.kd || 0}${o.ha || 0}.${rikt}.${steg}.${pose || ''}.${blink ? 1 : 0}`, () => {
    const P = Pix(24, 33), h = HARF[o.hf], [sl, sb, sm] = PAL.hud[o.hy], roll = o.roll;
    let [trj, byx] = KLADER[o.kl % KLADER.length];
    if(roll === 'personal'){ trj = o.kl % 2 ? 0x7cc4a4 : 0xe88a9a; byx = 0x5a4048; }
    const D = roll === 'du' ? DUKL[o.kd || 0] : null; if(D){ trj = D[0]; byx = D[1]; }
    if(roll === 'brud'){ trj = 0xfff8ec; byx = 0xfff8ec; } if(roll === 'stjarna'){ trj = 0xd8a030; byx = 0x3a2c44; } if(roll === 'barn'){ trj = 0x5a90dc; byx = 0xe8604c; } if(roll === 'regn'){ trj = 0xf6d050; byx = 0x364e68; }
    const kj = roll === 'brud' || D?.[3] === 'klanning' || D?.[3] === 'kimono';
    if(roll === 'vip'){ trj = 0x7a4ca8; byx = 0x3a2c44; }
    if(roll === 'bygg'){ trj = 0xf0a030; byx = 0x3d6cb8; }
    const rock = roll === 'rock', sl2 = mul(trj, 1.14), sk = mul(trj, .78), Y = 3;   // Y = utrymme för knut och moln
    const Q = Pix(24, 33);                                      // ritas i Q (utan Y), flyttas ner
    const sida = rikt > 1, bad = pose === 'bad', sitt = pose === 'sitt' || pose === 'mask' || pose === 'skum' || pose === 'folie' || pose === 'kappa' || pose === 'glad' || pose === 'las';
    if(!sida){
      if(rikt === 0) harBak(Q, o.fr, h, false);
      if(!bad){
        // ben
        const a = steg === 1 ? 1 : 0, c = steg === 3 ? 1 : 0;
        const ben = rock || pose === 'handduk' ? sb : byx;
        if(sitt){ Q.rect(7, 23, 4, 4, ben); Q.rect(12, 23, 4, 4, ben); Q.rect(7, 23, 9, 1, mix(mul(ben, 1.12), 0xfff0d0, .2)); Q.rect(10, 24, 1, 3, mul(ben, .74)); Q.rect(15, 24, 1, 3, mul(ben, .74)); for(const x of [7, 12]){ Q.rect(x, 26, 3, 1, SKO[1]); Q.px(x, 26, SKO[0]); Q.rect(x, 27, 3, 1, SKO[2]); } }
        else { const bl = mix(mul(ben, 1.12), 0xfff0d0, .16), bm = mix(mul(ben, .74), 0x4a2048, .12); Q.rect(7, 22, 8, 2, ben); for(const [x, k] of [[7, a], [12, c]]){ Q.rect(x, 23, 3, 6 - k, ben); Q.rect(x, 23, 1, 5 - k, bl); Q.rect(x + 2, 23, 1, 5 - k, bm); if(!rock && !k) Q.px(x + 1, 25, bl); Q.rect(x, 27 - k, 3, 1, bm); } Q.rect(10, 23, 2, 1, bm); for(const [x, k] of [[6, a], [12, c]]){ const S = rock ? [0xffffff, VIT, 0xd8c8ac] : SKO; Q.rect(x, 28 - k, 4, 1, S[1]); Q.px(x + 1, 28 - k, S[0]); Q.rect(x, 29 - k, 4, 1, S[2]); } }
        // bål
        const T = rock ? VIT : pose === 'handduk' ? 0xf0e4cc : trj, TL = rock ? 0xffffff : mul(T, 1.12), TM = mul(T, .8);
        Q.rect(7, 16, 8, 1, T); Q.rect(6, 17, 10, 6, T); tygTon(Q, T); Q.rect(8, 16, 6, 1, mix(TM, 0x5a2850, .1)); if(rikt === 0 && !rock && pose !== 'handduk' && !roll){ const kr = [VIT, mix(T, 0xfff4dc, .5), mul(T, .7)][o.kl % 3]; Q.px(9, 17, kr); Q.px(12, 17, kr); Q.px(8, 16, kr); Q.px(13, 16, kr); if(o.kl % 4 === 1) for(const [x, y] of [[7, 19], [10, 20], [13, 19], [8, 21], [12, 21]]) Q.px(x, y, mix(T, 0xfff8ec, .6)); if(o.kl % 4 === 2){ Q.rect(6, 20, 10, 1, mix(T, 0xfff8ec, .6)); } if(o.kl % 4 === 3){ Q.rect(10, 17, 2, 1, sb); Q.px(11, 19, VIT); Q.px(11, 21, VIT); } }
        if(rock){ Q.rect(6, 22, 10, 4, T); Q.rect(15, 22, 1, 4, TM); Q.rect(6, 20, 10, 1, 0xe88a9a); Q.px(9, 17, sm); Q.px(12, 17, sm); Q.px(10, 18, sm); Q.px(11, 18, sm); }
        if(kj && !sitt){ Q.rect(5, 22, 12, 3, T); Q.rect(4, 25, 14, 3, T); Q.rect(4, 25, 1, 3, TL); Q.rect(17, 25, 1, 3, TM); Q.rect(4, 27, 14, 1, TM); } if(kj && sitt){ Q.rect(5, 22, 12, 4, T); Q.rect(5, 25, 12, 1, TM); }
        if(D?.[3] === 'sjoman'){ for(const y of [18, 20, 22]) Q.rect(6, y, 10, 1, 0x3d6cb8); if(rikt === 0){ Q.px(10, 17, 0xe8604c); Q.px(11, 17, 0xe8604c); Q.px(10, 18, 0xe8604c); } } if(D?.[3] === 'klanning') for(const [x, y] of [[7, 18], [12, 19], [9, 21], [14, 23], [6, 24], [11, 25]]){ Q.px(x, y, 0xfff0a0); Q.px(x + 1, y, 0xffffff); } if(D?.[3] === 'kimono'){ Q.rect(6, 20, 10, 2, 0xf6d050); Q.linje(8, 17, 11, 19, 0xfff8ec); Q.linje(13, 17, 11, 19, 0xfff8ec); for(const [x, y] of [[6, 24], [13, 24], [9, 26]]) Q.px(x, y, 0xffc4cc); } if(D?.[3] === 'kavaj' && rikt === 0){ Q.rect(10, 17, 2, 5, 0x3a2c44); Q.px(9, 17, 0xfff0a0); Q.px(12, 17, 0xfff0a0); Q.px(9, 20, 0xc48a28); Q.px(12, 20, 0xc48a28); }
        if(roll === 'stjarna') for(const [x, y] of [[7, 18], [10, 20], [13, 18], [8, 22], [14, 21]]) Q.px(x, y, 0xfff0a0); if(roll === 'regn'){ Q.rect(10, 17, 1, 6, 0xc48a28); Q.px(9, 19, 0xfff8ec); Q.px(9, 21, 0xfff8ec); Q.rect(6, 22, 10, 2, T); }
        if(roll === 'personal' && rikt === 0){ Q.rect(8, 18, 6, 8, VIT); Q.rect(8, 25, 6, 1, 0xd8c8ac); Q.px(8, 17, VIT); Q.px(13, 17, VIT); Q.rect(9, 21, 4, 2, 0xf0e4cc); Q.px(11, 20, trj); }
        if(D?.[2] && rikt === 0){ const f = D[2]; Q.rect(7, 19, 8, 7, f); Q.rect(7, 25, 8, 1, mul(f, .74)); Q.px(8, 18, f); Q.px(13, 18, f); Q.rect(9, 21, 4, 2, mul(f, 1.2)); Q.px(10, 20, 0xe0e0e8); }
        if(roll === 'vip' && rikt === 0){ Q.rect(10, 17, 2, 5, VIT); Q.px(10, 17, 0xf6d050); Q.px(11, 17, 0xf6d050); Q.px(8, 19, 0xf6d050); }
        // armar
        const ar = rock ? VIT : pose === 'handduk' ? sb : trj, am = rock ? 0xd8c8ac : pose === 'handduk' ? sm : sk;
        if(pose === 'jubel'){ Q.rect(4, 11, 2, 7, ar); Q.rect(16, 11, 2, 7, am); Q.rect(4, 9, 2, 2, sb); Q.rect(16, 9, 2, 2, sb); }
        else if(pose === 'vinka'){ const u = steg % 2; Q.rect(4, 17, 2, 5, ar); Q.rect(4, 22, 2, 2, sb); Q.rect(16, 13, 2, 6, am); Q.rect(16 + u, 9, 2, 4, am); Q.rect(16 + u * 2, 7, 2, 2, sb); }
        else if(pose === 'jobb'){ const u = steg % 2; Q.rect(4, 17, 2, 4, ar); Q.rect(3, 15 - u, 2, 4, ar); Q.rect(2, 13 - u, 2, 2, sb); Q.rect(16, 17, 2, 3, am); Q.rect(17, 15 + u, 2, 3, am); Q.rect(17, 13 + u, 2, 2, sb); }
        else { const u = steg === 1 ? 1 : 0, w = steg === 3 ? 1 : 0; const al = mix(mul(ar, 1.1), 0xfff0d0, .22); Q.rect(4, 18, 2, 4 - u, ar); Q.px(5, 17, ar); Q.rect(4, 18, 1, 3 - u, al); Q.rect(16, 18, 2, 4 - w, am); Q.px(16, 17, ar); Q.rect(4, 21 - u, 2, 1, mul(ar, .74)); Q.rect(16, 21 - w, 2, 1, mul(ar, .62)); Q.rect(4, 22 - u, 2, 2, sb); Q.px(4, 22 - u, sl); Q.rect(16, 22 - w, 2, 2, sb); Q.px(17, 23 - w, sm); }
        // kappan hos frisören, och tidningen i soffan
        if(pose === 'kappa'){ Q.rect(6, 16, 10, 2, 0xb4e4cc); Q.rect(4, 18, 14, 3, 0x7cc4a4); Q.rect(3, 21, 16, 5, 0x7cc4a4); Q.rect(4, 18, 1, 7, 0xb4e4cc); Q.rect(18, 21, 1, 5, 0x549c84); Q.rect(3, 25, 16, 1, 0x549c84); Q.rect(8, 16, 6, 1, 0xffffff); for(const [x, y] of [[8, 20], [13, 21], [10, 23], [6, 23], [15, 24]]) Q.px(x, y, 0xd8f4e4); }
        if(pose === 'las'){ Q.rect(5, 18, 6, 7, 0xe88a9a); Q.rect(11, 18, 6, 7, 0xf8b0b8); Q.rect(10, 18, 1, 7, 0xc06478); Q.rect(6, 19, 3, 2, 0xfff8ec); Q.rect(12, 20, 4, 1, 0xfff8ec); Q.rect(12, 22, 3, 1, 0xfff8ec); Q.rect(4, 21, 1, 2, sb); Q.rect(17, 21, 1, 2, sb); }
      } else { Q.rect(5, 16, 12, 3, sb); Q.rect(5, 16, 3, 1, sl); }
      // huvud
      Q.rect(7, 6, 8, 11, sb); Q.rect(5, 8, 12, 6, sb); Q.rect(6, 7, 10, 9, sb); Q.rect(6, 9, 2, 4, sl); Q.rect(14, 14, 2, 1, sm); Q.rect(8, 16, 6, 1, sm);
      if(rikt === 0){
        if(blink || pose === 'mask'){ Q.rect(7, 12, 2, 1, OGA); Q.rect(13, 12, 2, 1, OGA); }
        else { for(const x of [7, 13]){ Q.rect(x, 11, 2, 3, OGA); Q.px(x, 11, 0xffffff); Q.px(x + 1, 13, 0x7c5a64); } }
        Q.rect(5, 14, 2, 1, mix(sb, KIND, .75)); Q.rect(15, 14, 2, 1, mix(sb, KIND, .75)); Q.px(10, 13, mix(sb, sm, .6)); Q.px(11, 13, mix(sb, sm, .3)); Q.px(10, 14, 0xb05048); Q.px(11, 14, 0xb05048); if(pose === 'jubel'){ Q.rect(10, 14, 2, 2, 0x8c2636); } if(pose === 'glad' || pose === 'vinka'){ Q.rect(9, 14, 4, 1, 0x8c2636); Q.rect(10, 15, 2, 1, 0x8c2636); Q.rect(5, 12, 2, 2, KIND); Q.rect(15, 12, 2, 2, KIND); }
        harFram(Q, o.fr, h); harTon(Q, h); hyTon(Q, h, PAL.hud[o.hy]);
        if(roll === 'bygg'){ Q.rect(6, 3, 10, 4, 0xf6d050); Q.rect(7, 2, 8, 1, 0xf6d050); Q.rect(6, 3, 3, 2, 0xfff0a0); Q.rect(5, 7, 12, 1, 0xd8a030); Q.rect(6, 19, 10, 1, 0xfff0a0); }
        if(roll === 'brud'){ Q.rect(6, 4, 10, 1, 0xffffff); for(const x of [7, 10, 13]){ Q.px(x, 3, 0xffc4cc); Q.px(x + 1, 3, 0xfff0a0); } for(let y = 5; y < 20; y++){ Q.px(3, y, 0xffffff); Q.px(18, y, 0xe8e0ec); } } if(roll === 'stjarna'){ Q.rect(6, 10, 4, 3, 0x2c2024); Q.rect(12, 10, 4, 3, 0x2c2024); Q.rect(10, 10, 2, 1, 0x2c2024); Q.px(7, 10, 0x9ab4d8); Q.px(13, 10, 0x9ab4d8); } if(roll === 'regn'){ Q.rect(5, 4, 12, 4, 0xf6d050); Q.rect(6, 3, 10, 1, 0xfff0a0); Q.rect(4, 7, 14, 1, 0xd8a030); } hatt(Q, o.ha);
        if(roll === 'du'){ Q.px(15, 6, 0xe8604c); Q.px(16, 5, 0xe8604c); Q.px(16, 7, 0xe8604c); Q.px(17, 6, 0xffc0b0); }
        if(pose === 'mask'){ Q.rect(6, 9, 10, 7, 0x9ad0a0); Q.rect(6, 9, 3, 2, 0xbce8bc); Q.rect(7, 11, 3, 2, 0xd8f0a8); Q.rect(12, 11, 3, 2, 0xd8f0a8); Q.px(8, 11, 0x86c04a); Q.px(13, 11, 0x86c04a); Q.rect(10, 14, 2, 1, 0xb05048); Q.rect(5, 5, 12, 3, VIT); Q.rect(6, 4, 10, 1, VIT); Q.rect(5, 7, 12, 1, 0xd8c8ac); }
        if(pose === 'skum'){ for(const [x, y, r] of [[7, 5, 2], [11, 3, 3], [15, 5, 2], [5, 7, 1], [16, 8, 1]]){ Q.ellips(x, y, r, r, 0xf4fcff); Q.px(x + 1, y + r, 0xb8dcec); } Q.px(10, 2, 0xffffff); }
        if(pose === 'folie'){ for(const [x, y] of [[4, 6], [7, 3], [11, 2], [15, 4], [16, 8]]){ Q.rect(x, y, 3, 4, 0xd0dce4); Q.rect(x, y, 1, 4, 0xffffff); Q.rect(x + 2, y + 1, 1, 3, 0x8ca0b0); } }
        if(pose === 'handduk' || (bad && o.fr !== 4)){ Q.rect(6, 4, 10, 4, VIT); Q.rect(8, 3, 6, 1, VIT); Q.rect(6, 7, 10, 1, 0xd8c8ac); Q.px(8, 4, 0xffffff); Q.rect(12, 4, 2, 3, 0xf0e4cc); }
      } else {
        harBak(Q, o.fr, h, true); const [l, b, m] = h;
        rad(Q, 4, 7, 14, b); for(let y = 5; y < 13; y++) rad(Q, y, y < 7 ? 6 : 5, y < 7 ? 15 : 16, b); rad(Q, 13, 6, 15, m); rad(Q, 5, 7, 11, l); rad(Q, 6, 6, 9, l);
        if(o.fr === 3) for(let y = 5; y < 19; y++) rad(Q, y, 9, 12, y % 3 ? b : m);
        harTon(Q, h, o.fr === 8 ? 13 : 33); if(o.fr === 8){ for(let y = 13; y < 23; y++){ const c = [m, l, b][y % 3]; rad(Q, y, 5, 7, c); rad(Q, y, 14, 16, c); Q.px(7, y, m); Q.px(16, y, m); } Q.rect(5, 22, 3, 1, 0xe8604c); Q.rect(14, 22, 3, 1, 0xe8604c); } if(o.fr === 3) Q.rect(9, 5, 4, 1, 0xe88a9a);
      }
    } else {
      const u = steg === 1 ? 1 : steg === 3 ? -1 : 0, ben = rock ? sb : byx;
      Q.rect(9 + u * 2, 22, 3, 6, mul(ben, .82)); Q.rect(9 - u * 2, 22, 3, 7, ben); Q.rect(9 - u * 2, 23, 1, 5, mix(mul(ben, 1.12), 0xfff0d0, .16)); Q.rect(11 - u * 2, 23, 1, 5, mul(ben, .76)); Q.rect(8 + u * 2, 27, 4, 1, SKO[2]); Q.rect(8 + u * 2, 28, 4, 1, 0x3a2224); Q.rect(7 - u * 2, 28, 5, 1, rock ? VIT : SKO[1]); Q.px(8 - u * 2, 28, rock ? 0xffffff : SKO[0]); Q.rect(7 - u * 2, 29, 5, 1, rock ? 0xd8c8ac : SKO[2]);
      const T = rock ? VIT : trj; Q.rect(8, 16, 6, 1, T); Q.rect(7, 17, 8, 6, T); tygTon(Q, T); Q.rect(8, 16, 6, 1, mul(T, .76));
      if(rock){ Q.rect(7, 22, 8, 4, T); Q.rect(7, 20, 8, 1, 0xe88a9a); }
      if(roll === 'personal' || D?.[2]) Q.rect(6, 19, 3, 7, D ? D[2] : VIT);
      if(pose === 'jobb'){ const w = steg % 2; Q.rect(5, 17 - w, 6, 2, mul(T, .9)); Q.rect(3, 16 - w, 2, 2, sb); Q.rect(1, 15 - w, 2, 1, 0xd0dce4); Q.rect(1, 17 - w, 2, 1, 0xd0dce4); }
      else { Q.rect(10 + u, 17, 2, 5, mul(T, .9)); Q.rect(10 + u, 18, 1, 3, mix(T, 0xfff0d0, .25)); Q.rect(12 + u, 18, 1, 4, mul(T, .68)); Q.rect(10 + u, 21, 2, 1, mul(T, .7)); Q.rect(10 + u, 22, 2, 2, sb); Q.px(11 + u, 23, sm); }
      Q.rect(7, 6, 8, 11, sb); Q.rect(6, 7, 10, 8, sb); Q.rect(6, 9, 2, 4, sl); Q.px(5, 12, sb); Q.rect(9, 16, 5, 1, sm);
      if(blink) Q.rect(7, 12, 2, 1, OGA); else { Q.rect(7, 11, 2, 3, OGA); Q.px(7, 11, 0xffffff); Q.px(8, 13, 0x7c5a64); } Q.rect(9, 14, 2, 1, mix(sb, KIND, .75)); Q.px(5, 13, sb); Q.px(7, 14, 0xb05048);
      if(kj){ Q.rect(6, 22, 10, 3, T); Q.rect(5, 25, 12, 3, T); Q.rect(5, 27, 12, 1, mul(T, .8)); } harSido(Q, o.fr, h); harTon(Q, h, o.fr === 8 ? 13 : 33); hyTon(Q, h, PAL.hud[o.hy]); if(o.fr === 3) Q.rect(16, 5, 1, 3, 0xe88a9a); if(roll === 'brud'){ Q.rect(7, 4, 9, 1, 0xffffff); for(let y = 5; y < 21; y++) Q.rect(16, y, 2 + (y > 12), 1, y % 5 ? 0xffffff : 0xe8e0ec); } if(roll === 'regn'){ Q.rect(6, 4, 11, 4, 0xf6d050); Q.rect(4, 7, 13, 1, 0xd8a030); Q.rect(7, 3, 9, 1, 0xfff0a0); } if(roll === 'stjarna') Q.rect(5, 10, 6, 2, 0x2c2024); if(o.ha) hatt(Q, o.ha); if(roll === 'bygg'){ Q.rect(6, 3, 10, 4, 0xf6d050); Q.rect(7, 2, 8, 1, 0xf6d050); Q.rect(7, 3, 3, 1, 0xfff0a0); Q.rect(4, 7, 12, 1, 0xd8a030); if(pose === 'jobb'){ const w = steg % 2; Q.rect(1, 12 + w * 3, 2, 6, 0xa46a3a); Q.rect(0, 11 + w * 3, 4, 3, 0x8494a4); } if(pose === 'bar'){ Q.rect(0, 15, 22, 2, 0xe8b878); Q.rect(0, 17, 22, 1, 0xa46a3a); } }
    }
    // barnet är fem bildpunkter kortare: en bit av bålen och benen hoppas över
    const kort = roll === 'barn' && !bad ? 5 : 0; for(let y = 0; y < (bad ? 19 : 30); y++){ if(kort && y > 19 && y < 25) continue; for(let x = 0; x < 24; x++){ const c = Q.get(x, y); if(c >= 0) P.px(rikt === 3 ? 21 - x : x, y + Y + (y < 20 ? kort : 0), c); } }
    P.kontur();
    return P.canvas();
  });
}
export const FOT = 32, MITT = 11;      // fötternas rad och kroppens mitt i person()-bilden

// kunden på massagebänken (på mage, huvudet åt vänster)
export function liggande(o, a = 0){
  return minns(`l${o.hy}.${o.fr}.${o.hf}.${a}`, () => {
    const P = Pix(34, 16), [l, b, m] = HARF[o.hf], [sl, sb, sm] = PAL.hud[o.hy];
    P.ellips(6, 8, 4, 4, b); P.ellips(5, 6, 2, 1, l); P.px(8, 11, m); P.rect(8, 7, 3, 4, sb);
    P.rect(10, 5, 9, 7, sb); P.rect(10, 5, 9, 1, sl); P.rect(10, 11, 9, 1, sm); P.rect(9, 12, 5, 2, sb);
    P.rect(18, 4 + a, 13, 9 - a, VIT); P.rect(18, 4 + a, 13, 1, 0xffffff); P.rect(18, 12, 13, 1, 0xd8c8ac); P.rect(20, 4 + a, 1, 9 - a, 0xe88a9a); P.rect(29, 4 + a, 1, 9 - a, 0xe88a9a);
    P.rect(31, 7, 2, 3, sb); P.kontur(); return P.canvas();
  });
}

// ---------- spegelporträttet: 52×56 bildpunkter ----------
export function portratt(o, glad = false){
  return minns(`P${o.hy}.${o.fr}.${o.hf}.${o.kl}.${o.sm || 0}.${o.roll || ''}${o.kd || 0}.${glad ? 1 : 0}`, () => {
    const P = Pix(52, 56), [l, b, m] = HARF[o.hf], [sl, sb, sm] = PAL.hud[o.hy], s = o.fr, cx = 25.5;
    const klump = (x, y, r) => { P.ellips(x, y, r, r, b); P.ellips(x - 1, y - 1, Math.max(1, r - 2), Math.max(1, r - 2), l); P.linje(x + r - 1, y + 1, x + 1, y + r - 1, m); };
    // hår bakom
    if(s === 1){ P.rect(9, 18, 33, 22, b); P.rect(9, 36, 33, 4, m); P.rect(8, 22, 2, 15, b); P.rect(42, 22, 2, 15, m); }
    if(s === 2){ P.rect(8, 18, 35, 36, b); P.rect(7, 24, 2, 26, b); P.rect(43, 24, 2, 26, m); for(const x of [11, 15, 37, 40]) P.linje(x, 30, x, 53, m); }
    if(s === 10) for(let y = 18; y < 52; y++){ const v = Math.round(Math.sin(y * .75) * 2); P.rect(7 + v, y, 37 - v * 2, 1, b); if(y % 8 < 2) P.rect(8 + v, y, 6, 1, l); if(y % 8 > 5) P.rect(36 - v, y, 6, 1, m); }
    if(s === 5){ P.ellips(cx, 21, 22, 19, m); P.ellips(cx, 20, 22, 18, b); for(let i = 0; i < 26; i++){ const a = i * 2.4, r = 7 + (i % 4) * 3.4; P.ellips(cx + Math.cos(a) * r * 1.1, 17 + Math.sin(a) * r * .8, 1, 1, i % 3 ? l : m); } }
    if(s === 7) for(const [x, y, r] of [[9, 22, 5], [7, 30, 5], [10, 38, 5], [42, 22, 5], [44, 30, 5], [41, 38, 5]]) klump(x, y, r);
    if(s === 3){ P.ellips(39, 9, 7, 6, b); P.ellips(43, 18, 5, 9, b); P.linje(44, 12, 47, 24, m); P.linje(37, 6, 42, 8, l); P.rect(34, 9, 3, 5, 0xe88a9a); }
    if(s === 4){ P.ellips(cx, 6, 8, 6, b); P.ellips(cx - 2, 4, 4, 2, l); P.linje(21, 9, 30, 9, m); P.linje(24, 2, 31, 7, m); }
    // hals, axlar
    const T = o.roll === 'rock' || o.roll === 'brud' ? VIT : o.roll === 'du' ? DUKL[o.kd || 0][0] : o.roll === 'stjarna' ? 0xd8a030 : o.roll === 'barn' ? 0x5a90dc : 0xf0c4c4; P.rect(20, 38, 11, 9, sm); P.ellips(cx, 54, 21, 9, T); P.rect(6, 53, 40, 3, T); P.ellips(cx, 46, 6, 4, sb); P.linje(8, 50, 16, 47, mul(T, 1.1)); P.linje(36, 47, 44, 51, mul(T, .82));
    // ansikte
    P.ellips(cx, 27, 13, 14, sb); P.ellips(cx - 5, 24, 6, 8, sl); P.ellips(cx, 28, 11, 12, sb); P.linje(20, 40, 31, 40, sm); P.linje(18, 39, 20, 40, mix(sb, sm, .6)); P.linje(37, 24, 36, 34, sm);
    P.rect(11, 26, 2, 5, sb); P.rect(38, 26, 2, 5, sm);
    // ögon, bryn, näsa, mun
    for(const [x, v] of [[17, 1], [30, -1]]){
      if(glad){ P.linje(x, 29, x + 2, 27, OGA); P.linje(x + 2, 27, x + 4, 29, OGA); P.px(x + 2, 26, OGA); }
      else { P.rect(x, 26, 5, 5, 0xffffff); P.rect(x + 1, 26, 3, 5, [0x5a7848, 0x6a4430, 0x3d6cb8][o.kl % 3]); P.rect(x + 2, 27, 1, 3, OGA); P.px(x + 1, 27, 0xffffff); P.rect(x + 1, 25, 3, 1, OGA); P.px(x, 26, OGA); P.px(x + 4, 26, OGA); P.px(v > 0 ? x - 1 : x + 5, 25, OGA); }
      P.rect(x + 1, 20, 3, 1, m); P.px(x, 21, m); P.px(x + 4, 21, m);
    }
    P.rect(24, 29, 1, 3, sl); P.px(26, 32, sm); P.rect(24, 33, 3, 1, sm); P.ellips(16, 34, 2, 1, KIND, .7); P.ellips(35, 34, 2, 1, KIND, .7);
    if(glad){ P.rect(21, 35, 10, 1, 0x8c2636); P.rect(22, 36, 8, 2, 0x8c2636); P.rect(23, 38, 6, 1, 0x8c2636); P.rect(22, 35, 8, 1, 0xffffff); P.rect(24, 38, 4, 1, 0xe8604c); }
    else if(s === 0){ P.rect(23, 36, 6, 1, 0xb05048); P.px(22, 37, 0xb05048); P.px(29, 37, 0xb05048); }
    else { P.rect(22, 36, 7, 1, 0xb05048); P.px(21, 35, 0xb05048); P.px(29, 35, 0xb05048); P.rect(24, 37, 3, 1, 0xd87868); }
    // sminket: 1 rosiga kinder, 2 röda läppar, 3 kattögon, 4 stjärnstoft
    if(o.sm === 1) for(const x of [15, 35]){ P.ellips(x, 33, 3, 2, 0xf07888); P.px(x - 1, 32, 0xffb0b8); } if(o.sm === 2){ P.rect(22, 35, 8, 1, 0xd02840); P.rect(21, 36, 10, 2, 0xd02840); P.rect(23, 38, 6, 1, 0xa01830); P.rect(23, 36, 3, 1, 0xff8090); } if(o.sm === 3) for(const [x, v] of [[17, -1], [34, 1]]){ P.linje(x, 25, x + v * 4, 21, 0x3a2c44); P.linje(x, 26, x + v * 4, 22, 0x3a2c44); P.rect(v < 0 ? 17 : 30, 24, 5, 2, 0x7a4ca8); } if(o.sm === 4){ for(const x of [17, 30]) P.rect(x, 23, 5, 2, 0x8cd4ec); for(const [x, y] of [[14, 30], [37, 30], [16, 35], [35, 35], [25, 23]]){ P.px(x, y, 0xffffff); P.px(x + 1, y, 0xfff0a0); P.px(x - 1, y, 0xfff0a0); P.px(x, y - 1, 0xfff0a0); P.px(x, y + 1, 0xfff0a0); } }
    // håret fram. Varje frisyr har sitt eget hårfäste: det som var hud ovanför pannan kommer tillbaka under linjen
    const hud0 = P.d.slice(), FASTE = { 2: (x) => 14 + Math.abs(x - 25.5) * .62, 3: (x) => 15 + ((x - 25.5) / 13) ** 2 * 5, 4: (x) => 14 + ((x - 25.5) / 13) ** 2 * 5, 6: (x) => 15 + Math.max(0, 30 - x) * .22 + (x % 4 < 2 ? 1 : 0), 8: (x) => 14 + Math.abs(x - 25.5) * .5, 9: (x) => 24 - (x - 11) * .36, 10: (x) => 14 + Math.abs(x - 32) * .42 }[s];
    const lock = (y0) => { P.ellips(cx, 16, 15, 8, b); P.rect(11, 15, 30, y0 - 15, b); P.ellips(cx - 4, 11, 8, 2, l); P.linje(14, 14, 19, 11, l); };
    if(s === 5){ P.ellips(cx, 14, 15, 5, b); for(const x of [14, 19, 25, 31, 36]) P.ellips(x, 17, 3, 2, x % 2 ? b : m); }
    else if(s === 0){ lock(18); for(const [x, y, u, v] of [[12, 12, 7, 6], [18, 9, 16, 3], [25, 8, 28, 2], [33, 9, 38, 4], [38, 13, 45, 9], [11, 18, 5, 21], [40, 18, 47, 22], [11, 22, 6, 28], [40, 24, 45, 30]]){ P.linje(x, y, u, v, b); P.linje(x + 1, y, u, v, m); P.linje(x - 1, y + 1, u, v, b); } for(const x of [14, 18, 21, 27, 31, 36]) P.linje(x, 17, x + (x % 2 ? 3 : -2), 22, x % 3 ? b : m); P.rect(10, 16, 3, 10, b); P.rect(38, 16, 3, 10, m); }
    else if(s === 1){ lock(20); P.rect(11, 20, 30, 2, m); P.rect(8, 16, 5, 23, b); P.rect(38, 16, 5, 23, b); P.rect(41, 18, 2, 21, m); P.rect(9, 18, 1, 14, l); for(const x of [16, 21, 26, 31, 36]) P.px(x, 19, m); P.rect(8, 37, 5, 2, m); }
    else if(s === 2){ lock(17); P.linje(25, 10, 14, 22, b); for(let i = 0; i < 9; i++){ P.rect(10, 15 + i, 11 - i, 1, b); P.rect(31 + i, 15 + i, 11 - i, 1, b); } P.rect(8, 20, 4, 34, b); P.rect(39, 20, 4, 34, m); P.rect(9, 22, 1, 26, l); P.linje(25, 8, 25, 14, m); }
    else if(s === 3 || s === 4){ lock(16); for(let i = 0; i < 5; i++){ P.rect(11, 15 + i, 7 - i, 1, b); P.rect(34 + i, 15 + i, 7 - i, 1, m); } P.linje(16, 14, 24, 9, l); P.linje(34, 15, 29, 9, m); if(s === 4){ P.linje(12, 20, 11, 26, b); P.linje(39, 20, 40, 26, m); } }
    else if(s === 6){ lock(17); P.ellips(24, 9, 12, 4, b); P.linje(15, 8, 27, 6, l); for(let i = 0; i < 6; i++) P.rect(20 + i * 2, 16 + (i >> 1), 20 - i * 2, 1, b); P.rect(11, 16, 2, 8, m); P.rect(38, 16, 3, 9, m); }
    else if(s === 7){ lock(17); for(const [x, y, r] of [[12, 15, 4], [18, 11, 4], [25, 9, 4], [32, 11, 4], [38, 15, 4], [19, 17, 3], [26, 16, 3], [33, 18, 3]]) klump(x, y, r); }
    else if(s === 8){ lock(16); for(let i = 0; i < 6; i++){ P.rect(11, 15 + i, 12 - i * 2, 1, b); P.rect(29 + i * 2, 15 + i, 12 - i * 2, 1, b); } P.linje(25, 8, 25, 15, m); for(const x of [9, 42]) for(let i = 0; i < 5; i++){ P.ellips(x + (i % 2), 30 + i * 5, 3, 3, b); P.linje(x - 2, 29 + i * 5, x + 1, 31 + i * 5, l); P.linje(x + 1, 32 + i * 5, x + 3, 29 + i * 5, m); } P.rect(7, 52, 6, 2, 0xe8604c); P.rect(40, 52, 6, 2, 0xe8604c); }
    else if(s === 9){ lock(17); for(let i = 0; i < 9; i++) P.rect(10, 16 + i, 24 - i * 2.4, 1, i > 6 ? m : b); P.linje(32, 9, 14, 21, l); P.linje(34, 12, 20, 22, m); P.rect(9, 18, 4, 13, b); P.rect(38, 16, 3, 12, m); }
    else if(s === 10){ lock(17); for(let i = 0; i < 7; i++){ P.rect(10, 16 + i, 9 - i, 1, b); P.rect(24 + i * 2, 16 + i, 17 - i * 2, 1, b); } for(let y = 20; y < 48; y++){ const v = Math.round(Math.sin(y * .75) * 1.6); P.rect(8 + v, y, 4, 1, y % 8 < 2 ? l : b); P.rect(39 - v, y, 4, 1, y % 8 > 5 ? m : b); } P.linje(20, 9, 28, 8, l); }
    if(FASTE) for(let y = 13; y < 27; y++) for(let x = 13; x < 39; x++) if(y > FASTE(x) && ((x - 25.5) / 12.6) ** 2 + ((y - 27) / 14) ** 2 < 1 && hud0[y * 52 + x] >= 0) P.d[y * 52 + x] = hud0[y * 52 + x];
    if(o.roll === 'brud'){ for(let i = 0; i < 7; i++) P.ellips(12 + i * 4.5, 8 + Math.abs(i - 3), 2, 2, i % 2 ? 0xffc4cc : 0xffffff); for(let y = 12; y < 54; y++){ P.rect(3 - (y > 30 ? 1 : 0), y, 3, 1, y % 6 ? 0xffffff : 0xe8e0ec); P.rect(46 + (y > 30 ? 1 : 0), y, 3, 1, y % 6 ? 0xf4ecf4 : 0xd8cce0); } }
    if(o.roll === 'stjarna'){ P.ellips(16, 46, 1, 1, 0xffffff); for(let i = 0; i < 6; i++) P.px(17 + i * 3, 47 + (i % 2), 0xffffff); }
    portrattTon(P, HARF[o.hf], PAL.hud[o.hy], T); P.kontur(); return P.canvas();
  });
}
// det stora håret: glansband över hjässan, slingor som följer fallet, mörk underkant. Ansiktet får skugga av luggen, kroppen axelljus
function portrattTon(P, h, hy, T){
  const s = P.d.slice(), w = P.w, H = new Set(h), ar = (x, y) => x >= 0 && y >= 0 && x < w && y < P.h && H.has(s[y * w + x]), L = blank(h), D = djup(h), [sl, sb, sm] = hy, SK = new Set([sl, sb]);
  for(let x = 0; x < w; x++){ let topp = -1; for(let y = 0; y < P.h; y++){ if(!ar(x, y)){ topp = -1; continue; } if(topp < 0) topp = y; const i = y * w + x, n = y - topp, hoger = !ar(x + 1, y) || !ar(x + 2, y), under = !ar(x, y + 1), v = Math.sin(x * 1.25 + Math.sin(y * .22) * 1.3); if(y > 18 && y < 26 && x > 13 && x < 38 && n < 3 && !ar(x - 1, y) && !ar(x + 1, y)) continue; let c = s[i];
    if(c === h[1]){ if(v > .72) c = h[2]; else if(v < -.62 && x < 34) c = h[0]; } if(y > 9 && y < 14 && x > 13 && x < 33 && v < .5) c = y > 10 && y < 13 && v < -.1 ? L : h[0]; if(n === 0) c = x < 30 ? h[0] : h[1]; if(hoger && x > 25) c = h[2]; if(under && n > 1) c = D; P.d[i] = c; } }
  for(let y = 15; y < 42; y++) for(let x = 10; x < 42; x++){ const i = y * w + x; if(!SK.has(s[i])) continue; if(ar(x, y - 1) || ar(x, y - 2)) P.d[i] = mix(sb, sm, .7); else if(x > 35 || y > 38) P.d[i] = mix(sb, sm, .45); else if(x < 17 && y > 22 && y < 32) P.d[i] = sl; }
  for(let y = 44; y < P.h; y++) for(let x = 0; x < w; x++){ const i = y * w + x; if(s[i] !== T) continue; if(s[i - w] !== T) P.d[i] = mix(mul(T, 1.1), 0xfff4dc, .35); else if(x > 36) P.d[i] = mix(mul(T, .84), 0x6a3058, .1); else if(y > 53 && x > 8) P.d[i] = mix(T, mul(T, .84), .6); }
}
let nr = 1;
export function nyKund(rnd = Math.random){ const i = (n) => Math.floor(rnd() * n); return { id: nr++, hy: i(5), fr: 0, hf: i(4), kl: i(8), roll: null }; }
