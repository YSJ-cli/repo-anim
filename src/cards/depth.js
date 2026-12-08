// Per-card layer depth for the UI lineup. Each card gets its own [near, far] stand-off for its sticker parts, chosen
// from what the card shows: icon cards sit close to the paper, stacked-page cards fan out deep. Inside a card the
// parts keep their authored order and relative spacing (their z), only re-spread over the card's own range.
// The result is the final distance off the card (pd.zd, no global multiplier). ?tiers=0 restores z * DEPTH.
import { tailwind, shadcn, lucide, radix, bootstrap } from './ui.js';
import { mui, chakra, antd, daisyui } from './ui2.js';
import { headlessui, mantine, heroicons } from './ui3.js';
import { openprops, pandacss, unocss } from './ui4.js';

const SHALLOW = { name: 'shallow', range: [0.01, 0.03], front: 0.055 };
const MID = { name: 'mid', range: [0.012, 0.05] };              // front strip keeps its own dz
const DEEP = { name: 'deep', range: [0.012, 0.08], front: 0.08 };
const TIERS = [
  [SHALLOW, [lucide, heroicons, openprops, unocss]],
  [MID, [tailwind, shadcn, headlessui, daisyui, pandacss, antd]],
  [DEEP, [bootstrap, radix, chakra, mui, mantine]],
];

export const DEPTH_TIERS = new URLSearchParams(globalThis.location?.search || '').get('tiers') !== '0';

if (DEPTH_TIERS) for (const [tier, cards] of TIERS) for (const c of cards) {
  c.depthTier = tier.name;
  if (tier.front && c.front) c.front.dz = tier.front;
  const parts = Object.values(c.parts || {}); if (!parts.length) continue;
  const zs = parts.map((p) => p.z ?? 0.018), lo = Math.min(...zs), hi = Math.max(...zs), [n, f] = tier.range;
  for (const p of parts) p.zd = hi - lo > 1e-6 ? n + (f - n) * ((p.z ?? 0.018) - lo) / (hi - lo) : (n + f) / 2;
}
