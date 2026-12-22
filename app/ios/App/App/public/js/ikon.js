// Ikonerna (16×16 bildpunkter) och menyernas ramar. Ritas en gång, blir bilder för HTML-menyerna och för världen.
const { Pix, PAL, mul, css } = window.ARK;
const R = [0xffc4cc, 0xe88a9a, 0xc06478, 0x8c4458], M = [0xb4e4cc, 0x7cc4a4, 0x549c84, 0x387466], K = [0xf4f8fc, 0xc0ccd8, 0x8494a4, 0x566474], G = PAL.gul, T = PAL.tra, V = PAL.vitt, B = 0x4a2e30;
const hj = (P, x, y, c, l) => { P.rect(x + 1, y, 3, 1, c); P.rect(x + 6, y, 3, 1, c); P.rect(x, y + 1, 10, 3, c); P.rect(x + 1, y + 4, 8, 1, c); P.rect(x + 2, y + 5, 6, 1, c); P.rect(x + 3, y + 6, 4, 1, c); P.rect(x + 4, y + 7, 2, 1, c); P.rect(x + 1, y + 1, 2, 2, l); };
const RIT = {
  mynt(P){ P.ellips(7.5, 7.5, 6, 6, G[2]); P.ellips(7, 7, 5, 5, G[1]); P.ellips(7, 7, 3, 4, G[2]); P.rect(6, 4, 3, 7, G[0]); P.px(3, 5, 0xffffff); P.px(4, 4, 0xffffff); },
  dia(P){ P.rect(4, 2, 8, 1, 0xc4f0f8); P.rect(2, 3, 12, 3, 0x6cc4e4); P.rect(3, 3, 3, 3, 0xe0fcff); for(let i = 0; i < 7; i++) P.rect(2 + i, 6 + i, 12 - i * 2, 1, i < 2 ? 0x6cc4e4 : 0x3e9ad0); P.linje(5, 6, 7, 12, 0xc4f0f8); P.rect(2, 5, 12, 1, 0x3e9ad0); },
  glans(P){ P.rect(7, 1, 2, 14, G[1]); P.rect(1, 7, 14, 2, G[1]); P.rect(5, 5, 6, 6, G[1]); P.rect(6, 6, 3, 3, G[0]); P.px(7, 3, 0xffffff); P.px(7, 7, 0xffffff); P.rect(12, 2, 2, 2, G[0]); P.rect(2, 12, 2, 2, G[0]); },
  blixt(P){ for(const [y, x, w] of [[1, 8, 4], [2, 7, 4], [3, 7, 4], [4, 6, 4], [5, 6, 4], [6, 5, 7], [7, 4, 7], [8, 7, 4], [9, 7, 3], [10, 6, 3], [11, 6, 3], [12, 5, 3], [13, 5, 2], [14, 5, 1]]) P.rect(x, y, w, 1, y > 7 ? G[2] : G[1]); P.linje(8, 2, 6, 5, G[0]); },
  skratt(P){ P.ellips(7.5, 7.5, 6, 6, G[1]); P.ellips(6, 5, 3, 2, G[0]); P.rect(4, 5, 2, 2, B); P.rect(9, 5, 2, 2, B); P.rect(4, 9, 8, 1, 0x8c2636); P.rect(5, 10, 6, 2, 0x8c2636); P.rect(5, 9, 6, 1, 0xffffff); },
  noga(P){ P.ellips(6, 6, 5, 5, K[2]); P.ellips(6, 6, 4, 4, 0xc4f0f8); P.px(4, 4, 0xffffff); P.px(5, 4, 0xffffff); P.px(4, 5, 0xffffff); for(let i = 0; i < 4; i++) P.rect(9 + i, 9 + i, 3, 3, T[2]); P.rect(6, 5, 1, 3, G[1]); P.rect(5, 6, 3, 1, G[1]); },
  sloja(P){ P.rect(3, 6, 10, 8, 0xf4ecf4); P.rect(4, 4, 8, 3, 0xffffff); P.rect(2, 12, 12, 3, 0xffffff); for(const x of [4, 7, 10]){ P.rect(x, 8, 1, 7, 0xd8cce0); } for(const [x, c] of [[3, 0xffc4cc], [6, 0xe88a9a], [9, 0xffc4cc], [12, 0xe88a9a]]) P.rect(x, 2 + (x === 3 || x === 12 ? 1 : 0), 2, 2, c); },
  paraply(P){ for(const [y, x, w] of [[2, 5, 6], [3, 3, 10], [4, 2, 12], [5, 1, 14], [6, 1, 14], [7, 1, 14]]) P.rect(x, y, w, 1, 0x5a90dc); for(const x of [1, 6, 12]) P.rect(x, 8, 3, 1, 0x3d6cb8); P.rect(3, 4, 3, 1, 0xb4d4f8); P.rect(7, 1, 1, 13, T[2]); P.rect(5, 14, 3, 1, T[2]); P.px(5, 13, T[2]); for(const [x, y] of [[2, 11], [12, 11], [4, 14], [14, 14]]) P.rect(x, y, 1, 2, 0x8cd4ec); },
  nalle(P){ for(const x of [4, 11]) P.ellips(x, 3, 2, 2, T[1]); P.ellips(7.5, 6, 5, 4, T[0]); P.ellips(7.5, 12, 4, 3, T[0]); P.rect(5, 5, 1, 2, B); P.rect(10, 5, 1, 2, B); P.rect(6, 7, 4, 3, V[0]); P.rect(7, 7, 2, 1, B); P.rect(5, 11, 6, 1, 0xe8604c); },
  ballong(P){ P.ellips(7.5, 6, 5, 5, 0xe8604c); P.ellips(6, 4, 1, 2, 0xffb0a0); P.rect(7, 12, 2, 1, 0x8c2636); P.linje(8, 13, 7, 15, B); },
  klubba(P){ P.ellips(7.5, 5.5, 5, 5, R[1]); P.ellips(7.5, 5.5, 3, 3, V[0]); P.ellips(7.5, 5.5, 1, 1, R[1]); P.px(5, 2, 0xffffff); P.rect(7, 11, 2, 5, V[1]); },
  dela(P){ P.rect(3, 6, 10, 9, V[0]); P.rect(3, 14, 10, 1, V[2]); P.rect(7, 2, 2, 9, 0x3d6cb8); for(let i = 0; i < 4; i++) P.rect(7 - i, 1 + i, 2 + i * 2, 1, 0x5a90dc); P.rect(7, 4, 2, 7, 0x3d6cb8); },
  troja(P){ P.rect(4, 3, 8, 11, R[1]); P.rect(1, 4, 14, 4, R[1]); P.rect(1, 7, 2, 1, R[2]); P.rect(13, 7, 2, 1, R[2]); P.rect(6, 3, 4, 2, V[0]); P.rect(4, 13, 8, 1, R[2]); P.rect(4, 8, 8, 2, V[0]); P.rect(4, 3, 1, 1, R[0]); P.rect(2, 4, 3, 1, R[0]); },
  hjarta(P){ hj(P, 3, 4, 0xe8604c, 0xffb0a0); },
  butik(P){ P.rect(3, 6, 10, 9, R[1]); P.rect(3, 6, 10, 1, R[0]); P.rect(12, 7, 1, 8, R[2]); P.rect(3, 14, 10, 1, R[2]); P.rect(5, 2, 1, 5, B); P.rect(10, 2, 1, 5, B); P.rect(5, 2, 6, 1, B); hj(P, 3, 7, V[0], 0xffffff); },
  meny(P){ for(const y of [3, 7, 11]){ P.rect(2, y, 12, 2, B); P.rect(2, y, 12, 1, 0x7c5450); } },
  gava(P){ P.rect(2, 6, 12, 9, M[1]); P.rect(2, 6, 12, 2, M[0]); P.rect(2, 14, 12, 1, M[2]); P.rect(7, 5, 2, 10, 0xe8604c); P.ellips(5, 3, 2, 1, 0xe8604c); P.ellips(10, 3, 2, 1, 0xe8604c); P.px(5, 3, 0x8c2636); P.px(10, 3, 0x8c2636); P.rect(7, 4, 2, 2, 0xff9a84); },
  bygg(P){ P.linje(3, 13, 9, 7, T[2]); P.linje(4, 14, 10, 8, T[1]); P.linje(3, 14, 9, 8, T[0]); P.rect(6, 2, 7, 4, K[1]); P.rect(6, 2, 7, 1, K[0]); P.rect(11, 5, 3, 4, K[1]); P.rect(13, 5, 1, 4, K[2]); P.rect(8, 5, 4, 3, K[2]); },
  personal(P){ P.ellips(7.5, 5, 4, 4, PAL.hud[0][1]); P.rect(3, 1, 9, 3, 0x9a5c34); P.rect(3, 3, 2, 4, 0x74401f); P.rect(11, 3, 2, 4, 0x74401f); P.rect(4, 1, 4, 1, 0xc88450); P.px(6, 6, B); P.px(9, 6, B); P.rect(3, 10, 10, 5, R[1]); P.rect(5, 10, 6, 5, V[0]); P.px(7, 12, R[2]); P.px(8, 12, R[2]); },
  bok(P){ P.rect(2, 2, 11, 13, R[2]); P.rect(3, 2, 10, 11, R[1]); P.rect(3, 2, 1, 13, R[3]); P.rect(4, 13, 9, 1, V[0]); P.linje(6, 10, 10, 4, K[0]); P.linje(10, 10, 6, 4, K[0]); P.ellips(6, 10, 1, 1, G[1]); P.ellips(10, 10, 1, 1, G[1]); },
  uppdrag(P){ P.rect(2, 2, 12, 13, T[2]); P.rect(3, 3, 10, 11, V[0]); P.rect(6, 1, 4, 3, K[2]); P.rect(6, 1, 4, 1, K[0]); for(const y of [6, 9, 12]){ P.rect(7, y, 5, 1, 0xc8a890); P.px(4, y - 1, M[2]); P.px(5, y, M[2]); P.px(6, y - 2, M[2]); } },
  las(P){ P.rect(3, 7, 10, 8, G[2]); P.rect(3, 7, 10, 1, G[0]); P.rect(4, 8, 8, 6, G[1]); P.rect(5, 2, 1, 6, K[2]); P.rect(10, 2, 1, 6, K[2]); P.rect(5, 2, 6, 1, K[1]); P.rect(7, 10, 2, 3, B); },
  klocka(P){ P.ellips(7.5, 7.5, 6, 6, R[2]); P.ellips(7.5, 7.5, 5, 5, V[0]); P.rect(7, 4, 1, 4, B); P.rect(7, 7, 4, 1, 0xe8604c); },
  ringa(P){ P.ellips(7.5, 9, 6, 5, G[1]); P.rect(1, 11, 14, 4, -1); P.rect(2, 10, 12, 2, G[2]); P.rect(1, 12, 14, 2, T[2]); P.rect(7, 2, 2, 2, G[2]); P.linje(4, 7, 6, 5, G[0]); P.rect(1, 12, 14, 1, T[0]); },
  hand(P){ P.rect(6, 1, 3, 8, V[0]); P.rect(9, 6, 5, 6, V[0]); P.rect(5, 8, 9, 6, V[0]); P.rect(2, 8, 3, 2, V[0]); P.rect(3, 9, 3, 3, V[0]); P.rect(6, 14, 7, 1, R[1]); P.rect(9, 6, 1, 3, V[2]); P.rect(11, 6, 1, 3, V[2]); P.rect(13, 7, 1, 5, V[2]); },
  spegel(P){ P.ellips(7.5, 6, 5, 5, R[1]); P.ellips(7.5, 6, 4, 4, 0xb8dce8); P.linje(5, 7, 8, 4, 0xffffff); P.rect(7, 11, 2, 5, R[2]); P.px(4, 2, R[0]); },
  kompis(P){ for(const [x, c, h] of [[1, M[1], 0x54464a], [7, R[1], 0xf6d884]]){ P.rect(x + 1, 3, 6, 6, PAL.hud[1][1]); P.rect(x + 1, 2, 6, 2, h); P.rect(x + 1, 3, 1, 4, h); P.px(x + 3, 6, B); P.px(x + 5, 6, B); P.rect(x, 9, 8, 6, c); } },
  kugg(P){ for(let a = 0; a < 8; a++) P.rect(6.5 + Math.cos(a * .785) * 5.5, 6.5 + Math.sin(a * .785) * 5.5, 3, 3, K[2]); P.ellips(7.5, 7.5, 5, 5, K[1]); P.ellips(7.5, 7.5, 2, 2, B); P.px(4, 5, K[0]); P.px(5, 4, K[0]); },
  kryss(P){ for(const d of [0, 1]){ P.linje(3 + d, 3, 12, 12 - d, V[0]); P.linje(3, 3 + d, 12 - d, 12, V[0]); P.linje(12 - d, 3, 3, 12 - d, V[0]); P.linje(12, 3 + d, 3 + d, 12, V[0]); } },
  bock(P){ for(const d of [0, 1, 2]){ P.linje(2, 6 + d, 6, 10 + d, M[2]); P.linje(6, 10 + d, 13, 3 + d, M[2]); } },
  upp(P){ for(let i = 0; i < 6; i++) P.rect(7 - i, 2 + i, 2 + i * 2, 1, 0x86c04a); P.rect(5, 8, 6, 6, 0x86c04a); P.rect(5, 8, 1, 6, 0xa8d65a); P.rect(10, 8, 1, 6, 0x4c8a36); },
  byt(P){ for(const [y, d] of [[4, 1], [10, -1]]){ P.rect(3, y, 10, 2, 0x549c84); for(let i = 0; i < 4; i++) P.rect(d > 0 ? 13 - i : 2 + i, y - i + 0, 1, 2 + i * 2, 0x549c84); P.rect(3, y, 10, 1, 0x7cc4a4); } },
  hoger(P){ for(const d of [0, 1]){ P.linje(6 + d, 3, 10 + d, 8, 0x549c84); P.linje(10 + d, 8, 6 + d, 13, 0x549c84); } },
  plus(P){ P.rect(6, 2, 4, 12, 0x86c04a); P.rect(2, 6, 12, 4, 0x86c04a); P.rect(6, 2, 1, 5, 0xa8d65a); P.rect(2, 6, 5, 1, 0xa8d65a); },
  pil(P){ P.rect(5, 0, 6, 8, G[1]); for(let i = 0; i < 7; i++) P.rect(1 + i, 8 + i, 14 - i * 2, 1, G[1]); P.rect(5, 0, 1, 8, G[0]); P.rect(10, 0, 1, 8, G[2]); },
  ros(P){ P.ellips(7.5, 7, 5, 5, 0xe8604c); P.ellips(7.5, 7, 3, 3, 0xff9a84); P.px(7, 7, 0x8c2636); P.rect(4, 11, 3, 4, 0xe8604c); P.rect(9, 11, 3, 4, 0xe8604c); P.px(4, 4, 0xffc0b0); },
  sax2(P){ P.ellips(4, 13, 2, 2, 0xe88a9a); P.ellips(11, 13, 2, 2, 0xe88a9a); P.px(4, 13, 0x2a1c1e); P.px(11, 13, 0x2a1c1e); P.linje(5, 11, 11, 1, K[1]); P.linje(10, 11, 4, 1, K[1]); P.linje(4, 11, 10, 1, K[0]); P.linje(11, 11, 5, 1, K[2]); P.px(7, 7, B); P.px(8, 7, B); },
  stol(P){ P.rect(4, 1, 8, 7, R[1]); P.rect(4, 1, 8, 1, R[0]); P.rect(2, 7, 12, 3, R[1]); P.rect(2, 9, 12, 1, R[2]); P.rect(7, 10, 2, 4, K[2]); P.rect(4, 14, 8, 1, K[1]); },
  tillbaka(P){ P.ellips(8, 8, 5, 5, K[2]); P.ellips(8, 8, 3, 3, -1); for(let y = 6; y < 11; y++) for(let x = 6; x < 11; x++) P.px(x, y, -1); P.rect(1, 3, 6, 1, K[2]); P.rect(1, 1, 1, 6, K[2]); P.rect(2, 2, 1, 5, K[2]); },
  not(P){ P.rect(5, 2, 8, 2, B); P.rect(5, 2, 1, 10, B); P.rect(12, 2, 1, 8, B); P.ellips(4, 12, 2, 1, B); P.ellips(11, 10, 2, 1, B); },
  hog(P){ P.rect(1, 6, 3, 4, B); for(let i = 0; i < 4; i++) P.rect(4 + i, 5 - i, 1, 6 + i * 2, B); P.rect(10, 6, 1, 4, B); P.rect(12, 4, 1, 8, B); },
  vip(P){ P.rect(2, 11, 12, 3, G[1]); P.rect(2, 13, 12, 1, G[2]); for(const [x, y] of [[2, 4], [7, 2], [13, 4]]){ P.linje(x, y, x < 7 ? 5 : x > 7 ? 10 : 5, 11, G[1]); P.linje(x, y, x < 7 ? 2 : x > 7 ? 13 : 10, 11, G[1]); P.px(x, y - 1, 0xe8604c); } P.rect(3, 8, 10, 4, G[1]); P.px(4, 9, G[0]); P.px(7, 12, 0x6cc4e4); P.px(4, 12, 0xe8604c); P.px(11, 12, 0xe8604c); },
  lyx(P){ P.ellips(7.5, 6, 6, 6, G[1]); P.ellips(7.5, 6, 4, 4, 0xb8dce8); P.linje(5, 8, 9, 4, 0xffffff); P.rect(3, 13, 10, 2, 0xfffaf2); P.px(5, 14, 0xd8ccc4); P.px(9, 13, 0xf0d8a0); P.px(3, 3, G[0]); },
  // rummen
  klipp(P){ RIT.sax2(P); },
  tvatt(P){ P.rect(3, 4, 9, 4, K[1]); P.rect(3, 4, 9, 1, K[0]); P.rect(1, 1, 3, 5, K[2]); for(const [x, y] of [[4, 9], [7, 10], [10, 9], [5, 12], [9, 13], [12, 12]]) P.rect(x, y, 1, 2, 0x3e9ad0); },
  farg(P){ P.linje(11, 1, 6, 8, T[1]); P.linje(12, 1, 7, 8, T[0]); P.rect(4, 8, 5, 2, K[1]); P.rect(3, 10, 5, 5, 0xa874d0); P.rect(3, 10, 1, 5, 0xe0b8f0); P.px(4, 15, 0x7a4ca8); },
  naglar(P){ P.rect(6, 1, 4, 7, B); P.rect(6, 1, 1, 7, 0x7c5450); P.rect(4, 8, 8, 7, 0xe8604c); P.rect(4, 8, 2, 6, 0xff9a84); P.rect(4, 14, 8, 1, 0x8c2636); },
  smink(P){ P.rect(5, 8, 6, 7, B); P.rect(5, 8, 1, 7, 0x7c5450); P.rect(6, 6, 4, 2, G[1]); P.rect(6, 2, 4, 4, 0xe8604c); P.px(6, 1, 0xe8604c); P.px(7, 1, 0xe8604c); P.rect(6, 2, 1, 4, 0xff9a84); },
  massage(P){ P.ellips(8, 12, 6, 2, K[2]); P.ellips(8, 8, 5, 2, 0x8a8278); P.ellips(8, 5, 3, 1, K[2]); P.rect(5, 11, 4, 1, K[1]); P.rect(5, 7, 3, 1, 0xb0a898); P.px(9, 2, 0xffc4cc); P.px(8, 3, R[1]); P.px(10, 3, R[1]); },
  bastu(P){ P.rect(3, 9, 10, 6, T[1]); P.rect(3, 9, 10, 1, T[0]); P.rect(3, 12, 10, 1, T[3]); for(const x of [4, 8, 12]){ P.px(x, 7, 0xd0c4c0); P.px(x - 1, 6, 0xd0c4c0); P.px(x - 1, 5, 0xd0c4c0); P.px(x, 4, 0xd0c4c0); P.px(x, 3, 0xd0c4c0); P.px(x - 1, 2, 0xd0c4c0); } },
  hud(P){ P.ellips(7.5, 8, 5, 6, 0x9ad0a0); P.ellips(6, 6, 2, 3, 0xbce8bc); P.ellips(5, 7, 1, 1, 0xd8f0a8); P.ellips(10, 7, 1, 1, 0xd8f0a8); P.rect(6, 11, 4, 1, 0xc05850); },
  pool(P){ for(const y of [6, 11]) for(let x = 1; x < 15; x++){ const d = Math.round(Math.sin(x * .9) * 1.4); P.rect(x, y + d, 1, 3, 0x3e9ad0); P.px(x, y + d, 0xa8e4f0); } },
  bar(P){ P.ellips(8, 11, 6, 3, 0xd8944c); P.rect(3, 11, 11, 4, -1); P.ellips(8, 9, 6, 4, 0xe8a85c); P.rect(4, 12, 9, 3, -1); for(const x of [5, 8, 11]) P.linje(x, 5, x - 1, 11, 0xb07038); P.linje(3, 8, 6, 6, 0xffd090); },
  sjo(P){ P.rect(2, 7, 12, 8, T[1]); P.rect(2, 7, 12, 1, T[0]); for(const x of [5, 8, 11]) P.rect(x, 8, 1, 7, T[3]); P.rect(2, 10, 12, 1, K[2]); P.ellips(7.5, 6, 6, 1, 0x6cc4e4); for(const [x, y] of [[5, 3], [8, 1], [11, 3]]) P.ellips(x, y, 1, 1, 0xc4f0f8); },
};
const C = new Map();
export function ikon(k){ let v = C.get(k); if(!v){ const Q = Pix(18, 18), P = Pix(18, 18); RIT[k](Q); for(let y = 0; y < 16; y++) for(let x = 0; x < 16; x++){ const c = Q.get(x, y); if(c >= 0) P.px(x + 1, y + 1, c); } P.kontur(); v = P.canvas(); C.set(k, v); } return v; }
export const IKONNAMN = Object.keys(RIT);
// förstorad med heltal och utan utjämning → adress som CSS och <img> kan använda
const URLER = new Map();
export function url(nyckel, f, z = 4){ let u = URLER.get(nyckel); if(!u){ const s = f(), c = document.createElement('canvas'); c.width = s.width * z; c.height = s.height * z; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, c.width, c.height); u = c.toDataURL(); URLER.set(nyckel, u); } return u; }
export const ikonUrl = (k) => url('i' + k, () => ikon(k));

