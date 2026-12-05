export type Stone = { w: number; h: number; tone: number; tilt: number; dx: number; id: string };

/** Deterministic pseudo-random stones, widest at the bottom, so server and client render the same cairn. */
export function makeStones(count: number, seed = 7): Stone[] {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, i) => makeStone(i, count, rand));
}

export function makeStone(i: number, total: number, rand: () => number = Math.random): Stone {
  const t = total <= 1 ? 0 : i / (total - 1);
  const w = 150 - t * 80 + (rand() - 0.5) * 18;
  return {
    w,
    h: 34 - t * 10 + (rand() - 0.5) * 6,
    tone: Math.floor(rand() * 4),
    tilt: (rand() - 0.5) * 9,
    dx: (rand() - 0.5) * 14,
    id: `s${i}-${Math.round(w)}`,
  };
}
