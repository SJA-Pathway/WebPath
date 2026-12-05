"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Layout, Server } from "lucide-react";
import { Path } from "@/data/types";

const icons = { layout: Layout, server: Server, layers: Layers } as const;

/** A path as a trail sign: number, title, and one stone per topic. */
export default function PathCard({ path, index }: { path: Path; index: number }) {
  const Icon = icons[path.icon as keyof typeof icons] ?? Layout;
  const levels = new Set(path.topics.map((t) => t.level));

  return (
    <motion.div whileHover="hover" initial="rest" animate="rest" className="h-full">
      <Link
        href={`/paths/${path.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-card p-7 shadow-soft transition-colors duration-300 hover:border-accent/60"
      >
        <motion.div
          variants={{ rest: { scale: 0.6, opacity: 0 }, hover: { scale: 1, opacity: 1 } }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-soft blur-2xl"
          aria-hidden="true"
        />

        <div className="relative flex items-start justify-between">
          <span className="display text-6xl font-light italic leading-none text-ink-3/40">
            {String(index + 1).padStart(2, "0")}
          </span>
          <motion.span
            variants={{ rest: { rotate: 0 }, hover: { rotate: -10, y: -3 } }}
            className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-paper text-ink"
          >
            <Icon size={22} strokeWidth={1.6} />
          </motion.span>
        </div>

        <h3 className="display relative mt-8 text-3xl font-medium text-ink">{path.title}</h3>
        <p className="relative mt-3 line-clamp-3 text-ink-2">{path.description}</p>

        <div className="relative mt-auto pt-8">
          <div className="flex items-end gap-1.5" aria-label={`${path.topics.length} topics`}>
            {path.topics.map((t, i) => (
              <motion.span
                key={t.slug}
                variants={{ rest: { y: 0 }, hover: { y: [0, -6, 0] } }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
                className="block rounded-full"
                style={{
                  width: 18 + ((i * 7) % 10),
                  height: 10 + ((i * 5) % 6),
                  background: i === path.topics.length - 1 ? "var(--accent)" : `var(--stone-${"abcd"[i % 4]})`,
                }}
              />
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
            <span className="text-sm text-ink-3">
              {path.topics.length} topics · {levels.size === 1 ? [...levels][0] : `${levels.size} levels`}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
              Walk this trail
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
