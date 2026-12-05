"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import PillFilter, { Level } from "./PillFilter";
import TopicCard from "./TopicCard";
import { Topic } from "@/data";

export default function TopicsListSection({ topics, pathSlug }: { topics: Topic[]; pathSlug: string }) {
  const [filter, setFilter] = useState<Level[]>([]);
  const shown = filter.length === 0 ? topics : topics.filter((t) => filter.includes(t.level));

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-center">
        <h2 className="display text-2xl font-medium">The trail</h2>
        <PillFilter onChange={setFilter} />
      </div>

      <div ref={ref} className="relative mt-12">
        {/* The trail line: a faint dashed path with an ember line that fills as you scroll. */}
        <div className="absolute bottom-6 left-[27px] top-6 w-[3px] md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
          <div className="h-full w-full bg-[repeating-linear-gradient(to_bottom,var(--line)_0_8px,transparent_8px_16px)]" />
          <motion.div style={{ scaleY: progress }} className="absolute inset-0 origin-top rounded-full bg-accent" />
        </div>

        <ol className="space-y-8 md:space-y-4">
          <AnimatePresence initial={false}>
            {shown.map((topic) => {
              const i = topics.findIndex((t) => t.slug === topic.slug);
              return (
                <motion.li
                  key={topic.slug}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <TopicCard topic={topic} pathSlug={pathSlug} index={i} side={i % 2 === 0 ? "left" : "right"} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>

        {shown.length === 0 && (
          <p className="py-16 text-center text-ink-2">No topics at that level yet. Clear the filter, or add one yourself.</p>
        )}

        <div className="relative mt-10 flex justify-start md:justify-center">
          <span className="ml-[14px] inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper md:ml-0">
            Summit reached · more stones coming
          </span>
        </div>
      </div>
    </div>
  );
}
