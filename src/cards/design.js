import { INK, rectPts, ellPts, starPts, rotPts, wavePts } from '../g.js';
import { ease, on, hop, squash, beat, jolt } from '../mo.js';
import { FILL, face, pointer, typeRuns, icon, quad } from './kit.js';

// Theme "design": open-source design, whiteboard and graphics tools.
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const dashed = (g, pts, o, on1 = 2) => { for (let i = 0; i + 1 < pts.length; i += on1 * 2) g.line(pts.slice(i, i + on1 + 1), o); };
const edge = (x0, y0, x1, y1, n) => Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]);
function tag(g, x, y, name, c) { g.rect(x, y, 22 + name.length * 22, 46, 23, { fill: c, lw: 4, grain: false }); g.text(name, x + 11 + name.length * 11, y + 24, { size: 30, weight: 700, color: '#ffffff' }); }

// penpot: the pen tool draws a blob on the artboard (anchors and handles show), it fills in and gets selected
const BL = [[400, 230], [600, 150], [775, 300], [640, 525], [365, 470]];
const OUT = BL.flatMap((p, i) => quad(mid(BL[(i + 4) % 5], p), p, mid(p, BL[(i + 1) % 5]), 12).slice(0, -1));
OUT.push(OUT[0]);
const penP = (a) => ease((a - 0.1) / 0.9);
export const penpot = {
  title: 'Penpot', color: '#1e8f86', sub: ['open-source design', 'for the whole team'], repo: 'penpot/penpot',
  w: 0.62, h: 0.42, anim: 15,
  draw(g, w, h, a = 0) {
    g.rect(8, 8, w - 16, h - 16, 44, { fill: '#25233a', lw: 7, grainK: 0.4 });
    g.text('Layers', 40, 74, { size: 28, font: 'mono', weight: 700, color: '#a1a1aa', align: 'left' });
    ['Board', 'Blob', 'Title', 'Logo'].forEach((s, i) => { const y = 130 + i * 62;
      if (i === 1) g.rect(28, y - 26, 166, 52, 14, { fill: '#33304a', ink: null, grain: false });
      g.rect(44, y - 13, 26, 26, 6, { fill: ['#a1a1aa', '#31efb8', '#f472b6', '#facc15'][i], ink: null, grain: false });
      g.text(s, 84, y + 2, { size: 30, weight: 600, color: '#e4e4e7', align: 'left' }); });
    g.rect(205, 36, 768, 604, 24, { fill: '#efece4', lw: 5 });
    g.text('Home', 272, 102, { size: 26, weight: 700, color: '#6b7280', align: 'left' });
    g.rect(268, 118, 570, 470, 10, { fill: '#ffffff', lw: 5 });
    const p = penP(a), k = Math.round(p * (OUT.length - 1));
    if (p >= 1) {
      g.shape(OUT, { fill: '#7be3c9', ink: '#0f766e', lw: 7, jit: 0.4 });
      dashed(g, [...edge(345, 140, 795, 140, 30), ...edge(795, 140, 795, 548, 27), ...edge(795, 548, 345, 548, 30), ...edge(345, 548, 345, 140, 27)], { lw: 4, ink: '#3b82f6', jit: 0 }, 1);
      for (const [x, y] of [[345, 140], [795, 140], [795, 548], [345, 548]]) g.rect(x - 10, y - 10, 20, 20, 3, { fill: '#ffffff', ink: '#3b82f6', lw: 4, grain: false });
    } else if (k > 0) g.line(OUT.slice(0, k + 1), { lw: 7, ink: '#0f766e', jit: 0.4 });
    BL.forEach((q, i) => { const m = mid(BL[(i + 4) % 5], q), idx = i * 12; if (k < idx) return;
      if (Math.abs(k - idx) < 10 && p < 1) { g.line([BL[(i + 4) % 5].map((v, j) => (v + m[j]) / 2), m, mid(q, m)], { lw: 3, ink: '#3b82f6', jit: 0 });
        for (const e of [BL[(i + 4) % 5].map((v, j) => (v + m[j]) / 2), mid(q, m)]) g.ell(e[0], e[1], 8, 8, { fill: '#3b82f6', ink: null, grain: false }); }
      g.rect(m[0] - 11, m[1] - 11, 22, 22, 3, { fill: '#ffffff', ink: '#0f766e', lw: 4, grain: false }); });
    g.sec('pen');   // pen-tool nib, tip at the start of the outline
    const [tx, ty] = OUT[0], nib = rotPts([[tx, ty], [tx - 24, ty - 52], [tx - 16, ty - 84], [tx + 16, ty - 84], [tx + 24, ty - 52]], tx, ty, 0.55);
    g.shape(nib, { fill: '#ffffff', lw: 5 }); const hc = rotPts([[tx, ty - 50]], tx, ty, 0.55)[0]; g.ell(hc[0], hc[1], 7, 7, { fill: INK, ink: null, grain: false });
    g.shape(rotPts(rectPts(tx - 18, ty - 132, 36, 50, 8), tx, ty, 0.55), { fill: '#31efb8', lw: 5 });
    g.sec('cur1'); pointer(g, 300, 520, 1); tag(g, 336, 584, 'Ana', '#ec4899');
    g.sec('cur2'); pointer(g, 860, 84, 1, '#ffffff'); tag(g, 800, 150, 'Leo', '#3b82f6');
    g.sec();
  },
  parts: {
    pen: { z: 0.03, pivot: OUT[0], motion: (a) => { const p = penP(a), q = OUT[Math.round(p * (OUT.length - 1))], k = on(a, 1.05, 0.4);
      return { x: q[0] - OUT[0][0] + 30 * k, y: q[1] - OUT[0][1] - 40 * k - 8 * Math.sin(a * 4) * k, r: -0.15 * k }; } },
    cur1: { z: 0.024, pivot: [300, 520], delay: 0.2, motion: (a) => { const k = on(a, 0.3); return { x: 60 * Math.sin(a * 1.1) * k, y: -40 * Math.sin(a * 1.7 + 1) * k }; } },
    cur2: { z: 0.024, pivot: [860, 84], delay: 0.3, motion: (a) => { const k = on(a, 0.4); return { x: -50 * Math.sin(a * 1.3 + 2) * k, y: 30 * Math.sin(a * 0.9) * k }; } },
  },
  front: { w: 0.6, h: 0.075, dz: 0.07, anim: 20,
    draw(g, w, h, a = 0) {   // the tool bar: the highlight steps along and settles on the pen
      g.rect(6, 6, w - 12, h - 12, (h - 12) / 2, { fill: '#1f1d2b', lw: 6 });
      const y = h / 2, hi = Math.min(4, Math.floor(a * 2.5)), o = { fill: null, ink: '#ffffff', lw: 6, grain: false, jit: 0.4 };
      g.rect(70 + hi * 92 - 36, y - 36, 72, 72, 18, { fill: '#31efb8', ink: null, grain: false });
      g.text('#', 70, y + 2, { size: 46, font: 'mono', weight: 800, color: '#ffffff' });
      g.rect(162 - 22, y - 18, 44, 36, 4, o); g.ell(254, y, 24, 18, o);
      g.text('T', 346, y + 2, { size: 48, weight: 800, color: '#ffffff' });
      g.shape([[438, y + 24], [424, y - 6], [430, y - 24], [446, y - 24], [452, y - 6]], o);
      g.rect(508, y - 20, 44, 40, 5, o); g.line([[512, y + 14], [526, y], [536, y + 8], [548, y - 6]], { ...o, lw: 4 });
      g.rect(690, y - 26, 52, 52, 12, { fill: '#31efb8', lw: 4, grain: false });
      g.text('#31EFB8', 840, y + 2, { size: 38, font: 'mono', weight: 700, color: '#e4e4e7' });
    } },
};

