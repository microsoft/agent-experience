/* DevAX reel: one paused GSAP timeline, seeked frame by frame by render.mjs.
   Scene changes sit on the bar lines of the 96 BPM score in audio.mjs (bar k starts at BAR0 + k * BAR). */
gsap.registerPlugin(CustomEase);

const FPS = 30;
const DUR = 90;
const W = 1920;
const BPM = 96;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const BAR0 = 0;
const bar = (k) => BAR0 + k * BAR;
const INK = { light: '#0e1114', dark: '#e6e9ec', yellow: '#0e1114' };

const tl = gsap.timeline({ paused: true });
const SFX = [];
const SECTIONS = [];
const sfx = (type, t, o = {}) => SFX.push({ type, t: +t.toFixed(4), ...o });
const $ = (s, r = document) => (typeof s === 'string' ? r.querySelector(s) : s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

CustomEase.create('slam', 'M0,0 C0.5,0 0.8,0.2 1,1');

function hash(a, b) {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function splitWords(root) {
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 3) {
        if (!child.textContent.trim()) continue;
        const frag = document.createDocumentFragment();
        for (const part of child.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) frag.append(document.createTextNode(' '));
          else {
            const w = document.createElement('span');
            w.className = 'w';
            const wi = document.createElement('span');
            wi.className = 'wi';
            wi.textContent = part;
            w.append(wi);
            frag.append(w);
          }
        }
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && !child.classList.contains('hlbg')) walk(child);
    }
  };
  walk(root);
}

function words(el, t, { stagger = 0.07, dur = 0.8 } = {}) {
  const targets = $$('.wi', $(el));
  tl.fromTo(targets, { yPercent: 115 }, { yPercent: 0, duration: dur, ease: 'power4.out', stagger }, t);
}
function wordsOut(el, t, { stagger = 0.015, dur = 0.45 } = {}) {
  tl.to($$('.wi', $(el)), { yPercent: -115, duration: dur, ease: 'power3.in', stagger }, t);
}

// Content inside .mL / .mR slides out from behind the baseline.
function emerge(el, t, dur = 0.9) {
  el = $(el);
  const side = el.classList.contains('mL') ? 1 : -1;
  tl.fromTo($('.in', el), { xPercent: 100 * side, x: 72 * side }, { xPercent: 0, x: 0, duration: dur, ease: 'expo.out' }, t);
}
function retreat(el, t, dur = 0.45) {
  el = $(el);
  const side = el.classList.contains('mL') ? 1 : -1;
  tl.to($('.in', el), { xPercent: 100 * side, x: 72 * side, duration: dur, ease: 'expo.in' }, t);
}

function swipe(hl, t, dur = 0.45, textColor) {
  hl = $(hl);
  tl.fromTo($('.hlbg', hl), { scaleX: 0 }, { scaleX: 1, duration: dur, ease: 'power2.inOut' }, t);
  if (textColor) tl.to(hl, { color: textColor, duration: 0.15 }, t + dur * 0.4);
  sfx('swipe', t);
}

const GL = '0123456789#%+/<>=';
function scramble(el, text, t, dur = 0.45) {
  el = $(el);
  const o = { p: 0 };
  const n = text.length;
  tl.fromTo(
    o,
    { p: 0 },
    {
      p: 1,
      duration: dur,
      ease: 'none',
      onUpdate() {
        const p = o.p;
        const frame = Math.floor(p * dur * FPS);
        let s = '';
        for (let i = 0; i < n; i++) {
          const c = text[i];
          if (c === ' ' || p >= 0.3 + (i / n) * 0.7) s += c;
          else s += GL[Math.floor(hash(i + n * 7, frame) * GL.length)];
        }
        el.textContent = s;
      },
    },
    t,
  );
}

function shake(el, t, amp = 12) {
  tl.to($(el), { keyframes: { x: [0, -amp, amp * 0.8, -amp * 0.5, amp * 0.3, 0] }, duration: 0.32, ease: 'none' }, t);
}

// Lands exactly at `land`, so stamps can hit on the beat.
function stampIn(el, land, rot = -6) {
  tl.fromTo(
    $(el),
    { autoAlpha: 0, scale: 2.6, rotation: rot - 10 },
    { autoAlpha: 1, scale: 1, rotation: rot, duration: 0.26, ease: 'slam' },
    land - 0.26,
  );
  sfx('stamp', land);
}

