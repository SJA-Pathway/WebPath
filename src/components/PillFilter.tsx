"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export type Level = "beginner" | "intermediate" | "advanced";
const levels: Level[] = ["beginner", "intermediate", "advanced"];

export default function PillFilter({ onChange }: { onChange: (values: Level[]) => void }) {
  const [selected, setSelected] = useState<Set<Level>>(new Set());

  const toggle = (level: Level) => {
    const next = new Set(selected);
    if (next.has(level)) next.delete(level);
    else next.add(level);
    setSelected(next);
    onChange(Array.from(next));
  };

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by level">
      {levels.map((level) => {
        const on = selected.has(level);
        return (
          <motion.button
            key={level}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => toggle(level)}
            aria-pressed={on}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium capitalize transition-colors ${
              on ? "border-accent bg-accent text-accent-ink" : "border-line bg-card text-ink-2 hover:border-ink-3 hover:text-ink"
            }`}
          >
            {on && <Check size={15} />}
            {level}
          </motion.button>
        );
      })}
    </div>
  );
}
