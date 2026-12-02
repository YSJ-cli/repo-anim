import { INK, rectPts, ellPts, starPts, heartPts, wavePts, arcPts } from '../g.js';
import { ease, on, hop, squash, beat, jolt } from '../mo.js';
import { FILL, face, pointer, typeRuns, icon } from './kit.js';

// Theme "ui": front-end components and styling. Same drawing language as art1-5 (frame units, 1000 wide, y down).
const cl = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
// tailwind: classes are typed into the editor and the button picks each one up as it lands
const TYPE0 = 0.1, CPS = 30, typed = (a) => Math.floor(Math.max(0, a - TYPE0) * CPS);
const landed = [10, 22, 31].map((n) => TYPE0 + n / CPS);
const click = (a) => Math.max(0, Math.sin(a * 5)) ** 12 * on(a, 1.2, 0.3);

export const tailwind = {
  title: 'Tailwind CSS', color: '#0b7fb3', sub: ['style anything with', 'utility classes'], repo: 'tailwindlabs/tailwindcss',
  w: 0.62, h: 0.42, anim: 12,
  draw(g, w, h, a = 0) {
    g.rect(8, 8, w - 16, h - 16, 44, { fill: '#cfeefa', lw: 7 });
    for (const [x, y, r] of [[655, 190, 20], [945, 430, 16], [620, 520, 13]]) g.shape(starPts(x, y, r, r * 0.42, 4), { fill: '#ffd93b', lw: 4 });
    // code editor: three classes get typed, one per line, cursor blinking at the end
    g.rect(48, 150, 500, 330, 26, { fill: '#1b2440', lw: 6, grainK: 0.35 });
    for (const [k, c] of [[0, '#ff5f57'], [1, '#febc2e'], [2, '#28c840']]) g.ell(84 + k * 34, 180, 10, 10, { fill: c, ink: null, grain: false });
    const n = typed(a), o = { size: 34, align: 'center' }, L = [10, 12, 9];
    typeRuns(g, [['<', '#7dd3fc'], ['button', '#ff9ad0'], [' class=', '#7dd3fc'], ['"', '#fde68a']], 99, 76, 232, o);
    let cx = 0, cy = 0, left = n;
    ['bg-sky-400', 'rounded-full', 'shadow-lg'].forEach((s, i) => { const k = cl(left, 0, L[i]); left -= L[i];
      const x = typeRuns(g, [[s, '#9be36b']], k, 116, 282 + i * 50, o); if (k > 0 || i === 0) { cx = x; cy = 282 + i * 50; } });
    if (n >= 31) cx = typeRuns(g, [['"', '#fde68a'], ['>', '#7dd3fc']], 99, cx, cy, o);
    typeRuns(g, [['Go!', '#ffffff'], ['</', '#7dd3fc'], ['button', '#ff9ad0'], ['>', '#7dd3fc']], 99, 76, 440, o);
    if (n < 31 || Math.floor(a * 3) % 2 === 0) g.rect(cx + 3, cy - 19, 14, 38, 3, { fill: '#f1f5f9', ink: null, grain: false });
    g.sec('palette');   // the sky colour scale
    ['#e0f2fe', '#bae6fd', '#7dd3fc', '#38bdf8', '#0ea5e9', '#0369a1'].forEach((c, i) => g.rect(70 + i * 76, 48, 62, 62, 16, { fill: c, lw: 5 }));
    g.sec('wind');      // two gusts of wind drifting across
    g.line(wavePts(640, 880, 78, 12, 1.4, 0.3), { lw: 10, ink: '#4f9fc8' }); g.line(arcPts(880, 62, 18, 18, Math.PI / 2, Math.PI * 2.1, 14), { lw: 10, ink: '#4f9fc8' });
    g.line(wavePts(700, 920, 128, 10, 1.2, 1.8), { lw: 9, ink: '#4f9fc8' });
    g.sec('btn');       // the button: grey box -> sky fill -> pill -> shadow, each step when its class lands
    const s1 = n >= 10, s2 = n >= 22, s3 = n >= 31, bw = s3 ? 260 : 230, bh = s3 ? 112 : 100, r = s2 ? bh / 2 : 10;
    if (s3) g.rect(790 - bw / 2 + 6, 300 - bh / 2 + 16, bw, bh, r, { fill: '#1d6f97', lw: 5, grain: false });
    g.rect(790 - bw / 2, 300 - bh / 2, bw, bh, r, { fill: s1 ? '#38bdf8' : '#e4e4e7', lw: 6 });
    g.text('Go!', 790, 302, { size: 60, weight: 800, color: s1 ? '#ffffff' : '#71717a', stroke: s1 ? '#0b5c85' : null, slw: 8 });
    g.sec('cursor'); pointer(g, 850, 330, 1.15);
    g.sec();
  },
  parts: {
    palette: { z: 0.016, pivot: [290, 80], motion: (a) => { const k = on(a); return { r: 0.04 * Math.sin(a * 2.1) * k, y: -6 * Math.sin(a * 3.3) * k }; } },
    wind: { z: 0.02, pivot: [780, 100], motion: (a) => { const k = on(a); return { x: 28 * Math.sin(a * 1.5) * k, y: 4 * Math.sin(a * 3) * k }; } },
    btn: { z: 0.024, pivot: [790, 356], anim: 12, motion: (a) => { const j = landed.reduce((s, t) => s + jolt(a, t, 26, 7), 0);
      return { s: 1 + 0.13 * j - 0.07 * click(a), y: -5 * Math.sin(a * 2.4) * on(a) }; } },
    cursor: { z: 0.032, pivot: [850, 330], delay: 0.3, motion: (a) => { const k = on(a, 0.3);
      return { x: 14 * Math.sin(a * 1.3) * k, y: 10 * Math.sin(a * 1.9) * k - 8 * click(a), s: 1 - 0.12 * click(a) }; } },
  },
  front: { w: 0.6, h: 0.075, dz: 0.07, anim: 20,
    draw(g, w, h, a = 0) {   // utility chips light up one after another
      g.rect(6, 6, w - 12, h - 12, (h - 12) / 2, { fill: '#1b2440', lw: 6 });
      const chips = ['flex', 'p-6', 'gap-4', 'text-xl', 'font-bold', 'md:grid'], hi = Math.floor(a * 4) % chips.length; let x = 52;
      chips.forEach((s, i) => { const wd = s.length * 18 + 28, lit = a > 0.05 && i === hi;
        g.rect(x, h / 2 - 30 - (lit ? 4 : 0), wd, 60 + (lit ? 8 : 0), 30, { fill: lit ? '#38bdf8' : '#2e3a63', ink: null });
        g.text(s, x + wd / 2, h / 2 + 1, { size: 30, font: 'mono', weight: 700, color: lit ? '#0b1a33' : '#cfe8ff' }); x += wd + 14; });
    } },
};

