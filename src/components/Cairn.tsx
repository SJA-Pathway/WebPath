"use client";

import { motion, AnimatePresence } from "framer-motion";

import type { Stone } from "@/lib/stones";

const TONES = ["var(--stone-a)", "var(--stone-b)", "var(--stone-c)", "var(--stone-d)"];

/** An organic pebble: domed top, softer flattened base. Centered on (0,0). */
function pebble(w: number, h: number) {
  const a = w / 2;
  return `M ${-a} 0 C ${-a} ${-h * 1.05}, ${a} ${-h * 1.05}, ${a} 0 C ${a} ${h * 0.42}, ${-a} ${h * 0.42}, ${-a} 0 Z`;
}

/** Stack stones bottom-up. A pebble reaches ~0.79h above its centre and ~0.31h below; stones nest slightly. */
function layoutStones(stones: Stone[]) {
  const placed: (Stone & { cy: number })[] = [];
  let top = 0;
  for (const st of stones) {
    const cy = top + st.h * 0.31;
    top = cy + st.h * 0.79 - 2;
    placed.push({ ...st, cy });
  }
  return { placed, top };
}

type Props = {
  stones: Stone[];
  className?: string;
  delay?: number;
  /** Mark the newest stone with the accent colour (used on the contribute page). */
  accentLast?: boolean;
  title?: string;
};

export default function Cairn({ stones, className, delay = 0, accentLast = false, title = "A cairn of stacked stones" }: Props) {
  const W = 220;
  const { placed, top } = layoutStones(stones);
  const H = Math.max(top + 30, 140);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={title}>
      <ellipse cx={W / 2} cy={H - 8} rx={95} ry={7} fill="var(--ink)" opacity={0.08} />
      <AnimatePresence initial>
        {placed.map((st, i) => {
          const isAccent = accentLast && i === placed.length - 1 && placed.length > 0;
          const baseY = H - 12 - st.cy;
          return (
            <motion.g
              key={st.id}
              initial={{ y: -H - 60, opacity: 0, rotate: st.tilt * 3 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 40, opacity: 0, transition: { duration: 0.3 } }}
              transition={{ type: "spring", stiffness: 210, damping: 16, mass: 0.9, delay: delay + i * 0.16 }}
            >
              <g transform={`translate(${W / 2 + st.dx} ${baseY}) rotate(${st.tilt})`}>
                <path d={pebble(st.w, st.h)} fill={isAccent ? "var(--accent)" : TONES[st.tone]} />
                <path
                  d={pebble(st.w * 0.62, st.h * 0.42)}
                  transform={`translate(${-st.w * 0.12} ${-st.h * 0.45})`}
                  fill="var(--stone-shine)"
                />
              </g>
            </motion.g>
          );
        })}
      </AnimatePresence>
    </svg>
  );
}

/** Tiny static cairn used as the logo mark. */
export function CairnMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d={pebble(26, 7)} transform="translate(16 26)" fill="var(--stone-b)" />
      <path d={pebble(19, 6)} transform="translate(15 18.5)" fill="var(--stone-a)" />
      <path d={pebble(12, 5)} transform="translate(16.5 12)" fill="var(--stone-c)" />
      <path d={pebble(7, 4)} transform="translate(16 6.6)" fill="var(--accent)" />
    </svg>
  );
}
