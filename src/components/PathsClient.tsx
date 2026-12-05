"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Path } from "@/data/types";
import PathCard from "./PathCard";
import SearchBar from "./SearchBar";
import Cairn from "./Cairn";
import { makeStones } from "@/lib/stones";

const emptyStones = makeStones(3, 9);

export default function PathsClient({ paths }: { paths: Path[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return paths;
    return paths.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.topics.some((t) => t.title.toLowerCase().includes(q) || t.level.includes(q)),
    );
  }, [query, paths]);

  return (
    <section className="relative mx-auto -mt-16 max-w-6xl px-6">
      <div className="mx-auto max-w-xl">
        <SearchBar placeholder="Search paths, topics or a level like “beginner”" onChange={setQuery} />
      </div>

      <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <PathCard path={p} index={paths.indexOf(p)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center py-16 text-center">
          <Cairn stones={emptyStones} className="w-28" title="A small cairn" />
          <p className="display mt-6 text-2xl">No trail matches “{query}”.</p>
          <p className="mt-2 max-w-md text-ink-2">
            Try a broader word like “react” or “api”. If the path you want doesn&rsquo;t exist yet, you can propose it on
            the contribute page.
          </p>
        </motion.div>
      )}
    </section>
  );
}