function fadeUp(el, t, dist = 24, dur = 0.6) {
  tl.fromTo($(el), { autoAlpha: 0, y: dist }, { autoAlpha: 1, y: 0, duration: dur, ease: 'power3.out' }, t);
}

function lineTo(x, t, dur = 0.6) {
  tl.to('#lineWrap', { x, duration: dur, ease: 'expo.inOut' }, t);
}

function drift(id, t0, t1, to = 1.03) {
  tl.fromTo(`${id} .cam`, { scale: 1 }, { scale: to, duration: t1 - t0, ease: 'none' }, t0);
}

// Transitions: the new scene is revealed from the baseline, or pushes the old one away.
let current = null;
let z = 1;
function enter(id, t, { type = 'cut', dur = 0.6, theme = 'light' } = {}) {
  const el = $(id);
  const x = parseFloat(getComputedStyle(el).getPropertyValue('--x'));
  const prev = current;
  tl.set(el, { visibility: 'visible', zIndex: ++z }, t);
  if (type === 'split') {
    tl.fromTo(el, { clipPath: `inset(0px ${W - x}px 0px ${x}px)` }, { clipPath: 'inset(0px 0px 0px 0px)', duration: dur, ease: 'expo.inOut' }, t);
  } else if (type === 'up') {
    tl.fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: dur, ease: 'expo.inOut' }, t);
    if (prev) tl.fromTo(prev, { yPercent: 0 }, { yPercent: -28, duration: dur, ease: 'expo.inOut' }, t);
  } else if (type === 'left') {
    tl.fromTo(el, { xPercent: 100 }, { xPercent: 0, duration: dur, ease: 'expo.inOut' }, t);
    if (prev) tl.fromTo(prev, { xPercent: 0 }, { xPercent: -30, duration: dur, ease: 'expo.inOut' }, t);
  } else dur = 0;
  if (type !== 'cut') sfx('whoosh', t, { dur });
  if (prev) tl.set(prev, { visibility: 'hidden' }, t + dur + 0.001);
  SECTIONS.push({ theme, swap: t + dur / 2 });
  current = el;
}

$$('[data-split]').forEach(splitWords);

/* ---------- The claim: bars 0–4 ---------- */
gsap.set('#sClaim', { visibility: 'visible', zIndex: 1 });
gsap.set('#lineWrap', { x: 960 });
SECTIONS.push({ theme: 'light', swap: 0 });
current = $('#sClaim');
tl.fromTo('#line', { scaleY: 0 }, { scaleY: 1, duration: 1.0, ease: 'expo.inOut' }, 0.1);
tl.fromTo('#ruler', { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: 'expo.inOut' }, 0.2);
words('#sClaim .L', 0.9);
tl.to('#guess', { keyframes: { rotation: [0, -7, 6, -5, 4, -2, 0], x: [0, -8, 8, -5, 4, -2, 0], ease: 'none' }, duration: 1.0, ease: 'none' }, 2.5);
emerge('#sClaim .mR', bar(1) + BEAT * 2);
swipe('#sClaim .hl', bar(2), 0.5);
drift('#sClaim', 0, bar(4));
wordsOut('#sClaim .L', bar(4) - 0.55);
retreat('#sClaim .mR', bar(4) - 0.5);

/* ---------- The shift: bars 4–6 ---------- */
lineTo(730, bar(4) - 0.5);
enter('#sShift', bar(4));
words('#sShift .lab', bar(4) + 0.1, { stagger: 0.05 });
words('#sShift .big', bar(4) + 0.4, { stagger: 0.12, dur: 0.9 });
drift('#sShift', bar(4), bar(6) + 0.3);