export const shadcn = {
  title: 'shadcn/ui', color: '#1c1414', sub: ['copy-paste components', 'that you own'], repo: 'shadcn-ui/ui',
  w: 0.5, h: 0.46, anim: 12,
  draw(g, w, h, a = 0) {
    g.rect(30, 230, 940, 670, 40, { fill: '#18181b', lw: 7, grainK: 0.4 });
    for (const [k, c] of [[0, '#ff5f57'], [1, '#febc2e'], [2, '#28c840']]) g.ell(84 + k * 38, 272, 12, 12, { fill: c, ink: null, grain: false });
    g.text('components.tsx', 600, 274, { size: 30, font: 'mono', weight: 600, color: '#a1a1aa' });
    g.rect(52, 316, 896, 562, 26, { fill: '#f4f4f5', lw: 5 });
    // checkboxes tick one by one
    ['Accept terms', 'Dark mode', 'Notify me'].forEach((s, i) => { const y = 400 + i * 88, on1 = a > 0.3 + i * 0.3;
      g.rect(90, y - 27, 54, 54, 12, { fill: on1 ? '#18181b' : '#ffffff', lw: 5, grain: false });
      if (on1) g.line([[102, y + 1], [114, y + 13], [132, y - 12]], { lw: 8, ink: '#ffffff' });
      g.text(s, 170, y + 2, { size: 40, weight: 600, align: 'left', color: '#27272a' }); });
    g.rect(90, 684, 420, 18, 9, { fill: '#d4d4d8', lw: 4, grain: false });
    g.rect(90, 762, 190, 80, 20, { fill: '#ffffff', lw: 5 }); g.text('Cancel', 185, 804, { size: 36, weight: 700, color: '#27272a' });
    g.rect(300, 762, 190, 80, 20, { fill: '#18181b', lw: 5 }); g.text('Save', 395, 804, { size: 36, weight: 700, color: '#ffffff' });
    g.rect(640, 372, 210, 100, 50, { fill: '#18181b', lw: 6 });
    // a profile card with a badge
    g.rect(600, 530, 320, 300, 26, { fill: '#ffffff', lw: 5 });
    g.ell(664, 594, 34, 34, { fill: '#fda4af', lw: 5 }); g.text('Ava Lin', 714, 586, { size: 38, weight: 700, align: 'left', color: '#18181b' });
    g.text('@ava', 714, 624, { size: 28, weight: 500, align: 'left', color: '#71717a' });
    g.rect(630, 670, 260, 18, 9, { fill: '#e4e4e7', ink: null }); g.rect(630, 704, 190, 18, 9, { fill: '#e4e4e7', ink: null });
    g.rect(630, 752, 110, 50, 25, { fill: '#18181b', ink: null }); g.text('New', 685, 778, { size: 28, weight: 700, color: '#ffffff' });
    g.sec('knob'); g.ell(300, 693, 32, 32, { fill: '#ffffff', lw: 6 });
    g.sec('toggle'); g.ell(692, 422, 40, 40, { fill: '#ffffff', lw: 5 }); face(g, 692, 424, 34);
    g.sec('clip');       // the clipboard mascot that pasted all of this in
    g.rect(84, 26, 210, 250, 26, { fill: '#c98d55', lw: 6 }); g.rect(106, 66, 166, 190, 12, { fill: '#ffffff', lw: 5 });
    g.rect(140, 8, 98, 48, 16, { fill: '#a1a1aa', lw: 5 }); face(g, 189, 160, 66, { mouth: 'o' });
    g.sec('copied');
    g.rect(330, 40, 330, 116, 44, { fill: '#bbf7d0', lw: 6 }); g.shape([[352, 120], [296, 172], [400, 146]], { fill: '#bbf7d0', lw: 6 });
    g.flat(rectPts(346, 104, 80, 44, 0), '#bbf7d0');
    g.text('Copied!', 470, 100, { size: 54, weight: 800, color: '#14532d' }); g.line([[600, 98], [614, 112], [638, 84]], { lw: 8, ink: '#14532d' });
    g.sec();
  },
  parts: {
    knob: { z: 0.014, pivot: [300, 693], motion: (a) => ({ x: 150 * Math.sin(a * 1.8) * on(a) }) },
    toggle: { z: 0.016, pivot: [692, 422], motion: (a) => { const p = (a % 1.8) / 1.8, f = p < 0.5 ? ease(p / 0.12) : 1 - ease((p - 0.5) / 0.12);
      return { x: 108 * f * on(a), r: 0.4 * Math.sin(Math.PI * f) }; } },
    clip: { z: 0.026, pivot: [189, 276], motion: (a) => { const k = on(a, 0.3), b = hop(a, 3.8); return { y: -30 * b * k, r: 0.05 * Math.sin(a * 3.8) * k, ...squash(b, k, 0.12) }; } },
    copied: { z: 0.032, pivot: [300, 170], delay: 0.35, motion: (a) => { const k = on(a, 0.45); return { r: 0.06 * Math.sin(a * 3) * k, s: 1 + 0.07 * Math.sin(a * 6) * k }; } },
  },
  front: { w: 0.5, h: 0.07, dz: 0.06, anim: 15,
    draw(g, w, h, a = 0) {   // the install command types itself, then a green check
      g.rect(6, 6, w - 12, h - 12, 26, { fill: '#18181b', lw: 6, grain: false });
      const n = Math.floor(Math.max(0, a - 0.1) * 20), y = h / 2 + 2, o = { size: 40 };
      g.text('$', 52, y, { size: 40, font: 'mono', color: '#4ade80' });
      const x = typeRuns(g, [['npx ', '#e4e4e7'], ['shadcn ', '#c4b5fd'], ['add ', '#e4e4e7'], ['button', '#fde68a']], n, 86, y, o);
      if (n < 21) { if (Math.floor(a * 3) % 2 === 0) g.rect(x + 4, h / 2 - 22, 18, 44, 3, { fill: '#e4e4e7', ink: null, grain: false }); }
      else { const s = 1 + 0.3 * Math.exp(-(a - 1.15) * 6); g.ell(900, h / 2, 34 * s, 34 * s, { fill: '#4ade80', ink: null }); g.line([[882, h / 2], [896, h / 2 + 14], [920, h / 2 - 14]], { lw: 8, ink: '#14532d' }); }
    } },
};

