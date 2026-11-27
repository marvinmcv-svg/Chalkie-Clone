import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { IMG, FALLBACK, CUTS, MENU, HOURS, LINKS } from './data.js';
import { DICT } from './i18n.js';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} },
};
let lang = store.get('caudilla-lang') || 'es';

/* ---------------- Assets & links ---------------- */
function hydrateMedia(root = document) {
  $$('[data-src]', root).forEach((img) => {
    img.onerror = () => { if (img.src !== FALLBACK) img.src = FALLBACK; };
    img.src = IMG[img.dataset.src] || img.dataset.src;
  });
  $$('[data-bg]', root).forEach((el) => {
    el.style.backgroundImage = `url("${IMG[el.dataset.bg]}")`;
  });
}
function hydrateLinks() {
  $$('[data-link]').forEach((a) => {
    const k = a.dataset.link;
    if (k === 'phone') { a.href = `tel:${LINKS.phone}`; if (!a.textContent.trim()) a.textContent = LINKS.phoneLabel; }
    else a.href = LINKS[k];
  });
  $('#year').textContent = new Date().getFullYear();
}

/* ---------------- Dynamic content ---------------- */
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
function renderCuts() {
  $('#cuts').innerHTML = CUTS.map((c, i) => `
    <article class="cut">
      <img src="${c.img}" alt="${c.name}" loading="lazy" />
      <span class="cut__n">${ROMAN[i]}.</span>
      <span class="cut__price">Bs. ${c.price}</span>
      <div class="cut__body">
        <h3>${c.name}</h3>
        <h4>${c.en}</h4>
        <p data-es="${c.es}" data-en="${c.enD}">${c.es}</p>
      </div>
    </article>`).join('');
  $$('#cuts img').forEach((img) => (img.onerror = () => { if (img.src !== FALLBACK) img.src = FALLBACK; }));
}

const CARTA_IMG = { compartir: 'carta1', carnes: 'carnes', comfort: 'comfort1', ensaladas: 'ensaladas', acompanar: 'comfort2', postres: 'carta2' };
function renderCarta() {
  $('#carta-tabs').innerHTML = MENU.map((cat, i) => `
    <button class="carta__tab ${i === 0 ? 'is-active' : ''}" role="tab" data-tab="${cat.id}" aria-selected="${i === 0}">
      <span data-es="${cat.es}" data-en="${cat.en}">${cat.es}</span><small>${String(i + 1).padStart(2, '0')}</small>
    </button>`).join('');
  $('#carta-panels').innerHTML = MENU.map((cat, i) => `
    <div class="carta__panel ${i === 0 ? 'is-active' : ''}" role="tabpanel" data-panel="${cat.id}">
      <h3 data-es="${cat.es}" data-en="${cat.en}">${cat.es}</h3>
      ${cat.items.map(([n, p, d]) => `
        <div class="dish">
          <span class="dish__name">${n}</span>
          <span class="dish__price"><small>Bs.</small>${p}</span>
          ${d ? `<span class="dish__desc">${d}</span>` : ''}
        </div>`).join('')}
    </div>`).join('');

  const photo = $('#carta-photo');
  photo.onerror = () => { if (photo.src !== FALLBACK) photo.src = FALLBACK; };
  photo.src = IMG[CARTA_IMG[MENU[0].id]];

  $$('.carta__tab').forEach((tab) => tab.addEventListener('click', () => {
    const id = tab.dataset.tab;
    $$('.carta__tab').forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', t === tab); });
    $$('.carta__panel').forEach((p) => p.classList.toggle('is-active', p.dataset.panel === id));
    const panel = $(`.carta__panel[data-panel="${id}"]`);
    if (!REDUCED) gsap.from($$('.dish, h3', panel), { y: 24, opacity: 0, duration: .7, stagger: .035, ease: 'power3.out' });
    photo.classList.add('is-swapping');
    setTimeout(() => { photo.src = IMG[CARTA_IMG[id]]; photo.onload = () => photo.classList.remove('is-swapping'); }, 300);
    ScrollTrigger.refresh();
  }));
}

function renderHours() {
  $('#hours').innerHTML = HOURS.map((h) => `
    <div><dt data-es="${h.es}" data-en="${h.en}">${h.es}</dt><dd>${h.t.join('<br/>')}</dd></div>`).join('');
}

/* ---------------- i18n ---------------- */
function splitLines(el) {
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map((l) => `<span class="line"><span>${l}</span></span>`).join('');
}
function splitWords(el) {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
}
function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  store.set('caudilla-lang', l);
  $$('[data-i18n]').forEach((el) => {
    const v = DICT[l][el.dataset.i18n];
    if (v == null) return;
    el.innerHTML = v;
    if (el.classList.contains('split')) splitLines(el);
    if (el.classList.contains('quote__text')) splitWords(el);
  });
  $$('[data-es][data-en]').forEach((el) => (el.innerHTML = el.dataset[l]));
  $$('.lang button').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === l));
}

