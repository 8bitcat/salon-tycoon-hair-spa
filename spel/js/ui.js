// Menyernas byggstenar: ramar och ikoner ur pixelritningarna, lådan nedifrån, korten i mitten, kön av rutor och belöningarna som flyger.
import { L } from './i18n.js';
import { ikonUrl, url, RAMAR, markis, hylla, burk } from './ikon.js';
import { ljud } from './ljud.js';
export const $ = (s) => document.querySelector(s);
export function el(tagg, klass, ...barn){ const e = document.createElement(tagg); if(klass) e.className = klass; for(const b of barn.flat()) if(b != null && b !== false) e.append(b); return e; }
export const ik = (k, px = 36) => { const i = el('img', 'ik'); i.src = ikonUrl(k); i.width = i.height = px; i.alt = ''; i.draggable = false; return i; };
export const bild = (nyckel, f, z = 2) => { const c = f(), i = el('img', 'ik'); i.src = url(nyckel, f); i.width = c.width * z; i.height = c.height * z; i.alt = ''; i.draggable = false; return i; };
export const F = (n) => { n = Math.floor(n || 0); if(n < 10000) return String(n); for(const [g, s] of [[1e15, 'q'], [1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']]) if(n >= g){ const v = n / g; return (v < 10 ? Math.floor(v * 100) / 100 : v < 100 ? Math.floor(v * 10) / 10 : Math.floor(v)) + s; } };
export const tid = (s) => { s = Math.max(0, Math.ceil(s)); return s < 60 ? `${s} s` : s < 3600 ? `${Math.ceil(s / 60)} min` : s < 86400 ? `${Math.floor(s / 3600)} h ${Math.ceil(s % 3600 / 60)} min` : `${Math.floor(s / 86400)} d`; };
export function ramarTillCss(){ const r = document.documentElement.style; for(const k of Object.keys(RAMAR)) r.setProperty('--r-' + k, `url(${url('r' + k, RAMAR[k])})`); r.setProperty('--markis', `url(${url('markis', markis)})`); r.setProperty('--hylla', `url(${url('hylla', hylla)})`); for(const f of ['rosa', 'mint', 'gul', 'lila']) r.setProperty('--burk-' + f, `url(${url('burk' + f, () => burk(f))})`); }

// knapp: text, ikon före texten, färg. Trycket sväljs om knappen är grå, men berättar varför (K11)
export function knapp(text, o = {}){
  const b = el('button', 'kn ' + (o.farg || 'mint') + (o.klass ? ' ' + o.klass : ''), o.ikon && ik(o.ikon, o.ipx || 36), el('span', '', text)); b.type = 'button'; if(o.id) b.dataset.id = o.id; if(o.gra) b.classList.add('gra');
  b.addEventListener('click', (e) => { e.stopPropagation(); if(!o.tyst) ljud('klick'); o.pa?.(b); }); return b;
}
export const ikonknapp = (k, namn, pa, o = {}) => { const b = el('button', 'ikn ' + (o.klass || ''), ik(k, o.px || 36)); b.type = 'button'; b.setAttribute('aria-label', namn); if(o.id) b.dataset.id = o.id; b.addEventListener('click', (e) => { e.stopPropagation(); ljud('klick'); pa(b); }); return b; };
// håll inne = upprepa (uppgraderingar)
export function hall(b, f){ let t = null, n = 0; const stopp = () => { clearTimeout(t); t = null; }; const kor = () => { n++; if(!b.isConnected || f(n) === false) return stopp(); t = setTimeout(kor, Math.max(60, 260 - n * 20)); }; b.addEventListener('pointerdown', () => { n = 0; t = setTimeout(kor, 420); }); for(const h of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(h, stopp); return b; }

// ---------- lådan och korten ----------
let lada = null, kort = null; const KO = []; let sparr = () => false, narStangd = () => {}; export const narLadaStangs = (f) => { narStangd = f; };
export const oppen = () => !!(lada || kort); export const ladaNu = () => lada; export const kortNu = () => kort;
export function rutSparr(f){ sparr = f; }
// lådan: titel, ikon och en funktion som fyller kroppen. rita() körs igen när något ändras i spelet.
export function oppnaLada(id, titel, ikon, fyll, o = {}){
  gomBesked();
  if(lada) stangLada(true);
  const kropp = el('div', 'kropp'), sluten = ikonknapp('kryss', L(['Close', 'Stäng']), () => stangLada(), { klass: 'stang', id: 'stang' }), huvud = el('div', 'huvud', ik(ikon, 36), el('h2', '', L(titel)), sluten);
  const l = el('section', 'lada in', huvud, o.topp && o.topp(), kropp, el('div', 'mer', ik('pil', 18))); l.dataset.lada = id; const mer = () => l.classList.toggle('harmer', kropp.scrollHeight > kropp.scrollTop + kropp.clientHeight + 10); kropp.addEventListener('scroll', mer, { passive: true }); const skarm = el('div', 'skarm'); skarm.addEventListener('click', () => { if(!lada?.last) stangLada(); }); $('#ytor').append(skarm, l);
  lada = { id, l, skarm, kropp, rita(){ const y = kropp.scrollTop; kropp.replaceChildren(...[fyll(lada)].flat().filter(Boolean)); kropp.scrollTop = y; mer(); }, stangd: o.stangd, last: false }; lada.rita(); requestAnimationFrame(() => { l.classList.remove('in'); mer(); }); document.body.classList.add('harlada'); return lada;
}
export function stangLada(snabbt){ if(!lada) return; const x = lada; lada = null; document.body.classList.remove('harlada'); x.skarm.remove(); if(snabbt) x.l.remove(); else { x.l.classList.add('in'); setTimeout(() => x.l.remove(), 200); } x.stangd?.(); narStangd(x.id); setTimeout(nastaRuta, 350); }
export const ritaLada = () => lada?.rita();
// kortet i mitten. Bara ett åt gången, resten väntar i kön (K9)
export function oppnaKort(id, innehall, o = {}){
  gomBesked(); stangKort(true); const k = el('section', 'kort in ' + (o.klass || '')), sk = el('div', 'skarm mork'); k.dataset.kort = id; const x = { id, k, sk, stangd: o.stangd }; kort = x; k.append(...[innehall(() => stangKort())].flat().filter(Boolean)); if(o.kryss) k.append(ikonknapp('kryss', L(['Close', 'Stäng']), () => stangKort(), { klass: 'stang', id: 'stangkort' }));
  sk.append(k); sk.addEventListener('click', (e) => { if(e.target === sk && o.kryss) stangKort(); }); $('#ytor').append(sk); requestAnimationFrame(() => k.classList.remove('in')); return x;
}
export function stangKort(snabbt){ if(!kort) return; const x = kort; kort = null; if(snabbt) x.sk.remove(); else { x.k.classList.add('in'); x.sk.style.pointerEvents = 'none'; setTimeout(() => x.sk.remove(), 180); } x.stangd?.(); setTimeout(nastaRuta, 350); }
export function ko(f, forst){ if(forst) KO.unshift(f); else KO.push(f); setTimeout(nastaRuta, 60); }
export function nastaRuta(){ if(!KO.length || oppen() || sparr() || document.hidden) return; const f = KO.shift(); if(f() === false) nastaRuta(); }
export const koLangd = () => KO.length;

// ---------- små besked och belöningar som flyger till sin räknare (K17) ----------
let tT = null; const gomBesked = () => $('#besked').classList.remove('syns');   // rutan får inte täcka det man just öppnade
export function besked(text, ikon){ const b = $('#besked'); b.replaceChildren(...[ikon && ik(ikon, 36), el('span', '', text)].filter(Boolean)); b.classList.add('syns'); clearTimeout(tT); tT = setTimeout(() => b.classList.remove('syns'), 2600); }
let luft = 0; const MAL = { mynt: '#mynt .ik', dia: '#dia .ik', glans: '#mal i', hjarta: '#niva .ik', ros: '[data-id="uppdrag"] .ik' };
export function flyg(typ, x, y, n = 6, klart, till){
  till ||= $(MAL[typ]); const m = till?.getBoundingClientRect(); if(!m) { klart?.(); return; } n = Math.min(n, Math.max(1, 26 - luft)); let kvar = n;
  for(let i = 0; i < n; i++){ const e = ik(typ, 36); e.classList.add('flyg'); luft++; $('#flygyta').append(e); const vx = (Math.random() - .5) * 70, vy = -20 - Math.random() * 46, a = e.animate([{ transform: `translate(${x - 18}px,${y - 18}px) scale(.6)` }, { transform: `translate(${x - 18 + vx}px,${y - 18 + vy}px) scale(1.15)`, offset: .3, easing: 'ease-in' }, { transform: `translate(${m.left + m.width / 2 - 18}px,${m.top + m.height / 2 - 18}px) scale(.8)` }], { duration: 560 + i * 45, easing: 'ease-out' });
    const slut = () => { if(!e.isConnected) return; e.remove(); luft--; if(!--kvar){ klart?.(); } studs(till, typ === 'glans' ? 1.6 : 1.35); }; a.onfinish = slut; setTimeout(slut, 1500 + i * 50); }
}
export function studs(sel, s = 1.35){ const e = typeof sel === 'string' ? $(sel) : sel; e?.animate([{ transform: 'scale(1)' }, { transform: `scale(${s === 1.6 ? '1, 1.5' : s})` }, { transform: 'scale(1)' }], { duration: 180 }); }
// gnistor runt en bild i ett kort
export function glitter(e, n = 12){ const [x, y] = mitt(e); for(let i = 0; i < n; i++){ const s = ik(i % 3 ? 'glans' : 'hjarta', i % 2 ? 36 : 18), a = i / n * 6.283 + Math.random() * .4, r = 70 + Math.random() * 50, b = s.width / 2; s.classList.add('flyg'); $('#flygyta').append(s); const slut = () => s.remove(); s.animate([{ transform: `translate(${x - b}px,${y - b}px) scale(.4)`, opacity: 1 }, { transform: `translate(${x - b + Math.cos(a) * r}px,${y - b + Math.sin(a) * r}px) scale(1)`, opacity: 1, offset: .7 }, { transform: `translate(${x - b + Math.cos(a) * r * 1.1}px,${y - b + Math.sin(a) * r * 1.1 + 14}px) scale(.5)`, opacity: 0 }], { duration: 620 + i * 22, easing: 'ease-out' }).onfinish = slut; setTimeout(slut, 1400); } }
export const mitt = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
export const stapel = (n, m, farg = '') => { const s = el('div', 'stapel ' + farg, el('i')); s.firstChild.style.width = Math.max(0, Math.min(100, n / m * 100)) + '%'; return s; };