export const lucide = {
  title: 'Lucide', color: '#c2410c', sub: ['open icons drawn', 'in one clean stroke'], repo: 'lucide-icons/lucide',
  w: 0.62, h: 0.5, anim: 12,
  draw(g, w, h, a = 0) {
    // the big tile: a smiling sun icon gets drawn stroke by stroke on the 24-unit icon grid
    g.rect(60, 70, 400, 400, 44, { fill: '#ffffff', lw: 6 });
    if (g.on && !g.sketch) { const c = g.ctx; c.save(); c.strokeStyle = '#f3dcc2'; c.lineWidth = 2;
      for (let k = 1; k < 24; k++) { const v = 70 + k * 400 / 24; c.beginPath(); c.moveTo(v, 90); c.lineTo(v, 450); c.moveTo(80, v); c.lineTo(440, v); c.stroke(); } c.restore(); }
    const p1 = ease((a - 0.1) / 0.5), ink = '#ea580c';
    if (p1 > 0.01) g.line(arcPts(260, 270, 78, 78, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p1, Math.max(4, Math.round(40 * p1))), { lw: 20, ink, jit: 0.5 });
    for (let i = 0; i < 8; i++) { const e = ease((a - 0.55 - i * 0.05) / 0.12); if (e <= 0) continue;
      const an = -Math.PI / 2 + i * Math.PI / 4, r0 = 112, r1 = 112 + 44 * e;
      g.line([[260 + Math.cos(an) * r0, 270 + Math.sin(an) * r0], [260 + Math.cos(an) * r1, 270 + Math.sin(an) * r1]], { lw: 20, ink, jit: 0.4 }); }
    if (a > 1.05) { g.ell(232, 256, 9, 12, { fill: ink, ink: null, grain: false }); g.ell(288, 256, 9, 12, { fill: ink, ink: null, grain: false });
      g.line(arcPts(260, 272, 34, 26, 0.45, Math.PI - 0.45, 12), { lw: 16, ink }); }
    // the icon set below
    g.rect(60, 540, 880, 200, 44, { fill: '#fff2e0', lw: 6 });
    ['home', 'search', 'mail', 'user', 'check', 'plus'].forEach((k, i) => icon(g, k, 140 + i * 144, 640, 1.05, INK, 11));
    const tile = (x, y) => g.rect(x - 92, y - 92, 184, 184, 38, { fill: '#ffffff', lw: 6 });
    g.sec('heart'); tile(620, 170); icon(g, 'heart', 620, 170, 1.25, '#e0443e', 12, '#ffd1d1');
    g.sec('star'); tile(840, 170); icon(g, 'star', 840, 170, 1.3, '#d97706', 12, '#fff1b8');
    g.sec('bell'); tile(620, 392);
    g.shape([[565, 440], [580, 420], [580, 380], ...arcPts(620, 382, 40, 46, Math.PI, Math.PI * 2, 14).slice(1, -1), [660, 380], [660, 420], [675, 440]], { fill: '#dbeafe', ink: '#2563eb', lw: 12, jit: 0.5 });
    g.ell(620, 458, 12, 10, { fill: '#2563eb', ink: null }); g.line([[620, 326], [620, 336]], { lw: 12, ink: '#2563eb' });
    g.sec('zap'); tile(840, 392);
    g.shape([[852, 322], [800, 404], [838, 404], [826, 462], [880, 380], [842, 380]], { fill: '#fef08a', ink: '#ca8a04', lw: 12, jit: 0.4 });
    g.sec();
  },
  parts: {
    heart: { z: 0.018, pivot: [620, 170], motion: (a) => ({ s: 1 + 0.14 * beat(a, 1.3) * on(a) }) },
    star: { z: 0.022, pivot: [840, 170], delay: 0.08, motion: (a) => { const k = on(a); return { r: 0.22 * Math.sin(a * 2.2) * k, s: 1 + 0.05 * Math.sin(a * 4.4) * k }; } },
    bell: { z: 0.02, pivot: [620, 310], delay: 0.16, motion: (a) => ({ r: 0.32 * Math.sin(a * 14) * Math.exp(-(a % 1.6) * 2.6) * on(a, 0.35, 0.2) }) },
    zap: { z: 0.024, pivot: [840, 392], delay: 0.24, motion: (a) => { const k = on(a, 0.4), b = hop(a, 3.2); return { y: -16 * b * k, s: 1 + 0.16 * jolt(a % 1.4, 0.15, 26, 6) * k }; } },
  },
  front: { w: 0.58, h: 0.085, dz: 0.07, anim: 20,
    draw(g, w, h, a = 0) {   // size slider swings, the icons on the right grow and shrink with it
      g.rect(6, 6, w - 12, h - 12, 30, { fill: '#2a2833', lw: 6, grain: false });
      const p = 0.5 - 0.5 * Math.cos(a * 2.4), y = h / 2;
      g.text('size', 50, y + 2, { size: 36, font: 'mono', color: '#c9c4d6', align: 'left' });
      g.rect(170, y - 6, 320, 12, 6, { fill: '#5b5966', ink: null }); g.rect(170, y - 6, 4 + 316 * p, 12, 6, { fill: '#ea580c', ink: null });
      g.ell(172 + 316 * p, y, 22, 22, { fill: '#ffffff', ink: null });
      g.text(`${Math.round(16 + 32 * p)}px`, 590, y + 2, { size: 38, font: 'mono', color: '#ffffff' });
      const s = 0.45 + 0.35 * p; ['heart', 'star', 'check'].forEach((k, i) => icon(g, k, 730 + i * 95, y, s, '#ffffff', 8));
    } },
};

