// Guiden: spelaren gör det riktiga i salongen, ett tryck i taget. Allt utom målet är nedtonat, fel tryck skakar målet, och
// ett steg går vidare först när saken har hänt. Fem delar: ta emot, få betalt, ställa ut, spegeln och anställa.
import { L } from './i18n.js';
import { $, el, ik, bild, knapp, stangLada, stangKort } from './ui.js';
import { ljud } from './ljud.js';
import { h } from './plattform.js';
import { portratt } from './folk.js';
import { ikon } from './ikon.js';
export class Guide {
  constructor(sal, scen, o){ this.s = sal; this.sc = scen; this.o = o; this.i = -1; this.pa = false; }
  start(om = false){
    const S = this.s; this.om = om; this.pa = true; S.guidad = true; stangLada(true); stangKort(true); S.kunder.length = 0; S.hogar.length = 0; S.duKo = []; for(const a of S.arb) a.kund = null; this.sc.aka(70, true); this.sc.lasKamera = true;
    const G = $('#guide'); this.hal = el('div', 'dim'); this.ring = el('div', 'ring'); this.pek = el('div', 'pek', ik('pil', 36)); this.tal = el('div', 'tal'); G.replaceChildren(this.hal, this.ring, this.pek, this.tal); G.classList.add('pa'); this.hal.onclick = () => { if(this.steg?.nasta) return; this.ring.classList.remove('fel'); void this.ring.offsetWidth; this.ring.classList.add('fel'); ljud('oj'); };
    this.gast = S.nyKund({ vill: ['klipp'] }); this.gast.x = 120; this.gast.ut = { hy: 1, fr: 0, hf: 2, kl: 4, roll: null }; this.ga(0);
  }
  // varje steg: del (0–4), text, mål (en ruta på skärmen eller null = vänta), klart(), forst()
  lista(){ const S = this.s, sc = this.sc, varld = (typ, o, r = 25) => { const p = sc.skarm(typ, o); return { x: p.x - r, y: p.y - r, w: r * 2, h: r * 2 }; }, dom = (sel) => { const e = $(sel); if(!e) return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.x - 3, y: r.y - 3, w: r.width + 6, h: r.height + 6 } : null; };
    // omspel, eller omstart mitt i guiden: det som redan är gjort eller inte går att göra hoppas över, annars fastnar man
    const fullt = () => S.antal('klipp') >= 4, harHjalp = () => S.S.rum.klipp.pers > 0 && (S.S.rum.klipp.pers >= S.antal('klipp') || S.S.mynt < S.prisPers('klipp'));
    return [
      { del: 0, text: ['Your very first guest! Tap to check them in.', 'Din allra första kund! Tryck för att checka in.'], mal: () => this.gast.lage === 'disk' && varld('disk'), klart: () => !['ute', 'tilldisk', 'disk'].includes(this.gast.lage) },
      { del: 0, text: ['They want a haircut. Tap the guest and pick up your scissors!', 'Kunden vill klippa sig. Tryck på kunden och ta fram saxen!'], mal: () => this.gast.lage === 'vill' && varld('kund', this.gast), klart: () => this.gast.lage === 'jobb' || !this.s.kunder.includes(this.gast) || this.gast.glad },
      { del: 1, text: ['Done! Tap the coins on the chair.', 'Klart! Tryck på mynten vid stolen.'], mal: () => S.hogar[0] && varld('hog', S.hogar[0]), klart: () => this.plock, efter: () => { const b = Math.max(0, S.prisStol('klipp') - S.S.mynt); if(b){ S.fa(b); } } },
      { del: 2, text: ['You can afford another chair. Open Build!', 'Du har råd med en stol till. Öppna Bygg!'], hoppa: fullt, mal: () => dom('[data-id="bygg"]'), klart: () => $('[data-lada="rum"]') },
      { del: 2, text: ['Buy a styling chair.', 'Köp en frisörstol.'], hoppa: fullt, mal: () => dom('[data-id="nystol"]'), klart: () => sc.stallning },
      { del: 2, text: ['Where should it stand? You choose!', 'Var ska den stå? Du bestämmer!'], hoppa: fullt, mal: () => { if(!sc.stallning) return null; const R = sc.stallning.lediga.map((i) => varld('plats', { k: 'klipp', i }, 34)), x = Math.min(...R.map((r) => r.x)), y = Math.min(...R.map((r) => r.y)); return { x, y, w: Math.max(...R.map((r) => r.x + r.w)) - x, h: Math.max(...R.map((r) => r.y + r.h)) - y }; }, klart: () => S.antal('klipp') > this.stolar },
      { del: 3, text: ['This guest wants a whole new look. Tap the mirror!', 'Den här kunden vill ha en helt ny stil. Tryck på spegeln!'], forst: () => { this.gast2 = S.nyKund({ vill: ['klipp'] }); this.gast2.ut = { hy: 3, fr: 0, hf: 0, kl: 2, roll: null }; this.gast2.x = 110; }, mal: () => { const k = this.gast2; if(k.lage === 'disk') S.incheckning(k, false); if(k.lage === 'vill' && !k.spegel){ S.spegla(k); k.vantat = -1e6; } return k.spegel && varld('kund', k); }, klart: () => $('[data-kort="spegel"]') },
      { del: 3, tyst: true, text: null, mal: () => null, klart: () => !$('[data-kort="spegel"]') && this.gast2.stylad },
      { del: 3, text: ['A new look pays the most. Tap the coins!', 'En ny stil ger bäst betalt. Tryck på mynten!'], forst: () => { this.plock = false; }, mal: () => S.hogar[0] && varld('hog', S.hogar[0]), klart: () => this.plock, efter: () => { const b = Math.max(0, S.prisPers('klipp') - S.S.mynt); if(b && !S.S.rum.klipp.pers) S.fa(b); } },
      { del: 4, text: ['Time to get some help. Open Staff!', 'Nu behöver du hjälp. Öppna Personal!'], hoppa: harHjalp, mal: () => dom('[data-id="personal"]'), klart: () => $('[data-lada="personal"]') },
      { del: 4, text: ['Hire your first stylist.', 'Anställ din första frisör.'], hoppa: harHjalp, forst: () => { this.pers = S.S.rum.klipp.pers; }, mal: () => dom('[data-id="anstall-klipp"]'), klart: () => S.S.rum.klipp.pers > this.pers },
      { del: 4, text: ['Every happy guest fills this bar with sparkle. Fill it to unlock new rooms, all the way to a spa by the lake!', 'Varje nöjd kund fyller stapeln med glans. Fyll den så låser du upp nya rum, ända till ett spa vid sjön!'], forst: () => { stangLada(); S.S.guide = 1; }, nasta: true, mal: () => dom('#mal'), klart: () => this.ok },
    ]; }
  ga(i){
    const l = this.l ||= this.lista(); this.i = i; if(i >= l.length) return this.slut(false); const s = this.steg = l[i]; if(i === 5) this.stolar = this.s.antal('klipp'); if(s.hoppa?.()) return this.ga(i + 1); s.forst?.(); this.vant = 0; h('guide_steg_' + (i + 1)); this.sistMal = '';
    if(s.tyst){ $('#guide').classList.remove('pa'); return; } $('#guide').classList.add('pa');
    const steg = el('div', 'steg', [0, 1, 2, 3, 4].map((d) => el('i', d <= s.del ? 'pa' : ''))), hoppa = el('button', 'hoppa', L(['Skip', 'Hoppa över'])); hoppa.dataset.id = 'hoppa'; hoppa.onclick = (e) => { e.stopPropagation(); ljud('klick'); this.slut(true); };
    this.tal.replaceChildren(bild('duP', () => portratt({ hy: 1, fr: 3, hf: 0, kl: 0 }, true), 2), el('div', '', el('div', '', L(s.text)), el('div', 'fot', steg, s.nasta ? knapp(L(['Let\'s go!', 'Nu kör vi!']), { farg: 'rosa', id: 'guideklar', pa: () => { this.ok = true; } }) : hoppa)));
  }
  handelse(typ){ if(typ === 'plockad') this.plock = true; }
  steg_(dt){
    if(!this.pa) return; const s = this.steg; if(s.klart()){ s.efter?.(); return this.ga(this.i + 1); } if(s.tyst) return; const m = s.mal(), H = innerHeight, W = innerWidth; this.vant += dt; const syns = m && m.w; this.ring.style.display = this.pek.style.display = syns ? '' : 'none'; this.hal.style.opacity = syns ? 1 : .001; this.tal.style.visibility = syns || this.vant > 8 ? '' : 'hidden';
    const v = syns ? [m.x, m.y, m.w, m.h].map(Math.round) : [0, 0, 0, 0], n = v.join(); if(n === this.sistMal) return; this.sistMal = n; const [x, y, w, b] = v;
    this.hal.style.clipPath = syns ? `polygon(evenodd, 0 0, ${W}px 0, ${W}px ${H}px, 0 ${H}px, 0 0, ${x}px ${y}px, ${x + w}px ${y}px, ${x + w}px ${y + b}px, ${x}px ${y + b}px, ${x}px ${y}px)` : 'none';
    if(syns){ Object.assign(this.ring.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: b + 'px' }); const upp = y > 190; this.pek.style.left = x + w / 2 - 18 + 'px'; this.pek.style.top = (upp ? y - 46 : y + b + 8) + 'px'; this.pek.firstChild.style.transform = upp ? '' : 'rotate(180deg)'; const th = this.tal.offsetHeight || 110, o = y + b / 2 > H * .5 ? y - th - 60 : y + b + 58; this.tal.style.top = Math.max(60, Math.min(H - th - 20, o)) + 'px'; this.tal.style.bottom = ''; } else { this.tal.style.top = Math.round(H * .62) + 'px'; }
  }
  slut(hoppad){
    this.pa = false; $('#guide').classList.remove('pa'); this.s.guidad = false; this.sc.lasKamera = false; this.sc.stallning = null; document.body.classList.remove('staller'); stangLada(true); if(hoppad) stangKort(true); for(const k of this.s.kunder) if(k.spegel) k.vantat = 0; this.l = null; this.ok = false; this.plock = false;
    if(!this.om){ if(hoppad) this.s.fa(Math.max(0, 95 - this.s.S.mynt)); h(hoppad ? 'guide_hoppad' : 'intro_klar'); } this.s.S.guide = 1; this.o.klar?.(hoppad, this.om);
  }
}