/* ---------------- Embers ---------------- */
class Embers {
  constructor(canvas) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.n = +canvas.dataset.count || 80; this.p = []; this.run = false;
    this.resize(); addEventListener('resize', () => this.resize());
    for (let i = 0; i < this.n; i++) this.p.push(this.spawn(true));
    new IntersectionObserver(([e]) => { e.isIntersecting ? this.start() : (this.run = false); }).observe(canvas);
  }
  resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    this.w = this.c.offsetWidth; this.h = this.c.offsetHeight;
    this.c.width = this.w * d; this.c.height = this.h * d; this.ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  spawn(init) {
    return {
      x: Math.random() * this.w, y: init ? Math.random() * this.h : this.h + 10,
      r: Math.random() * 1.8 + .4, vy: -(Math.random() * .9 + .35), vx: (Math.random() - .5) * .4,
      a: Math.random() * .6 + .3, ph: Math.random() * 6.28, f: Math.random() * .02 + .01,
      hue: 18 + Math.random() * 22,
    };
  }
  start() { if (this.run || REDUCED) return; this.run = true; const tick = () => { if (!this.run) return; this.draw(); requestAnimationFrame(tick); }; tick(); }
  draw() {
    const { ctx } = this; ctx.clearRect(0, 0, this.w, this.h); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < this.p.length; i++) {
      const q = this.p[i]; q.ph += q.f; q.x += q.vx + Math.sin(q.ph) * .35; q.y += q.vy;
      const life = q.y / this.h; const alpha = q.a * Math.min(1, life * 1.4) * (.6 + Math.sin(q.ph * 3) * .4);
      if (q.y < -10 || alpha <= 0.01 && q.y < this.h * .2) { this.p[i] = this.spawn(false); continue; }
      ctx.beginPath(); ctx.fillStyle = `hsla(${q.hue},95%,62%,${alpha * .18})`; ctx.arc(q.x, q.y, q.r * 5, 0, 6.28); ctx.fill();
      ctx.beginPath(); ctx.fillStyle = `hsla(${q.hue + 10},100%,72%,${alpha})`; ctx.arc(q.x, q.y, q.r, 0, 6.28); ctx.fill();
    }
  }
}

/* ---------------- Smooth scroll ---------------- */
let lenis;
function initScroll() {
  if (REDUCED) return;
  lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
function scrollTo(target) {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  lenis ? lenis.scrollTo(el, { offset: 0, duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' });
}

/* ---------------- Chrome: header, nav, cursor ---------------- */
function initChrome() {
  const header = $('#header');
  let last = 0;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    header.classList.toggle('is-hidden', y > last && y > 400 && !document.body.classList.contains('nav-open'));
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });

  const btn = $('#menu-open'), nav = $('#nav'), label = $('.header__menu .label');
  const setNav = (open) => {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open); nav.setAttribute('aria-hidden', !open);
    label.textContent = DICT[lang][open ? 'nav_close' : 'nav_menu'];
    open ? lenis?.stop() : lenis?.start();
  };
  btn.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  addEventListener('keydown', (e) => e.key === 'Escape' && setNav(false));

  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); if (id === '#') return;
    e.preventDefault(); setNav(false);
    setTimeout(() => scrollTo(id === '#top' ? document.body : id), document.body.classList.contains('nav-open') ? 500 : 0);
  }));

  $$('.lang button').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    applyLang(b.dataset.lang);
    label.textContent = DICT[lang][document.body.classList.contains('nav-open') ? 'nav_close' : 'nav_menu'];
    if (entered) { revealCtx?.revert(); initReveals(); ScrollTrigger.refresh(); }
  }));

  const cur = $('.cursor');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const xTo = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' });
    const yTo = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
    addEventListener('mousemove', (e) => { xTo(e.clientX); yTo(e.clientY); });
    document.addEventListener('mouseover', (e) => cur.classList.toggle('is-hover', !!e.target.closest('a, button, .cut, .g')));
  }
}