// tldraw: an arrow gets drawn from the idea to the launch, a scribble star, then the ellipse is selected
const AS = [390, 280], AC = [720, 220], AE = [720, 518], ARROW = quad(AS, AC, AE, 30), STAR = [...starPts(822, 178, 82, 36, 5), starPts(822, 178, 82, 36, 5)[0]];
export const tldraw = {
  title: 'tldraw', color: '#1f5fd6', sub: ['an infinite canvas', 'whiteboard SDK'], repo: 'tldraw/tldraw',
  w: 0.5, h: 0.46, anim: 15,
  draw(g, w, h, a = 0) {
    g.rect(20, 40, 960, 860, 40, { fill: '#f8f9fa', lw: 6 });
    if (g.on && !g.sketch) { const c = g.ctx; c.save(); c.fillStyle = '#d4d4d8';
      for (let y = 80; y < 880; y += 40) for (let x = 60; x < 960; x += 40) { c.beginPath(); c.arc(x, y, 2.6, 0, Math.PI * 2); c.fill(); } c.restore(); }
    g.rect(90, 140, 300, 190, 26, { fill: '#dbe7ff', lw: 7 }); g.text('idea', 240, 237, { size: 66, weight: 800, color: '#1e3a8a' });
    g.ell(720, 650, 190, 118, { fill: '#ffe1d6', lw: 7 }); g.text('launch', 720, 652, { size: 60, weight: 800, color: '#9a3412' });
    const pa = ease((a - 0.15) / 0.7), na = Math.round(pa * 30);
    if (na > 0) g.line(ARROW.slice(0, na + 1), { lw: 9, jit: 1.6 });
    if (pa >= 1) g.line([[694, 490], [720, 526], [746, 490]], { lw: 9 });
    const ps = ease((a - 0.75) / 0.6), ns = Math.round(ps * (STAR.length - 1) * 4);
    if (ns > 0) { const pts = []; for (let i = 0; i <= ns; i++) { const j = Math.floor(i / 4), f = (i % 4) / 4, p = STAR[j], q = STAR[Math.min(j + 1, STAR.length - 1)]; pts.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]); }
      g.line(pts, { lw: 8, ink: '#e03131', jit: 2.4 }); }
    if (a > 1.15) { dashed(g, [...edge(515, 520, 925, 520, 24), ...edge(925, 520, 925, 780, 15), ...edge(925, 780, 515, 780, 24), ...edge(515, 780, 515, 520, 15)], { lw: 4, ink: '#3b82f6', jit: 0 }, 1);
      for (const [x, y] of [[515, 520], [925, 520], [925, 780], [515, 780]]) g.rect(x - 11, y - 11, 22, 22, 4, { fill: '#ffffff', ink: '#3b82f6', lw: 4, grain: false }); }
    g.sec('note');
    g.shape(rotPts(rectPts(90, 450, 300, 280, 8), 240, 590, -0.07), { fill: '#ffe066', lw: 6 });
    g.text('ship it!', 236, 580, { size: 76, font: 'serif', italic: true, weight: 400, color: '#3f3a2e', rot: -0.07 });
    g.sec('you'); pointer(g, 560, 410, 1.05); tag(g, 600, 480, 'you', '#3b82f6');
    g.sec('pal'); pointer(g, 420, 790, 1.05); tag(g, 458, 852, 'Mia', '#16a34a');
    g.sec();
  },
  parts: {
    note: { z: 0.02, pivot: [240, 730], motion: (a) => { const k = on(a); return { r: 0.06 * Math.sin(a * 2.2) * k, y: -8 * Math.sin(a * 3.1) * k }; } },
    // "you" follows the arrow tip while it is drawn, then drifts
    you: { z: 0.03, pivot: [560, 410], motion: (a) => { const pa = ease((a - 0.15) / 0.7), q = ARROW[Math.round(pa * 30)], k = on(a, 0.9, 0.5);
      return { x: (q[0] - 560) * (1 - k) + 40 * Math.sin(a * 1.2) * k + 40 * k, y: (q[1] - 410) * (1 - k) + 25 * Math.sin(a * 1.7) * k + 40 * k }; } },
    pal: { z: 0.026, pivot: [420, 790], delay: 0.25, motion: (a) => { const k = on(a, 0.35); return { x: 70 * Math.sin(a * 1.05) * k, y: -30 * Math.sin(a * 1.6 + 1) * k }; } },
  },
  front: { w: 0.5, h: 0.07, dz: 0.06, anim: 15,
    draw(g, w, h, a = 0) {   // the toolbar, the active tool steps along and settles on draw
      g.rect(6, 6, w - 12, h - 12, 40, { fill: '#ffffff', lw: 6 });
      const y = h / 2, hi = a < 2.4 ? Math.floor(a * 3.3) % 8 : 1, X = (i) => 75 + i * 121, o = { fill: null, ink: INK, lw: 6, grain: false, jit: 0.4 };
      g.rect(X(hi) - 40, y - 40, 80, 80, 20, { fill: '#cfe0ff', ink: null, grain: false });
      pointer(g, X(0) - 12, y - 28, 0.7);
      g.line(wavePts(X(1) - 26, X(1) + 26, y, 10, 1.2), o);
      g.shape(rotPts(rectPts(X(2) - 26, y - 14, 52, 28, 6), X(2), y, -0.6), { ...o, fill: '#fca5a5' });
      g.line([[X(3) - 24, y + 22], [X(3) + 22, y - 20]], o); g.line([[X(3) + 2, y - 22], [X(3) + 22, y - 20], [X(3) + 20, y]], o);
      g.text('A', X(4), y + 2, { size: 50, weight: 800 });
      g.rect(X(5) - 24, y - 24, 48, 48, 6, { ...o, fill: '#ffe066' });
      g.rect(X(6) - 26, y - 20, 52, 40, 6, o); g.ell(X(7), y, 28, 20, o);
    } },
};

