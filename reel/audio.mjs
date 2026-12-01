// Synthesises the reel's soundtrack from scratch: a driving 96 BPM synthwave/electro track in F# minor → A major,
// arranged bar by bar to the scene timings in reel.js (bar k starts at meta.bar0 + k * BAR).
import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, dirname, resolve } from 'node:path';

const SR = 44100;
const TAU = Math.PI * 2;
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const cents = (c) => 2 ** (c / 1200);

function mulberry(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// State-variable filter (Cytomic/Simper). run() updates .lp/.bp/.hp.
class SVF {
  constructor() {
    this.a = this.b = this.lp = this.bp = this.hp = 0;
  }
  run(x, fc, q = 0.707) {
    const g = Math.tan((Math.PI * Math.min(Math.max(fc, 20), SR * 0.45)) / SR);
    const k = 1 / q;
    const a1 = 1 / (1 + g * (g + k));
    const a2 = g * a1;
    const a3 = g * a2;
    const v3 = x - this.b;
    const v1 = a1 * this.a + a2 * v3;
    const v2 = this.b + a2 * this.a + a3 * v3;
    this.a = 2 * v1 - this.a;
    this.b = 2 * v2 - this.b;
    this.lp = v2;
    this.bp = v1;
    this.hp = x - k * v1 - v2;
    return this;
  }
}
// 24 dB/oct low-pass: two cascaded SVFs with Butterworth Qs, plus optional resonance.
class LP4 {
  constructor() {
    this.f1 = new SVF();
    this.f2 = new SVF();
  }
  run(x, fc, res = 0) {
    return this.f2.run(this.f1.run(x, fc, 0.54).lp, fc, 1.31 + res * 4).lp;
  }
}

function blep(p, dt) {
  if (p < dt) {
    p /= dt;
    return p + p - p * p - 1;
  }
  if (p > 1 - dt) {
    p = (p - 1) / dt;
    return p * p + p + p + 1;
  }
  return 0;
}
class Saw {
  constructor(fr, ph) {
    this.p = ph;
    this.dt = fr / SR;
  }
  next() {
    this.p += this.dt;
    if (this.p >= 1) this.p -= 1;
    return 2 * this.p - 1 - blep(this.p, this.dt);
  }
}

export async function renderAudio(meta, outPath) {
  const DUR = meta.duration;
  const BEAT = 60 / meta.bpm;
  const BAR = BEAT * 4;
  const at = (k, b = 0) => meta.bar0 + k * BAR + b * BEAT;
  const N = Math.ceil(SR * (DUR + 1));
  const bus = () => [new Float32Array(N), new Float32Array(N)];
  const B = { drums: bus(), bass: bus(), pad: bus(), arp: bus(), lead: bus(), fx: bus(), sfx: bus(), rev: bus(), dly: bus() };
  const rnd = mulberry(11);
  const noise = () => rnd() * 2 - 1;

  // Mono voice with pan and sends.
  function add(b, t0, dur, fn, { gain = 1, pan = 0, rev = 0, dly = 0 } = {}) {
    const s0 = Math.max(0, Math.round(t0 * SR));
    const n = Math.min(N - s0, Math.round(dur * SR));
    const gl = Math.cos(((pan + 1) * Math.PI) / 4) * gain;
    const gr = Math.sin(((pan + 1) * Math.PI) / 4) * gain;
    for (let i = 0; i < n; i++) {
      const v = fn(i / SR);
      const j = s0 + i;
      const l = v * gl;
      const r = v * gr;
      b[0][j] += l;
      b[1][j] += r;
      if (rev) (B.rev[0][j] += l * rev), (B.rev[1][j] += r * rev);
      if (dly) (B.dly[0][j] += l * dly), (B.dly[1][j] += r * dly);
    }
  }
  // Stereo voice: fn(x, o) writes o[0], o[1].
  function add2(b, t0, dur, fn, { gain = 1, rev = 0, dly = 0 } = {}) {
    const s0 = Math.max(0, Math.round(t0 * SR));
    const n = Math.min(N - s0, Math.round(dur * SR));
    const o = new Float64Array(2);
    for (let i = 0; i < n; i++) {
      fn(i / SR, o);
      const j = s0 + i;
      const l = o[0] * gain;
      const r = o[1] * gain;
      b[0][j] += l;
      b[1][j] += r;
      if (rev) (B.rev[0][j] += l * rev), (B.rev[1][j] += r * rev);
      if (dly) (B.dly[0][j] += l * dly), (B.dly[1][j] += r * dly);
    }
  }

  /* ---------- drums ---------- */
  const kicks = [];
  function kick(t, g = 1) {
    kicks.push(t);
    let ph = 0;
    const hp = new SVF();
    add(B.drums, t, 0.48, (x) => {
      ph += (TAU * (43 + 150 * Math.exp(-x * 38) + 28 * Math.exp(-x * 9))) / SR;
      const amp = Math.exp(-x * 6.5) * (x < 0.3 ? 1 : Math.exp(-(x - 0.3) * 45));
      const click = x < 0.004 ? hp.run(noise(), 2500).hp * (1 - x / 0.004) * 0.5 : 0;
      return Math.tanh(1.8 * Math.sin(ph) * amp) + click;
    }, { gain: 0.5 * g });
  }
  // 80s gated snare with a clap layer.
  function snare(t, g = 1) {
    const f1 = new SVF();
    const f2 = new SVF();
    const f3 = new SVF();
    add(B.drums, t, 0.3, (x) => {
      const n = noise();
      const body = (Math.sin(TAU * 185 * x) * 0.8 + Math.sin(TAU * 330 * x) * 0.35) * Math.exp(-x * 30);
      const crack = f1.run(n, 1800).hp * Math.exp(-x * 24);
      const gate = x < 0.2 ? 1 : Math.max(0, 1 - (x - 0.2) / 0.06);
      const tail = f2.run(n, 6000).lp * 0.32 * Math.exp(-x * 2.5) * gate;
      const bursts = [0, 0.009, 0.018].reduce((a, o) => a + (x >= o ? Math.exp(-(x - o) * 260) : 0), 0);
      const clap = f3.run(n, 1300, 1.1).bp * (bursts * 0.7 + (x > 0.018 ? Math.exp(-(x - 0.018) * 20) : 0)) * 1.6;
      return Math.tanh((body + crack + tail + clap) * 1.3) * Math.min(1, x / 0.0008);
    }, { gain: 0.46 * g, rev: 0.12 });
  }
  // TR-808-style metal: six detuned square oscillators.
  const HF = [205.3, 304.4, 369.6, 522.7, 540, 800];
  const metal = (x, k = 1) => {
    let s = 0;
    for (const f of HF) s += Math.sin(TAU * f * k * x) > 0 ? 1 : -1;
    return s / 6;
  };
  function hat(t, g = 1, open = false, pan = 0.22) {
    const bp = new SVF();
    const hp = new SVF();
    add(B.drums, t, open ? 0.42 : 0.09, (x) => {
      const s = metal(x, 2) * 0.55 + noise() * 0.45;
      return hp.run(bp.run(s, 10000, 0.9).bp, 7000).hp * Math.exp(-x * (open ? 8 : 55)) * Math.min(1, x / 0.0005);
    }, { gain: (open ? 0.3 : 0.27) * g, pan });
  }
  function tick(t, g = 1) {
    const bp = new SVF();
    add(B.drums, t, 0.05, (x) => bp.run(metal(x, 4) + noise() * 0.3, 3200, 3).bp * Math.exp(-x * 90), { gain: 0.16 * g, pan: -0.3 });
  }
  function crash(t, g = 1) {
    const hp = new SVF();
    add2(B.drums, t, 2.6, (x, o) => {
      const s = hp.run(metal(x, 1.37) * 0.5 + noise() * 0.7, 4500).hp * Math.exp(-x * 1.7) * Math.min(1, x / 0.002);
      o[0] = s;
      o[1] = s * 0.85 + noise() * 0.02 * Math.exp(-x * 1.7);
    }, { gain: 0.11 * g, rev: 0.18 });
  }
  function reverseCrash(end, len = BAR / 2, g = 1) {
    const hp = new SVF();
    add(B.fx, end - len, len, (x) => hp.run(metal(x, 1.37) * 0.4 + noise() * 0.8, 3500).hp * (x / len) ** 3, { gain: 0.14 * g, rev: 0.2 });
  }
  // A snare roll that accelerates from eighths to 32nds into `end`.
  function snareRoll(end, beats = 2, g = 1) {
    const t0 = end - beats * BEAT;
    let t = t0;
    while (t < end - 0.01) {
      const p = (t - t0) / (end - t0);
      snare(t, (0.25 + 0.6 * p ** 1.5) * g);
      t += p < 0.5 ? BEAT / 2 : p < 0.8 ? BEAT / 4 : BEAT / 8;
    }
  }

  /* ---------- synths ---------- */
  function bass(t, dur, m, g = 1, cut = 1600) {
    const fr = mtof(m);
    const o1 = new Saw(fr * cents(-6), rnd());
    const o2 = new Saw(fr * cents(6), rnd());
    const f = new LP4();
    let ps = 0;
    add(B.bass, t, dur + 0.04, (x) => {
      ps += fr / SR;
      const fc = 70 + cut * (0.3 + 0.7 * Math.exp(-x * 13));
      const s = f.run((o1.next() + o2.next()) * 0.5, fc, 0.2);
      const env = Math.min(1, x / 0.002) * (x > dur ? Math.exp(-(x - dur) * 120) : 1);
      return Math.tanh(1.7 * (s + Math.sin(TAU * ps) * 0.35)) * env;
    }, { gain: 0.3 * g });
  }
  function pluck(t, m, g = 1, pan = 0, cut = 4200) {
    const fr = mtof(m);
    const o1 = new Saw(fr, rnd());
    const o2 = new Saw(fr * cents(9), rnd());
    const f = new LP4();
    add(B.arp, t, 0.42, (x) => f.run(o1.next() + o2.next() * 0.7, 250 + cut * Math.exp(-x * 15), 0.15) * Math.exp(-x * 7.5) * Math.min(1, x / 0.001), {
      gain: 0.06 * g,
      pan,
      rev: 0.15,
      dly: 0.4,
    });
  }
  // Seven-voice supersaw, spread across the stereo field.
  const DET = [-0.2, -0.12, -0.05, 0, 0.05, 0.12, 0.2];
  function pad(t, dur, notes, g = 1, cut = 2600, att = 0.03, rel = 0.35) {
    for (const m of notes) {
      const fr = mtof(m);
      const oscL = DET.map((d) => new Saw(fr * 2 ** ((d * 1.07 + 0.01) / 12), rnd()));
      const oscR = DET.map((d) => new Saw(fr * 2 ** ((d * 0.93 - 0.01) / 12), rnd()));
      const fl = new LP4();
      const fr2 = new LP4();
      add2(B.pad, t, dur + rel * 4, (x, o) => {
        let l = 0;
        let r = 0;
        for (let i = 0; i < 7; i++) {
          l += oscL[i].next();
          r += oscR[i].next();
        }
        const env = Math.min(1, x / att) * (x > dur ? Math.exp(-(x - dur) / rel) : 1);
        o[0] = fl.run(l, cut) * env;
        o[1] = fr2.run(r, cut) * env;
      }, { gain: 0.016 * g, rev: 0.22 });
    }
  }
  function lead(t, dur, m, g = 1) {
    const fr = mtof(m);
    const o1 = new Saw(fr * cents(-7), rnd());
    const o2 = new Saw(fr * cents(7), rnd());
    const f = new LP4();
    let p3 = 0;
    add(B.lead, t, dur + 0.35, (x) => {
      const vib = x > 0.25 ? Math.sin(TAU * 5.5 * x) * 0.005 * Math.min(1, (x - 0.25) * 4) : 0;
      o1.dt = (fr * cents(-7) * (1 + vib)) / SR;
      o2.dt = (fr * cents(7) * (1 + vib)) / SR;
      p3 += (fr * 2 * (1 + vib)) / SR;
      const s = f.run(o1.next() + o2.next() + Math.sin(TAU * p3) * 0.35, 2800 + 4000 * Math.exp(-x * 5), 0.15);
      const env = Math.min(1, x / 0.005) * (0.8 + 0.2 * Math.exp(-x * 5)) * (x > dur ? Math.exp(-(x - dur) * 13) : 1);
      return s * env;
    }, { gain: 0.07 * g, rev: 0.25, dly: 0.3 });
  }

  /* ---------- transitions ---------- */
  function riser(end, len, g = 1) {
    const bp = new SVF();
    const lp = new LP4();
    const o = new Saw(200, 0);
    add2(B.fx, end - len, len, (x, out) => {
      const p = x / len;
      const sweep = bp.run(noise(), 300 * 30 ** p, 1.8).bp;
      o.dt = (180 * 6 ** p) / SR;
      const up = lp.run(o.next(), 600 + 5000 * p);
      const v = (sweep * 0.9 + up * 0.25) * p ** 2.2;
      out[0] = v * (1 - 0.3 * Math.sin(TAU * 3 * x));
      out[1] = v * (1 + 0.3 * Math.sin(TAU * 3 * x));
    }, { gain: 0.2 * g, rev: 0.25 });
  }
  function downlifter(t, len = BAR, g = 1) {
    const bp = new SVF();
    add(B.fx, t, len, (x) => bp.run(noise(), 9000 * 0.03 ** (x / len), 1.5).bp * (1 - x / len) ** 2, { gain: 0.16 * g, rev: 0.3 });
  }
  function impact(t, g = 1) {
    let ph = 0;
    const lp = new SVF();
    add(B.fx, t, 1.6, (x) => {
      ph += (TAU * (32 + 45 * Math.exp(-x * 5))) / SR;
      return Math.tanh(1.6 * Math.sin(ph) * Math.exp(-x * 2.4)) * 0.9 + lp.run(noise(), 400).lp * Math.exp(-x * 10) * 1.5;
    }, { gain: 0.42 * g, rev: 0.25 });
    crash(t, 1.1 * g);
  }

  /* ---------- score ---------- */
  const CH = {
    Fm: { root: 42, v: [61, 66, 69, 73] }, // F#m
    D: { root: 38, v: [62, 66, 69, 74] },
    A: { root: 45, v: [61, 64, 69, 73] },
    E: { root: 40, v: [59, 64, 68, 71] },
    Bm: { root: 47, v: [59, 62, 66, 71] },
    Cs: { root: 37, v: [61, 65, 68, 73] }, // C# major: the dominant, for the reveal
  };
  // One chord per bar, bars 0–35.
  const prog = [
    'Fm', 'D', 'A', 'E', // claim
    'Fm', 'D', // shift
    'Fm', 'D', 'Bm', 'Cs', // symptom (reveal on bar 8)
    'Fm', 'D', 'E', // stakes
    'Fm', 'D', 'A', 'E', 'Fm', 'D', 'E', // call it
    'Fm', 'D', 'A', // DevAX
    'D', 'E', // proof, before
    'Fm', 'D', // proof, after
    'D', 'A', 'E', // who it's for
    'Fm', 'D', 'E', // playbook
    'A', 'A', 'A', // end
  ];
  const sec = (k) =>
    k < 2 ? 'intro' : k < 4 ? 'claim' : k < 6 ? 'shift' : k < 10 ? 'symptom' : k < 13 ? 'stakes' : k < 20 ? 'call' : k < 23 ? 'devax' : k < 25 ? 'break' : k < 27 ? 'after' : k < 30 ? 'ways' : k < 33 ? 'book' : 'end';
  const thinking = (t) => (t >= at(14) && t < at(15.5)) || (t >= at(17) && t < at(18.5));
  const FULL = new Set(['claim', 'shift', 'stakes', 'call', 'devax', 'after', 'ways', 'book']);
  const arpIdx = [0, 1, 2, 3, 1, 2, 3, 2, 0, 1, 2, 3, 2, 3, 1, 2];
  const hatAcc = [0.55, 0.3, 1, 0.3];

  for (let k = 0; k < 36; k++) {
    const c = CH[prog[k]];
    const s = sec(k);
    const t = at(k);
    const up = c.v.map((m) => m + 12);

    // Pads: bright in the choruses, dark and closed in the breakdowns.
    const think = k === 14 || k === 17;
    if (s === 'claim' || s === 'shift' || s === 'stakes' || s === 'ways') pad(t, BAR, c.v, 1, 3600);
    else if (s === 'call') pad(t, BAR, c.v, think ? 0.8 : 1, think ? 700 : 3600);
    else if (s === 'devax' || s === 'after' || s === 'book') pad(t, BAR, c.v, 1.1, 4800);
    else if (s === 'symptom') pad(t, BAR, c.v, 0.9, k >= 8 ? 1300 : 800, 0.15);
    else if (s === 'break') pad(t, BAR, c.v, 1.15, 1000 + (k - 23) * 600, 0.2);
    else if (s === 'intro' && k === 1) pad(t, BAR, c.v, 0.7, 900, 0.5);
    else if (k === 33) pad(t, BAR * 2.6, [...c.v, 57], 1.25, 3400, 0.01, 0.6);

    for (let q = 0; q < 16; q++) {
      const tt = at(k, q / 4);
      const th = thinking(tt);
      const full = (FULL.has(s) && !th) || k === 33;
      const beat = q % 4 === 0;

      // Drums
      if (full && beat) kick(tt, q === 0 ? 1 : 0.9);
      if (s === 'intro' && beat) kick(tt, 0.85);
      if (k === 34 && beat) kick(tt, 0.85 - q / 40);
      if (th && (q === 0 || q === 8)) kick(tt, 0.75);
      if (full && (q === 4 || q === 12)) snare(tt);
      if (full || k === 34) hat(tt, hatAcc[q % 4] * (k === 34 ? 1 - q / 20 : 1));
      if (full && q % 4 === 2) hat(tt, 0.55, true, -0.2);
      if (s === 'intro') hat(tt, hatAcc[q % 4] * (0.7 + 0.3 * k));
      if ((s === 'symptom' || s === 'break') && q % 2 === 0) hat(tt, s === 'break' ? 0.45 : 0.6);
      if (th && q % 2 === 0) hat(tt, 0.6);
      if (th && beat) tick(tt, q === 0 ? 1 : 0.7);

      // Bass: a galloping 16th line, filtered down in the breakdowns.
      const note = q % 4 === 2 ? c.root + 12 : c.root;
      if (full) bass(tt, BEAT * 0.2, note, 1, s === 'devax' || s === 'book' || s === 'after' ? 3000 : 2400);
      else if (s === 'intro') bass(tt, BEAT * 0.2, note, 0.95, 250 + 1450 * (tt / at(2)) ** 2);
      else if (k === 34) bass(tt, BEAT * 0.2, note, 1, 1700 * (1 - q / 18));
      else if (th && q % 2 === 0) bass(tt, BEAT * 0.3, c.root, 0.9, 450);
      else if (s === 'symptom' && q % 2 === 0) bass(tt, BEAT * 0.3, c.root, 0.9, k >= 8 ? 650 : 450);
      else if (s === 'break' && q === 0) bass(tt, k === 23 ? BAR * 0.95 : BEAT * 1.9, c.root, 0.8, 500);

      // Arpeggio
      const n = up[arpIdx[q]];
      const pan = ((arpIdx[q] % 4) - 1.5) * 0.5;
      if (full && k !== 33) pluck(tt, n, q % 4 === 0 ? 1 : 0.75, pan, s === 'devax' || s === 'book' ? 7000 : 5500);
      else if (s === 'intro') pluck(tt, n, 0.6 + 0.2 * k, pan, 700 + 3800 * (tt / at(2)) ** 1.5);
      else if (s === 'symptom' && q % 2 === 0) pluck(tt, n, 0.6, pan, 1100);
      else if (s === 'break' && !(k === 24 && q >= 8)) pluck(tt, n, 0.7, pan, 900 + (k - 23) * 1200 + q * 40);
      else if (k === 34) pluck(tt, n, 0.75 - q / 30, pan, 3500 - q * 180);
    }
  }

  // Lead hook: a two-bar question and answer in F# minor, resolving to A major at the end.
  const motif = {
    A: [[0, 73, 0.75], [0.75, 73, 0.75], [1.5, 76, 0.5], [2, 78, 1], [3, 76, 0.5], [3.5, 73, 0.5]],
    B: [[0, 69, 0.75], [0.75, 71, 0.75], [1.5, 73, 0.5], [2, 69, 1.5], [3.5, 66, 0.5]],
    C: [[0, 73, 0.75], [0.75, 76, 0.75], [1.5, 78, 0.5], [2, 81, 1], [3, 78, 0.5], [3.5, 76, 0.5]],
    D: [[0, 76, 1.5], [1.5, 78, 0.5], [2, 76, 1], [3, 71, 1]],
    F: [[0, 73, 6]],
  };
  const mel = (k, name, g = 1) => motif[name].forEach(([b, m, d]) => lead(at(k, b), d * BEAT * 0.95, m, g));
  mel(20, 'A'); mel(21, 'B'); mel(22, 'C');
  mel(25, 'A'); mel(26, 'B');
  mel(30, 'A'); mel(31, 'B'); mel(32, 'D');
  mel(33, 'F', 1.05);
  lead(at(33), 6 * BEAT * 0.95, 69, 0.6);

  // Transitions: build into every chapter, hit on the downbeats that matter.
  riser(at(2), BAR); snareRoll(at(2), 2, 0.9); crash(at(2));
  crash(at(4), 0.7);
  impact(at(8)); downlifter(at(8), BAR);
  riser(at(10), BAR); snareRoll(at(10), 2); crash(at(10));
  reverseCrash(at(13)); crash(at(13));
  riser(at(15.5), BEAT * 2, 0.8); snareRoll(at(15.5), 2, 0.8); impact(at(15.5), 0.6);
  riser(at(18.5), BEAT * 2, 0.8); snareRoll(at(18.5), 2, 0.8); impact(at(18.5), 0.6);
  riser(at(20), BAR, 1.1); snareRoll(at(20), 4); impact(at(20), 0.8);
  downlifter(at(23), BAR * 0.75, 0.8);
  riser(at(25), BEAT * 2, 1.1); snareRoll(at(25), 2); impact(at(25));
  reverseCrash(at(27)); crash(at(27));
  riser(at(30), BAR); snareRoll(at(30), 2); crash(at(30));
  riser(at(33), BEAT * 2); snareRoll(at(33), 2); impact(at(33), 1.1);
  // Final button on bar 35.
  kick(at(35), 1);
  bass(at(35), BAR, 45, 1, 1400);
  pad(at(35), BAR, [...CH.A.v, 57], 1.1, 3000, 0.005, 0.8);
  crash(at(35), 1.2);

  /* ---------- sound design from the timeline, tucked under the music ---------- */
  const sounds = {
    whoosh: ({ t, dur = 0.6 }) => {
      const f = new SVF();
      const d = dur + 0.2;
      add(B.sfx, t - 0.08, d, (x) => {
        const p = x / d;
        return f.run(noise(), 400 + 4000 * Math.sin(Math.PI * p) ** 2, 1.2).bp * Math.sin(Math.PI * p) ** 1.6;
      }, { gain: 0.09 });
    },
    key: ({ t, v = 0 }) => {
      const r = mulberry(v + 99);
      const f = new SVF();
      const fr = 170 + r() * 60;
      add(B.sfx, t, 0.04, (x) => f.run(noise(), 3500).hp * Math.exp(-x * 300) * 0.8 + Math.sin(TAU * fr * x) * Math.exp(-x * 120) * 0.5, { gain: 0.12 * (0.7 + r() * 0.5), pan: r() * 0.6 - 0.3 });
    },
    blip: ({ t, i = 0 }) => pluck(t, [81, 85, 88][i] ?? 85, 0.8, 0.2, 3000),
    stamp: ({ t }) => {
      const f = new SVF();
      let ph = 0;
      add(B.sfx, t, 0.45, (x) => {
        ph += (TAU * (55 + 80 * Math.exp(-x * 30))) / SR;
        return Math.tanh((Math.sin(ph) * Math.exp(-x * 10) + f.run(noise(), 1500, 0.9).bp * Math.exp(-x * 40) * 1.6) * 1.4);
      }, { gain: 0.3, rev: 0.1 });
    },
    card: ({ t }) => {
      const f = new SVF();
      add(B.sfx, t, 0.2, (x) => f.run(noise(), 1100).bp * Math.exp(-x * 22), { gain: 0.08 });
    },
  };
  for (const e of meta.sfx) sounds[e.type]?.(e);

  /* ---------- mix ---------- */
  // Sidechain: everything melodic pumps against the kick.
  const duck = new Float32Array(N).fill(0);
  for (const k of kicks) {
    const s0 = Math.round(k * SR);
    for (let i = 0; i < SR * 0.4 && s0 + i < N; i++) {
      const x = i / SR;
      const d = (x < 0.004 ? x / 0.004 : 1) * Math.exp(-Math.max(0, x - 0.004) / 0.1);
      duck[s0 + i] = Math.max(duck[s0 + i], d);
    }
  }
  // Ping-pong delay, dotted eighth, darkened in the feedback path.
  {
    const d = Math.round(BEAT * 0.75 * SR);
    const [l, r] = B.dly;
    const lpL = new SVF();
    const lpR = new SVF();
    const hpL = new SVF();
    const hpR = new SVF();
    for (let i = d; i < N; i++) {
      l[i] += hpL.run(lpL.run(r[i - d], 4500).lp, 300).hp * 0.38;
      r[i] += hpR.run(lpR.run(l[i - d], 4500).lp, 300).hp * 0.38;
    }
  }
  // 8-line FDN reverb (~1.8 s), high-passed so it never muddies the low end.
  const verb = (() => {
    const lens = [1557, 1867, 2131, 2459, 2791, 3109, 3407, 3701];
    const bufs = lens.map((n) => new Float32Array(n));
    const idx = lens.map(() => 0);
    const lp = lens.map(() => 0);
    const g = lens.map((n) => 10 ** ((-3 * n) / (1.8 * SR)));
    const pre = Math.round(0.02 * SR);
    const hp = new SVF();
    const L = new Float32Array(N);
    const R = new Float32Array(N);
    const y = new Float64Array(8);
    for (let n = 0; n < N; n++) {
      const x = n >= pre ? hp.run((B.rev[0][n - pre] + B.rev[1][n - pre] + (B.dly[0][n - pre] + B.dly[1][n - pre]) * 0.3) * 0.5, 250).hp : 0;
      let sum = 0;
      for (let i = 0; i < 8; i++) {
        lp[i] = bufs[i][idx[i]] * 0.6 + lp[i] * 0.4;
        y[i] = lp[i];
        sum += y[i];
      }
      L[n] = (y[0] - y[2] + y[4] - y[6]) * 0.5;
      R[n] = (y[1] - y[3] + y[5] - y[7]) * 0.5;
      const h = sum / 4;
      for (let i = 0; i < 8; i++) {
        bufs[i][idx[i]] = (y[i] - h) * g[i] + x * (i % 2 ? -1 : 1);
        idx[i] = (idx[i] + 1) % lens[i];
      }
    }
    return [L, R];
  })();

  const mix = [
    ['drums', 1, 0],
    ['bass', 0.75, 0.6],
    ['pad', 1.15, 0.65],
    ['arp', 3.4, 0.35],
    ['lead', 1.4, 0.15],
    ['fx', 1, 0],
    ['sfx', 1, 0],
    ['dly', 0.9, 0.3],
  ];
  const stats = {};
  for (const [name, g] of mix) {
    let s = 0;
    const hp = new SVF();
    for (let i = 0; i < N; i++) {
      const v = hp.run(B[name][0][i] + B[name][1][i], 120).hp * 0.5 * g;
      s += v * v;
    }
    stats[name] = (10 * Math.log10(s / N + 1e-12)).toFixed(1);
  }
  console.log('bus loudness (dB RMS, >120 Hz):', stats);

  const L = new Float32Array(N);
  const R = new Float32Array(N);
  const tiltL = [new SVF(), new SVF()];
  const tiltR = [new SVF(), new SVF()];
  for (let i = 0; i < N; i++) {
    let l = verb[0][i] * 0.7;
    let r = verb[1][i] * 0.7;
    for (const [name, g, depth] of mix) {
      const d = 1 - depth * duck[i];
      l += B[name][0][i] * g * d;
      r += B[name][1][i] * g * d;
    }
    l = l - 0.3 * tiltL[0].run(l, 90).lp + 0.45 * tiltL[1].run(l, 3500).hp;
    r = r - 0.3 * tiltR[0].run(r, 90).lp + 0.45 * tiltR[1].run(r, 3500).hp;
    L[i] = Math.tanh(l * 1.15) / 1.15;
    R[i] = Math.tanh(r * 1.15) / 1.15;
  }

  // Look-ahead peak limiter.
  {
    const look = Math.round(0.005 * SR);
    const rel = Math.exp(-1 / (0.08 * SR));
    const ceil = 0.7;
    let gain = 1;
    const need = new Float32Array(N);
    for (let i = 0; i < N; i++) (L[i] *= 1.2), (R[i] *= 1.2), (need[i] = Math.min(1, ceil / Math.max(1e-9, Math.abs(L[i]), Math.abs(R[i]))));
    // Sliding minimum of the required gain over the look-ahead window.
    const mins = new Float32Array(N);
    const dq = new Int32Array(N);
    let head = 0;
    let tail = 0;
    for (let i = N - 1; i >= 0; i--) {
      while (tail > head && need[dq[tail - 1]] >= need[i]) tail--;
      dq[tail++] = i;
      while (dq[head] > i + look) head++;
      mins[i] = need[dq[head]];
    }
    for (let i = 0; i < N; i++) {
      const target = mins[i];
      gain = target < gain ? target : target + (gain - target) * rel;
      L[i] *= gain;
      R[i] *= gain;
    }
  }

  let peak = 0;
  for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const norm = 0.7 / peak;
  const fadeFrom = 88.6;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const g = norm * Math.min(1, t / 0.005) * (t < fadeFrom ? 1 : Math.max(0, 1 - (t - fadeFrom) / (DUR - fadeFrom)) ** 1.3);
    L[i] *= g;
    R[i] *= g;
  }

  const frames = Math.round(DUR * SR);
  const buf = Buffer.alloc(44 + frames * 4);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + frames * 4, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(frames * 4, 40);
  for (let i = 0; i < frames; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), 46 + i * 4);
  }
  await writeFile(outPath, buf);
  console.log(`audio → ${outPath}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tmp = resolve(dirname(fileURLToPath(import.meta.url)), '..', '.tmp', 'reel');
  const meta = JSON.parse(await readFile(join(tmp, 'cues.json'), 'utf8'));
  await renderAudio(meta, join(tmp, 'soundtrack.wav'));
}