/* ---------- The symptom: bars 6–10 ---------- */
enter('#sSymptom', bar(6) - 0.3, { type: 'up', theme: 'dark' });
gsap.set('#sSymptom .tl, #pkg, #stamp1, #saw, #got', { autoAlpha: 0 });
tl.fromTo('#term', { y: 40 }, { y: 0, duration: 0.8, ease: 'expo.out' }, bar(6) - 0.05);
fadeUp('#saw', bar(6) + 0.25, 16, 0.5);
{
  const text = 'Create a SharePoint Framework web part';
  const o = { n: 0 };
  const el = $('#tType');
  const t0 = bar(6) + 0.65;
  const per = 0.028;
  tl.fromTo(o, { n: 0 }, { n: text.length, duration: text.length * per, ease: 'none', onUpdate: () => (el.textContent = text.slice(0, Math.floor(o.n))) }, t0);
  for (let i = 0; i < text.length; i++) if (text[i] !== ' ') sfx('key', t0 + i * per, { v: i });
  tl.set('#caret', { autoAlpha: 0 }, bar(6) + BEAT * 3 - 0.1);
}
$$('#sSymptom .tl').forEach((ln, i) => {
  const t = bar(6) + BEAT * (3 + i);
  tl.fromTo(ln, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.3, ease: 'power2.out' }, t);
  sfx('blip', t, { i });
});
// Reveal on the downbeat of bar 8.
tl.to('#term', { opacity: 0.25, duration: 0.5 }, bar(8));
tl.to('#saw', { autoAlpha: 0, y: -16, duration: 0.3 }, bar(8));
fadeUp('#got', bar(8) + 0.15, 16, 0.5);
tl.fromTo('#pkg', { autoAlpha: 0, y: 90 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'expo.out' }, bar(8));
swipe('#verHl', bar(8) + BEAT, 0.35, '#0e1114');
stampIn('#stamp1', bar(8) + BEAT * 2, -6);
shake('#sSymptom', bar(8) + BEAT * 2, 14);
words('#symCap', bar(8) + BEAT * 3, { stagger: 0.07 });

/* ---------- The stakes: bars 10–13 ---------- */
lineTo(960, bar(10) - 0.6);
enter('#sStakes', bar(10) - 0.25, { type: 'split', dur: 0.5 });
words('#sStakes .L', bar(10) + 0.15, { stagger: 0.09 });
words('#sStakes .R', bar(10) + 0.7, { stagger: 0.08 });
swipe('#stakeHl', bar(11), 0.5);
drift('#sStakes', bar(10), bar(13));
wordsOut('#sStakes .L', bar(13) - 0.65);
wordsOut('#sStakes .R', bar(13) - 0.6);

/* ---------- Call it: bars 13–20 ---------- */
enter('#sCall', bar(13) - 0.3, { type: 'left' });
emerge('#sCall .mL', bar(13) + 0.15);
emerge('#sCall .mR', bar(13) + 0.23);
fadeUp('#axD', bar(13) + 0.65, 0);
fadeUp('#axL', bar(13) + 0.65, 0);
gsap.set('#sCall .card, #sCall .figblock, #sCall .tag', { autoAlpha: 0 });
gsap.set('#sCall .vbar', { scaleX: 0 });
[
  ['#c1', '#f1', '#b1', -1, 14],
  ['#c2', '#f2', '#b2', 1, 17],
].forEach(([c, f, b, dir, k]) => {
  const B = bar(k);
  const V = B + BEAT * 6;
  tl.fromTo(c, { autoAlpha: 0, y: 70, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, B);
  sfx('card', B);
  tl.fromTo('#lineWrap', { '--g': 1 }, { '--g': 0, duration: 0.3, ease: 'power2.out' }, B);
  // The undecided card hovers on the baseline while the viewer makes their call.
  tl.to(c, { keyframes: { rotation: [0, -1.2, 1.2, -0.7, 0.4, 0], x: [0, -12, 12, -7, 4, 0], ease: 'sine.inOut' }, duration: 1.6 }, B + 0.9);
  tl.to(c, { x: dir * 452, duration: 0.4, ease: 'power4.inOut' }, V - 0.4);
  tl.to('#lineWrap', { '--g': 1, duration: 0.3, ease: 'power2.in' }, V - 0.4);
  stampIn($('.tag', $(c)), V, dir < 0 ? -5 : 4);
  shake('#callCam', V, 10);
  tl.fromTo(b, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'expo.out' }, V - 0.05);
  tl.fromTo(f, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4 }, V);
  const fig = $('.fig', $(f));
  scramble(fig, fig.dataset.fig, V, 0.4);
  const out = B + BAR * 3 - 0.45;
  tl.to(c, { x: dir * 1500, autoAlpha: 0, duration: 0.45, ease: 'expo.in' }, out);
  tl.to(f, { autoAlpha: 0, y: -30, duration: 0.35, ease: 'power2.in' }, out + 0.05);
  tl.to(b, { scaleX: 0, duration: 0.4, ease: 'expo.in' }, out + 0.05);
});

