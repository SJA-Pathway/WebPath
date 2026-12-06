"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Footprints, Mountain, SquareKanban } from "lucide-react";
import { FaDiscord, FaWhatsapp } from "react-icons/fa";
import { paths } from "@/data";
import { useRSSFeed } from "@/data/xmlParser";
import Cairn from "@/components/Cairn";
import { makeStones } from "@/lib/stones";
import Ridges from "@/components/Ridges";
import PathCard from "@/components/PathCard";
import Reveal from "@/components/Reveal";
import { DISCORD_URL, KANBAN_URL, WHATSAPP_URL } from "@/lib/site";

const heroStones = makeStones(6, 11);
const topicCount = paths.reduce((n, p) => n + p.topics.length, 0);

const words = ["Mark", "the", "way", "through"];

export default function Home() {
  const { data, loading } = useRSSFeed();
  const updates = (Array.isArray(data) ? data : []).slice(0, 5);

  return (
    <>
      {/* HERO */}
      <section className="sky relative flex min-h-[100svh] items-center overflow-hidden pb-48 pt-32 md:pb-56">
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.25fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-4 py-2 text-sm text-ink-2 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Free · open source · built by its learners
            </motion.p>

            <h1 className="display mt-7 text-[2.9rem] font-medium leading-[1.02] text-ink sm:text-6xl md:text-7xl lg:text-[5.4rem]">
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  className="mr-[0.22em] inline-block"
                  initial={{ opacity: 0, y: 40, rotate: 2 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {w}
                </motion.span>
              ))}
              <motion.span
                className="inline-block italic text-accent"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                web{" "}
                <span className="relative inline-block">
                development.
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                  <motion.path
                    d="M2 9 C 60 3, 120 3, 170 7 S 260 10, 298 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: 1.1, ease: "easeInOut" }}
                  />
                </svg>
                </span>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl"
            >
              A cairn is a stack of stones left by hikers to mark the trail. Cairn is the same idea for learning to code:
              pick a path, learn at your own pace, and leave a stone for whoever comes next.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/paths"
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-accent-ink shadow-soft transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Start the trail
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contribute"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-line bg-card/70 px-8 text-base font-semibold text-ink backdrop-blur transition-colors hover:border-ink"
              >
                Add a stone
              </Link>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-12 flex flex-wrap gap-x-10 gap-y-4"
            >
              {[
                { k: "Trails", v: paths.length },
                { k: "Topics", v: topicCount },
                { k: "Cost", v: "Free" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-xs uppercase tracking-[0.18em] text-ink-3">{s.k}</dt>
                  <dd className="display text-3xl font-medium text-ink">{s.v}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <div className="relative mx-auto w-full max-w-[300px] md:max-w-[380px]">
            <motion.div
              className="absolute inset-x-6 bottom-6 top-16 rounded-full bg-accent-soft blur-3xl"
              animate={{ opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />
            <Cairn stones={heroStones} delay={0.5} className="relative w-full drop-shadow-sm" title="Six stones stacking into a cairn" />
          </div>
        </div>
        <Ridges />
      </section>

      {/* HOW IT WORKS */}
      <section className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">How the cairn grows</p>
          <h2 className="display mt-4 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            Built by the people who walk it.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { icon: Footprints, t: "Pass through", d: "Follow a trail from the basics to real projects. Every topic has an explanation, code you can run, and hand-picked resources." },
            { icon: Mountain, t: "Leave a stone", d: "Spotted a typo, a better example or a missing topic? Add it. Small contributions are what make the path easier to follow." },
            { icon: BookOpen, t: "The trail gets clearer", d: "Stones stack instead of replacing each other, so the roadmap gets richer with every learner who passes by." },
          ].map((s, i) => (
            <Reveal key={s.t} delay={i * 0.12}>
              <div className="group h-full rounded-[28px] border border-line bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <s.icon size={24} />
                  </span>
                  <span className="display text-5xl font-light italic text-ink-3/30">{i + 1}</span>
                </div>
                <h3 className="display mt-8 text-2xl font-medium">{s.t}</h3>
                <p className="mt-3 text-ink-2">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PATHS */}
      <section className="relative bg-paper-2 py-24 md:py-32">
        <div className="topo absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Choose your trail</p>
              <h2 className="display mt-4 text-4xl font-medium md:text-6xl">Three ways up the mountain.</h2>
            </div>
            <Link href="/paths" className="group inline-flex min-h-11 items-center gap-2 font-semibold text-ink">
              See every path <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paths.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1} className="h-full">
                <PathCard path={p} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT STONES */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Fresh on the trail</p>
          <h2 className="display mt-4 text-4xl font-medium md:text-6xl">Recently placed stones.</h2>
        </Reveal>
        <ol className="mt-14 divide-y divide-line border-y border-line">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <li key={i} className="flex items-center gap-6 py-7" aria-hidden="true">
                  <span className="skeleton h-8 w-10 rounded-lg" />
                  <span className="flex-1 space-y-2">
                    <span className="skeleton block h-5 w-1/3 rounded-md" />
                    <span className="skeleton block h-4 w-2/3 rounded-md" />
                  </span>
                </li>
              ))
            : updates.length > 0
              ? updates.map((u, i) => {
                  let href = u.link;
                  try {
                    href = new URL(u.link).pathname;
                  } catch {
                    /* keep the original link */
                  }
                  return (
                    <motion.li
                      key={u.link}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.6 }}
                    >
                      <Link href={href} className="group flex items-center gap-6 py-7 transition-colors">
                        <span className="display w-10 text-3xl font-light italic text-ink-3/50 transition-colors group-hover:text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="display block text-xl font-medium text-ink md:text-2xl">{u.title}</span>
                          <span className="mt-1 block truncate text-ink-2">{u.description}</span>
                        </span>
                        <ArrowUpRight size={22} className="shrink-0 text-ink-3 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                      </Link>
                    </motion.li>
                  );
                })
              : (
                  <li className="flex flex-col items-center py-16 text-center">
                    <Cairn stones={makeStones(3, 4)} className="w-24" title="A small cairn" />
                    <p className="mt-4 text-ink-2">No new stones yet. Be the first to add one on the contribute page.</p>
                  </li>
                )}
        </ol>
      </section>

      {/* COMMUNITY */}
      <section className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-ink px-8 py-14 text-paper md:px-14 md:py-20">
            <div className="absolute -right-10 bottom-0 hidden w-72 opacity-90 md:block" aria-hidden="true">
              <Cairn stones={makeStones(5, 23)} accentLast />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Walk with others</p>
            <h2 className="display mt-4 max-w-2xl text-4xl font-medium leading-tight md:text-5xl">
              You don&rsquo;t have to find the way alone.
            </h2>
            <p className="mt-5 max-w-xl text-lg opacity-80">
              Over 100 learners on Discord and 1,000+ following on WhatsApp. Ask questions, find a first task, and get
              help with your first pull request.
            </p>
            <div className="relative mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-paper px-7 font-semibold text-ink transition-transform hover:-translate-y-0.5">
                <FaDiscord size={20} /> Join the Discord
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-paper/25 px-7 font-semibold transition-colors hover:bg-paper/10">
                <FaWhatsapp size={20} /> Follow on WhatsApp
              </a>
              <a href={KANBAN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-paper/25 px-7 font-semibold transition-colors hover:bg-paper/10">
                <SquareKanban size={20} /> Pick a task
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