// storybook: the stories in the sidebar are clicked through and the button on the canvas switches with them
const STORIES = ['Primary', 'Secondary', 'Large', 'Small'], SW = [0.5, 0.95, 1.4];
const story = (a) => (a < SW[0] ? 1 : a < SW[1] ? 2 : a < SW[2] ? 3 : 0);
export const storybook = {
  title: 'Storybook', color: '#e0306f', sub: ['build UI pieces', 'in isolation'], repo: 'storybookjs/storybook',
  w: 0.62, h: 0.5, anim: 12,
  draw(g, w, h, a = 0) {
    const st = story(a);
    g.rect(390, 56, 576, 690, 36, { fill: '#ffffff', lw: 7 });
    g.rect(406, 76, 172, 650, 22, { fill: '#f6f9fc', lw: 4, grain: false });
    g.text('Button', 424, 122, { size: 28, font: 'mono', weight: 800, color: '#64748b', align: 'left' });
    STORIES.forEach((s, i) => { const y = 186 + i * 64;
      if (i === st) g.rect(414, y - 26, 156, 52, 16, { fill: '#ffd6e5', ink: null, grain: false });
      g.ell(436, y, 8, 8, { fill: i === st ? '#e0306f' : '#94a3b8', ink: null, grain: false });
      g.text(s, 454, y + 2, { size: 30, weight: i === st ? 800 : 600, color: i === st ? '#9d174d' : '#334155', align: 'left' }); });
    g.rect(594, 76, 352, 420, 22, { fill: '#f1f5f9', lw: 4, grain: false });
    g.rect(594, 514, 352, 212, 22, { fill: '#fff7fb', lw: 4, grain: false });
    g.text('Controls', 618, 552, { size: 28, font: 'mono', weight: 800, color: '#64748b', align: 'left' });
    const size = st === 2 ? 'large' : st === 3 ? 'small' : 'medium', prim = st !== 1;
    typeRuns(g, [['size  ', '#334155'], [size, '#be185d']], 99, 618, 610, { size: 28 });
    typeRuns(g, [['label ', '#334155'], ['"Click"', '#0f766e']], 99, 618, 660, { size: 28 });
    g.text('primary', 618, 706, { size: 26, font: 'mono', weight: 700, color: '#334155', align: 'left' });
    g.rect(800, 684, 90, 44, 22, { fill: prim ? '#e0306f' : '#cbd5e1', lw: 4, grain: false }); g.ell(prim ? 866 : 824, 706, 16, 16, { fill: '#ffffff', ink: null, grain: false });
    g.sec('book');   // the storybook itself, with a bookmark ribbon
    g.rect(56, 150, 300, 420, 30, { fill: '#ff7a59', lw: 7 }); g.rect(56, 150, 54, 420, 24, { fill: '#e85d3f', lw: 5 });
    g.rect(330, 170, 34, 380, 10, { fill: '#fff7ed', lw: 5, grain: false });
    g.shape([[270, 150], [312, 150], [312, 262], [291, 240], [270, 262]], { fill: '#ffd23f', lw: 5 });
    face(g, 220, 360, 84);
    g.sec('comp');   // the component under test
    const [bw, bh] = [[220, 92], [220, 92], [280, 116], [160, 66]][st], fs = [52, 52, 64, 38][st];
    g.rect(770 - bw / 2, 286 - bh / 2, bw, bh, bh / 2, { fill: prim ? '#e0306f' : '#ffffff', ink: prim ? INK : '#e0306f', lw: 7 });
    g.text('Click', 770, 288, { size: fs, weight: 800, color: prim ? '#ffffff' : '#e0306f' });
    g.sec('spark'); g.shape(starPts(900, 128, 34, 13, 4), { fill: '#ffd23f', lw: 5 });
    g.sec();
  },
  parts: {
    book: { z: 0.024, pivot: [206, 570], motion: (a) => { const k = on(a, 0.3), b = hop(a, 3.6); return { y: -28 * b * k, r: -0.04 * Math.sin(a * 3.6) * k, ...squash(b, k, 0.1) }; } },
    comp: { z: 0.02, pivot: [770, 330], anim: 12, motion: (a) => ({ s: 1 + 0.14 * SW.reduce((s, t) => s + jolt(a, t, 26, 7), 0), y: -6 * Math.sin(a * 2.5) * on(a) }) },
    spark: { z: 0.028, pivot: [900, 128], delay: 0.3, motion: (a) => ({ r: a * 1.2, s: 1 + 0.4 * Math.max(0, SW.reduce((s, t) => s + jolt(a, t, 20, 5), 0)) + 0.06 * Math.sin(a * 5) }) },
  },
  front: { w: 0.58, h: 0.085, dz: 0.07, anim: 20,
    draw(g, w, h, a = 0) {   // tabs, and the test counter runs up to all passing
      g.rect(6, 6, w - 12, h - 12, 30, { fill: '#2a2833', lw: 6, grain: false });
      const y = h / 2; ['Canvas', 'Docs', 'Tests'].forEach((s, i) => { const x = 40 + i * 170;
        g.rect(x, y - 30, 150, 60, 30, { fill: i === 0 ? '#e0306f' : '#3f3c4a', ink: null, grain: false });
        g.text(s, x + 75, y + 2, { size: 32, weight: 700, color: '#ffffff' }); });
      const n = Math.min(12, Math.floor(Math.max(0, a - 0.2) * 10));
      g.text(`${n}/12 passing`, 760, y + 2, { size: 36, font: 'mono', weight: 700, color: n === 12 ? '#4ade80' : '#e4e4e7' });
      if (n === 12) { g.ell(940, y, 30, 30, { fill: '#4ade80', ink: null }); g.line([[924, y], [936, y + 12], [956, y - 12]], { lw: 7, ink: '#14532d' }); }
    } },
};