/* ---------------- Gate & intro ---------------- */
let entered = false;
function heroIntro() {
  const word = $('.hero__word');
  word.innerHTML = [...'CAUDILLA'].map((c) => `<span class="ch">${c}</span>`).join('');
  if (REDUCED) return;
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .fromTo('.hero__img', { scale: 1.35 }, { scale: 1.12, duration: 3.2 }, 0)
    .from('.hero__word .ch', { yPercent: 115, opacity: 0, rotate: 6, duration: 1.8, stagger: .07 }, .2)
    .from('.hero__kicker', { y: 20, opacity: 0, duration: 1.2 }, .5)
    .from('.hero__script', { opacity: 0, y: 30, filter: 'blur(10px)', duration: 1.8 }, 1)
    .from('.hero__loc, .hero__scroll', { opacity: 0, y: 16, duration: 1.2, stagger: .1 }, 1.3)
    .fromTo('.header', { yPercent: -100, autoAlpha: 0, transition: 'none' }, { yPercent: 0, autoAlpha: 1, duration: 1.4, clearProps: 'all' }, 1.1);
}
function enter(instant) {
  if (entered) return; entered = true;
  store.set('caudilla-entered', '1');
  const gate = $('#gate');
  const done = () => { gate.remove(); document.body.classList.remove('is-locked'); lenis?.start(); initReveals(); initFire(); ScrollTrigger.refresh(); };
  heroIntro();
  if (instant || REDUCED) return done();
  gsap.timeline({ onComplete: done })
    .to('.gate__inner', { y: -30, opacity: 0, duration: .8, ease: 'power3.in' })
    .to(gate, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=.2');
}
function initGate() {
  if (store.get('caudilla-entered')) { enter(true); return; }
  new Embers($('.gate .embers')).start();
  if (!REDUCED) gsap.from('.gate__inner > *', { y: 26, opacity: 0, duration: 1.4, stagger: .12, ease: 'expo.out', delay: .2 });
  $('#gate-enter').addEventListener('click', () => enter(false));
}

/* ---------------- Scroll choreography ---------------- */
let revealCtx;
function initReveals() {
  if (REDUCED) { $$('.quote__text .w').forEach((w) => (w.style.opacity = 1)); return; }
  revealCtx = gsap.context(() => {
    // hero parallax
    gsap.to('.hero__img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__content', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    $$('.split').forEach((el) => gsap.from($$('.line > span', el), {
      yPercent: 110, rotate: 2.5, duration: 1.5, stagger: .12, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    }));
    $$('.kicker, .chapter').forEach((el) => gsap.from(el, { opacity: 0, x: -20, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    $$('.fade').forEach((el) => gsap.from(el, { opacity: 0, y: 40, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    $$('.reveal-img').forEach((fig) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 82%' } });
      tl.fromTo(fig, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut' })
        .fromTo($('img', fig), { scale: 1.35 }, { scale: 1.05, duration: 2.2, ease: 'expo.out' }, '<.2');
      gsap.to($('img', fig), { yPercent: -6, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.from('.story__script', { opacity: 0, y: 40, rotate: -14, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: '.story__media', start: 'top 40%' } });

    $$('[data-count]').forEach((el) => {
      const to = parseFloat(el.dataset.count), dec = to % 1 ? 1 : 0, suf = el.dataset.suffix || '';
      const o = { v: 0 };
      gsap.to(o, { v: to, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => (el.textContent = o.v.toFixed(dec) + suf) });
    });

    // quote: words light up while scrolling
    gsap.to('.quote__text .w', { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: '.quote', start: 'top 70%', end: 'center 45%', scrub: true } });
    gsap.fromTo('.quote__bg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.quote', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.visit__bg', { yPercent: -6, scale: 1.1 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'bottom top', scrub: true } });

    $$('.g').forEach((g, i) => gsap.from(g, { opacity: 0, y: 60 + (i % 3) * 30, duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: g, start: 'top 92%' } }));
    gsap.from('.footer__word', { yPercent: 40, opacity: 0, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 85%' } });
  });
}

function initFire() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)', () => {
    const track = $('#cuts');
    const dist = () => track.scrollWidth - (innerWidth - track.getBoundingClientRect().left) + 10;
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.fire', pin: '.fire__pin', start: 'top top', end: () => '+=' + dist(), scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => gsap.set('.fire__progress i', { width: s.progress * 100 + '%' }) },
    });
    $$('.cut').forEach((c, i) => gsap.from(c, { opacity: 0, x: 120, duration: 1.4, delay: i * .08, ease: 'expo.out', scrollTrigger: { trigger: '.fire', start: 'top 60%' } }));
  });
}

/* ---------------- Boot ---------------- */
renderCuts();
renderCarta();
renderHours();
hydrateMedia();
hydrateLinks();
applyLang(lang);
initScroll();
initChrome();
$$('.embers').forEach((c) => { if (!c.closest('.gate')) new Embers(c); });
initGate();
addEventListener('load', () => ScrollTrigger.refresh());