/* ---------- DevAX: bars 20–23 ---------- */
lineTo(800, bar(20) - 0.4, 0.55);
enter('#sDevax', bar(20) - 0.25, { type: 'split', dur: 0.5 });
emerge('#sDevax .mL', bar(20) + 0.05, 1.0);
emerge('#sDevax .mR', bar(20) + 0.05, 1.0);
fadeUp('#dxTag', bar(20) + 0.6, 16, 0.5);
$$('#dxVals .line').forEach((ln, i) => {
  const t = bar(20) + BEAT * (2 + i);
  tl.fromTo(ln, { autoAlpha: 0, x: -50 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'expo.out' }, t);
});
swipe('#dxHl', bar(20) + BEAT * 5, 0.45);
drift('#sDevax', bar(20), bar(23));

/* ---------- The proof: bars 23–27 ---------- */
lineTo(730, bar(23) - 0.65);
enter('#sProof', bar(23) - 0.3, { type: 'up', theme: 'dark' });
{
  const grid = $('#grid');
  for (let i = 0; i < 85; i++) {
    const c = document.createElement('div');
    c.className = 'cell' + (i >= 80 ? ' new' : '');
    c.append(document.createElement('i'));
    grid.append(c);
  }
}
const cells = $$('#grid .cell');
const fills = cells.map((c) => $('i', c));
gsap.set('#pfW2, #pfSay', { autoAlpha: 0 });
gsap.set(cells, { scale: 0 });
const P = bar(23);
words('#pfHead .lab', P + 0.2, { stagger: 0.05 });
words('#pfHead .h2', P + 0.3, { stagger: 0.09 });
fadeUp('#pfW1', P + 0.35, 20, 0.4);
scramble('#pfNum', '30/80', P + 0.45, 0.45);
fadeUp('#pfLab', P + 0.65, 0, 0.5);
tl.fromTo(cells.slice(0, 80), { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2)', stagger: 0.008 }, P + 0.45);
tl.fromTo(fills.slice(0, 30), { scaleY: 0 }, { scaleY: 1, duration: 0.25, ease: 'power2.out', stagger: 0.025 }, P + 1.25);
// After: the docs fix lands on the downbeat of bar 25.
const R = bar(24) + BEAT * 2;
const LAND = bar(25);
tl.to('#pfW1', { autoAlpha: 0, y: -20, duration: 0.3 }, R - 0.1);
fadeUp('#pfW2', R, 20, 0.4);
sfx('riser', R, { dur: LAND - R });
tl.fromTo(cells.slice(80), { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2)', stagger: 0.05 }, R + 0.1);
{
  const o = { p: 0 };
  const el = $('#pfNum');
  tl.fromTo(o, { p: 0 }, { p: 1, duration: LAND - R - 0.1, ease: 'power2.inOut', onUpdate() { el.textContent = `${Math.round(30 + 53 * o.p)}/${Math.round(80 + 5 * Math.min(1, o.p * 3))}`; } }, R + 0.1);
}
tl.fromTo(fills.slice(30, 83), { scaleY: 0 }, { scaleY: 1, duration: 0.25, ease: 'power2.out', stagger: 0.019 }, R + 0.1);
sfx('impact', LAND);
tl.to('#pfNum', { color: '#ffe14d', duration: 0.15 }, LAND - 0.05);
tl.to(fills.slice(0, 83), { backgroundColor: '#ffe14d', duration: 0.3, stagger: 0.003 }, LAND - 0.05);
tl.fromTo('#pfNum', { scale: 1.12 }, { scale: 1, duration: 0.5, ease: 'expo.out', transformOrigin: '0% 60%' }, LAND);
shake('#sProof .cam', LAND, 10);
tl.to('#pfHead', { autoAlpha: 0, y: -40, duration: 0.4, ease: 'power2.in' }, LAND + 0.25);
tl.set('#pfSay', { autoAlpha: 1 }, LAND + 0.6);
words('#pfSay .h2', LAND + 0.65, { stagger: 0.09 });
words('#pfSay .body', LAND + BEAT * 2, { stagger: 0.06 });

/* ---------- Two ways in: bars 27–30 ---------- */
lineTo(960, bar(27) - 0.6);
enter('#sWays', bar(27) - 0.25, { type: 'split', dur: 0.5 });
emerge('#sWays .mL', bar(27) + 0.15);
emerge('#sWays .mR', bar(27) + 0.23);
[['#wL', 40, bar(27) + BEAT * 2], ['#wR', -40, bar(28)]].forEach(([id, dx, t0]) => {
  tl.fromTo(`${id} .h2`, { autoAlpha: 0, x: dx }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'expo.out' }, t0);
  $$(`${id} .chip`).forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, t0 + 0.35 + i * 0.09));
});
gsap.set('#oneM', { autoAlpha: 0 });
stampIn('#oneM', bar(29), -3);
drift('#sWays', bar(27), bar(30));