const PLAN = [
  ['Penpot', 'open-source design', 'for the whole team', 'penpot/penpot'],
  ['tldraw', 'an infinite canvas', 'whiteboard SDK', 'tldraw/tldraw'],
  ['Storybook', 'build UI pieces', 'in isolation', 'storybookjs/storybook'],
  ['Rough.js', 'graphics that look', 'drawn by hand', 'rough-stuff/rough'],
  ['p5.js', 'creative coding', 'for everyone', 'processing/p5.js'],
  ['D3', 'bring data to life', 'with SVG and canvas', 'd3/d3'],
  ['Paper.js', 'vector graphics', 'scripting', 'paperjs/paper.js'],
  ['Konva', '2D canvas shapes', 'you can drag around', 'konvajs/konva'],
  ['Fabric.js', 'an object model', 'for HTML canvas', 'fabricjs/fabric.js'],
  ['PixiJS', 'fast 2D graphics', 'with WebGL', 'pixijs/pixijs'],
  ['Mermaid', 'diagrams written', 'as plain text', 'mermaid-js/mermaid'],
  ['GrapesJS', 'drag-and-drop', 'web page builder', 'GrapesJS/grapesjs'],
  ['Onlook', 'a visual editor', 'for React apps', 'onlook-dev/onlook'],
  ['chroma.js', 'colour scales and', 'conversions', 'gka/chroma.js'],
  ['SVGO', 'shrinks SVG files', 'without losing looks', 'svg/svgo'],
].map(([title, s1, s2, repo]) => ({ title, sub: [s1, s2], repo }));

export const CARDS_DESIGN = { penpot, tldraw, storybook };
export const THEME_DESIGN = { label: 'Design & canvas tools', ids: ['penpot', 'tldraw', 'storybook', ...FILL], plan: PLAN };