const PLAN = [
  ['Tailwind CSS', 'style anything with', 'utility classes', 'tailwindlabs/tailwindcss'],
  ['shadcn/ui', 'copy-paste components', 'that you own', 'shadcn-ui/ui'],
  ['Lucide', 'open icons drawn', 'in one clean stroke', 'lucide-icons/lucide'],
  ['Radix Primitives', 'unstyled, accessible', 'UI building blocks', 'radix-ui/primitives'],
  ['Bootstrap', 'the classic kit for', 'responsive sites', 'twbs/bootstrap'],
  ['Material UI', 'React components in', 'Material Design', 'mui/material-ui'],
  ['Chakra UI', 'accessible React', 'components, themeable', 'chakra-ui/chakra-ui'],
  ['Ant Design', 'an enterprise-grade', 'React UI library', 'ant-design/ant-design'],
  ['daisyUI', 'ready-made component', 'classes for Tailwind', 'saadeghi/daisyui'],
  ['Headless UI', 'fully unstyled,', 'accessible widgets', 'tailwindlabs/headlessui'],
  ['Mantine', '100+ React components', 'and handy hooks', 'mantinedev/mantine'],
  ['Heroicons', 'hand-crafted SVG', 'icons, MIT licensed', 'tailwindlabs/heroicons'],
  ['Open Props', 'ready CSS variables', 'for design tokens', 'argyleink/open-props'],
  ['Panda CSS', 'type-safe styles', 'with zero runtime', 'chakra-ui/panda'],
  ['UnoCSS', 'an instant, on-demand', 'atomic CSS engine', 'unocss/unocss'],
].map(([title, s1, s2, repo]) => ({ title, sub: [s1, s2], repo }));

export const CARDS_UI = { tailwind, shadcn, lucide };
export const THEME_UI = { label: 'Front-end UI & styling', ids: ['tailwind', 'shadcn', 'lucide', ...FILL], plan: PLAN };
