"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/** Layered mountain ridges with a gentle scroll parallax and a trail that draws itself. */
export default function Ridges({ className = "", trail = true }: { className?: string; trail?: boolean }) {
  const { scrollY } = useScroll();
  const far = useTransform(scrollY, [0, 600], [0, 60]);
  const mid = useTransform(scrollY, [0, 600], [0, 30]);

  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="block h-[180px] w-full md:h-[260px]">
        <motion.path
          style={{ y: far }}
          fill="var(--ridge-1)"
          d="M0 190 L120 120 L210 160 L330 70 L450 150 L560 100 L690 170 L820 60 L960 150 L1080 95 L1210 160 L1330 110 L1440 150 L1440 320 L0 320 Z"
        />
        <motion.path
          style={{ y: mid }}
          fill="var(--ridge-2)"
          d="M0 230 L140 170 L260 215 L400 140 L520 205 L660 160 L800 225 L930 150 L1060 210 L1200 165 L1320 220 L1440 185 L1440 320 L0 320 Z"
        />
        <path
          fill="var(--ridge-3)"
          d="M0 270 C 180 240, 300 290, 480 262 C 660 234, 760 286, 960 260 C 1140 236, 1260 280, 1440 255 L1440 320 L0 320 Z"
        />
        {trail && (
          <motion.path
            d="M80 318 C 260 300, 380 285, 520 288 C 700 292, 820 276, 980 270 C 1120 265, 1230 262, 1330 258"
            fill="none"
            stroke="var(--accent)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="2 12"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 2.4, delay: 0.8, ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
}