/* ---------- The playbook: bars 30–33 ---------- */
lineTo(640, bar(30) - 0.6);
enter('#sBook', bar(30) - 0.25, { type: 'split', theme: 'yellow', dur: 0.55 });
sfx('impact', bar(30), { soft: true });
words('#sBook .L', bar(30) + 0.2, { stagger: 0.05 });
words('#sBook .h1', bar(30) + 0.3, { stagger: 0.09 });
words('#pbSub', bar(30) + BEAT * 3, { stagger: 0.07 });
fadeUp('#pbUrl', bar(31) + BEAT, 20);
drift('#sBook', bar(30), bar(33));

/* ---------- End: bar 33 – 90 s ---------- */
lineTo(960, bar(33) - 0.65);
enter('#sEnd', bar(33) - 0.25, { type: 'split', theme: 'dark', dur: 0.5 });
emerge('#sEnd .mL', bar(33) + 0.05, 1.0);
emerge('#sEnd .mR', bar(33) + 0.05, 1.0);
gsap.set('#finL, #finUrl', { autoAlpha: 0 });
fadeUp('#finL', bar(33) + 0.85, 0);
fadeUp('#finUrl', bar(33) + 1.0, 20);
swipe('#finHl', bar(33) + 1.6, 0.5, '#0e1114');
drift('#sEnd', bar(33), 89.2, 1.02);
tl.to('#sEnd .cam', { autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, 89.0);
tl.to('#ruler', { scaleY: 0, duration: 0.6, ease: 'expo.in', transformOrigin: '50% 50%' }, 89.15);
tl.to('#line', { scaleY: 0, duration: 0.7, ease: 'expo.in', transformOrigin: '50% 50%' }, 89.2);
tl.set({}, {}, DUR);

/* ---------- Seek API ---------- */
const lineWrap = $('#lineWrap');
const ordered = [...SECTIONS].sort((a, b) => a.swap - b.swap);
function themeAt(t) {
  let s = ordered[0];
  for (const x of ordered) if (x.swap <= t) s = x;
  lineWrap.style.color = INK[s.theme];
}

window.__meta = { fps: FPS, duration: DUR, bpm: BPM, bar0: BAR0, sfx: SFX };
window.__seek = (t) => {
  tl.seek(t, false);
  themeAt(t);
};
window.__ready = document.fonts.ready.then(() => {
  // Centre the word gap of the "One method" stamp on the baseline.
  const om = $('#oneM');
  const cs = getComputedStyle(om);
  const space = 0.6 * parseFloat(cs.fontSize);
  gsap.set(om, { x: -(parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth) + $('#om1').offsetWidth + space / 2) });
  window.__seek(0);
  return true;
});
// Live preview: open with #play to watch in real time, or #t=42.5 to freeze a frame.
if (location.hash.startsWith('#t=')) window.__ready.then(() => window.__seek(parseFloat(location.hash.slice(3))));
if (location.hash === '#play') {
  window.__ready.then(() => {
    const start = performance.now();
    const loop = () => {
      const t = Math.min((performance.now() - start) / 1000, DUR);
      window.__seek(t);
      if (t < DUR) requestAnimationFrame(loop);
    };
    loop();
  });
}
