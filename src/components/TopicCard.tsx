"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Topic } from "@/data/types";

const levelDots: Record<string, number> = { beginner: 1, intermediate: 2, advanced: 3 };

/** One stop on the trail. Alternates sides around the centre line on wide screens. */
export default function TopicCard({
  topic,
  pathSlug,
  index,
  side = "left",
}: {
  topic: Topic;
  pathSlug: string;
  index: number;
  side?: "left" | "right";
}) {
  const dots = levelDots[topic.level] ?? 1;

  return (
    <div className={`relative flex items-center gap-5 md:gap-0 ${side === "right" ? "md:flex-row-reverse" : ""}`}>
      {/* Marker stone */}
      <motion.span
        initial={{ scale: 0, rotate: -30 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ type: "spring", stiffness: 260, damping: 15 }}
        className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-[46%_54%_50%_50%/60%_58%_42%_40%] border-4 border-paper bg-card text-sm font-semibold text-ink shadow-soft md:absolute md:left-1/2 md:-translate-x-1/2"
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      <motion.div
        initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`min-w-0 flex-1 md:w-[calc(50%-48px)] md:flex-none ${side === "left" ? "md:mr-auto" : "md:ml-auto"}`}
      >
        <Link
          href={`/paths/${pathSlug}/${topic.slug}`}
          className="group block rounded-[24px] border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-soft"
        >
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink-3">
            <span className="flex gap-1" aria-hidden="true">
              {[1, 2, 3].map((d) => (
                <span key={d} className={`h-1.5 w-4 rounded-full ${d <= dots ? "bg-accent" : "bg-line"}`} />
              ))}
            </span>
            {topic.level}
          </div>
          <h3 className="display mt-3 text-2xl font-medium text-ink transition-colors group-hover:text-accent">{topic.title}</h3>
          <p className="mt-2 line-clamp-2 text-ink-2">{topic.description}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
            Read
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </motion.div>
    </div>
  );
}