// ---------- ramarna: 16×16 bildpunkter, hörn 6. Blir border-image i CSS (--ram-…) ----------
function ram(l, b, m, kant, o = {}){
  const P = Pix(16, 16); P.rect(1, 0, 14, 16, kant); P.rect(0, 1, 16, 14, kant); P.rect(1, 1, 14, 14, b); P.rect(2, 1, 12, 1, l); P.rect(1, 2, 1, 11, l);
  if(o.djup){ P.rect(1, 12, 14, 3, m); P.rect(1, 12, 14, 1, mul(b, .92)); P.px(1, 14, kant); P.px(14, 14, kant); } else { P.rect(2, 14, 12, 1, m); P.rect(14, 2, 1, 12, m); }
  if(o.inre){ P.ram(3, 3, 10, 10, o.inre); P.px(3, 3, b); P.px(12, 3, b); P.px(3, 12, b); P.px(12, 12, b); }
  P.px(1, 1, l); P.px(14, 1, l); return P.canvas();
}
const KA = 0x5c3434;
export const RAMAR = {
  papper: () => ram(0xffffff, 0xfff4e8, 0xe8cdb8, KA), kort: () => ram(0xffffff, 0xfffaf4, 0xf0d8c8, 0xc8948c), kortgra: () => ram(0xf4ece4, 0xe8dcd2, 0xd4c4b8, 0xb09c94),
  mint: () => ram(0xb4e4cc, 0x7cc4a4, 0x4c9078, 0x2c5c50, { djup: 1 }), rosa: () => ram(0xffc4cc, 0xf0949f, 0xb85c70, 0x6c3040, { djup: 1 }), guld: () => ram(0xfff0a0, 0xf6d050, 0xc48a28, 0x6c4418, { djup: 1 }), gra: () => ram(0xe4dad2, 0xcdbfb6, 0xa89890, 0x786864, { djup: 1 }), vit: () => ram(0xffffff, 0xfff4e8, 0xdcbcac, KA, { djup: 1 }),
  skylt: () => ram(0xc88070, 0xa8645a, 0x7c4640, 0x3c2224), marmor: () => ram(0xffffff, 0xf8efe8, 0xd0bcb0, KA), vald: () => ram(0xffffff, 0xe4f6ec, 0xb4dcc8, 0x3c8c70, { inre: 0x7cc4a4 }), bubbla: () => ram(0xffffff, 0xfffaf4, 0xe8cdb8, 0x4a2e30),
};
// markisen: rosa och gräddvita ränder med bågkant, 24×14
export const markis = () => { const P = Pix(24, 14); for(let x = 0; x < 24; x++){ const i = Math.floor(x / 12), c = i ? [0xfffaf4, 0xf4e4d8, 0xd8bcb0] : [0xffb0bc, 0xe88a9a, 0xb85c70], d = Math.abs((x % 12) - 5.5), h = d > 4.5 ? 10 : d > 3 ? 12 : 13; for(let y = 0; y < h; y++) P.px(x, y, y > h - 2 ? c[2] : y > 6 ? c[1] : y === 6 ? c[2] : x % 12 === 0 ? c[0] : c[1]); if(h > 11) P.px(x, 7, c[0]); } for(let x = 0; x < 24; x++) for(let y = 13; y > 8; y--) if(P.get(x, y) < 0 && P.get(x, y - 1) >= 0){ P.px(x, y, 0x6c3040); break; } return P.canvas(); };
export const hylla = () => { const P = Pix(48, 8); P.rect(0, 0, 48, 8, 0xf4e8e0); P.rect(0, 0, 48, 1, 0x5c3434); P.rect(0, 1, 48, 1, 0xffffff); P.rect(0, 6, 48, 1, 0xd0bcb0); P.rect(0, 7, 48, 1, 0x5c3434); P.linje(6, 5, 11, 2, 0xdcccc4); P.linje(11, 2, 17, 3, 0xdcccc4); P.linje(30, 5, 38, 2, 0xe8d4b8); P.linje(38, 2, 42, 5, 0xdcccc4); return P.canvas(); };
export const burk = (c) => { const P = Pix(26, 26), f = { rosa: R, mint: M, gul: [0xfff0a0, 0xf6d050, 0xd8a030, 0xa87020], lila: PAL.lila }[c]; P.rect(4, 1, 18, 6, f[2]); P.rect(5, 1, 16, 1, f[1]); P.rect(4, 2, 18, 3, f[1]); P.rect(5, 2, 7, 1, f[0]); P.rect(2, 7, 22, 17, V[0]); P.rect(3, 24, 20, 1, V[2]); P.rect(2, 7, 22, 1, V[2]); P.rect(22, 8, 2, 16, 0xf0dccc); P.rect(3, 9, 1, 13, 0xffffff); P.kontur(); return P.canvas(); };
export { css };
