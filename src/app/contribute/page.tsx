"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, GitBranch, GitFork, GitPullRequest, Link2, PenLine, Plus, RotateCcw, SquareKanban } from "lucide-react";
import { FaDiscord, FaWhatsapp } from "react-icons/fa";
import Cairn from "@/components/Cairn";
import { makeStone, makeStones, type Stone } from "@/lib/stones";
import Reveal from "@/components/Reveal";
import { CodeBlock } from "@/components/TopicExtras";
import { DISCORD_URL, GOOD_FIRST_URL, KANBAN_URL, REPO_URL, WHATSAPP_URL } from "@/lib/site";

const START = 4;
const MAX = 11;

const ways = [
  { icon: PenLine, t: "Write a topic", d: "Explain something you recently learned. Fresh eyes write the clearest beginner guides." },
  { icon: Link2, t: "Add a resource", d: "Found a tutorial, doc or video that finally made it click? Link it on the right topic." },
  { icon: Compass, t: "Propose a path", d: "DevOps, AI, mobile, design? Open an issue and help map a brand new trail." },
  { icon: GitBranch, t: "Improve the site", d: "Animations, accessibility, performance, search. Real Next.js work for your portfolio." },
];

const steps = [
  { icon: SquareKanban, t: "Pick a card", d: "Open the Kanban board and choose a task. Issues labelled “good first issue” are made for first-timers. Comment to claim it." },
  { icon: GitFork, t: "Fork and branch", d: "Fork the repo, clone it, and create a branch named for what you’re doing." },
  { icon: PenLine, t: "Make your change", d: "Most content lives in src/data/paths/*.json. Run npm run lint and npm run build before you push." },
  { icon: GitPullRequest, t: "Open a pull request", d: "Target the dev branch and fill in the template. A maintainer reviews it and helps you get it merged." },
];

export default function ContributePage() {
  const [stones, setStones] = useState<Stone[]>(() => makeStones(START, 5));
  const added = stones.length - START;

  const addStone = () => {
    if (stones.length >= MAX) return;
    setStones((s) => {
      const st = makeStone(s.length, MAX);
      return [...s, { ...st, id: `u${s.length}-${Date.now()}` }];
    });
  };

  const messages = [
    "Tap to add your stone.",
    "That’s your first stone. Every contributor starts exactly here.",
    "Two stones. The trail is already easier to follow.",
    "It’s getting taller. Stones stack; they never replace each other.",
  ];
  const msg = stones.length >= MAX ? "A proper cairn. Now go place a real one on GitHub." : messages[Math.min(added, messages.length - 1)];

  return (
    <>
      {/* HERO with interactive cairn */}
      <section className="sky relative overflow-hidden pb-20 pt-32 md:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contribute</p>
            <h1 className="display mt-4 text-5xl font-medium leading-[1.04] md:text-7xl">
              Leave a stone for <span className="italic text-accent">the next learner.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-2 md:text-xl">
              Cairn is built by the people who use it. You don&rsquo;t need to be an expert, and you don&rsquo;t need
              permission. A typo fix counts. So does your first topic.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={KANBAN_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-accent px-8 font-semibold text-accent-ink shadow-soft transition-transform hover:-translate-y-0.5">
                <SquareKanban size={19} /> Start on the Kanban board
              </a>
              <a href={GOOD_FIRST_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-line bg-card/70 px-8 font-semibold text-ink transition-colors hover:border-ink">
                Good first issues <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[340px]">
            <div className="rounded-[32px] border border-line bg-card/80 p-6 shadow-soft backdrop-blur">
              <div className="flex h-[300px] items-end justify-center">
                <Cairn stones={stones} accentLast={added > 0} className="h-full w-auto max-w-full" title={`A cairn with ${stones.length} stones`} />
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={msg}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-4 min-h-12 text-center text-sm text-ink-2"
                  aria-live="polite"
                >
                  {msg}
                </motion.p>
              </AnimatePresence>
              <div className="mt-2 flex gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={addStone}
                  disabled={stones.length >= MAX}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink font-semibold text-paper transition-opacity disabled:opacity-40"
                >
                  <Plus size={18} /> Add a stone
                </motion.button>
                <button
                  type="button"
                  onClick={() => setStones(makeStones(START, 5))}
                  aria-label="Reset the cairn"
                  className="grid h-12 w-12 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:text-ink"
                >
                  <RotateCcw size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WAYS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="display text-4xl font-medium md:text-5xl">Ways to help</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.08} className="h-full">
              <div className="group h-full rounded-[26px] border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <w.icon size={22} />
                </span>
                <h3 className="display mt-6 text-xl font-medium">{w.t}</h3>
                <p className="mt-2 text-ink-2">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section className="relative bg-paper-2 py-20 md:py-28">
        <div className="topo absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2">
          <div className="min-w-0">
            <Reveal>
              <h2 className="display text-4xl font-medium md:text-5xl">Your first pull request, in four stones.</h2>
            </Reveal>
            <ol className="relative mt-12 space-y-10 border-l-2 border-dashed border-line pl-10">
              {steps.map((s, i) => (
                <Reveal key={s.t} delay={i * 0.1}>
                  <li className="relative">
                    <span className="absolute -left-[62px] grid h-11 w-11 place-items-center rounded-[46%_54%_50%_50%/60%_58%_42%_40%] border-4 border-paper-2 bg-card text-accent shadow-soft">
                      <s.icon size={18} />
                    </span>
                    <h3 className="display text-2xl font-medium">{s.t}</h3>
                    <p className="mt-2 text-ink-2">{s.d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={0.15} className="min-w-0">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-ink-2">Get the code running</p>
              <CodeBlock code={`git clone https://github.com/YOUR_USERNAME/WebPath.git\ncd WebPath\ngit checkout -b content/add-typescript-generics\nnpm install\nnpm run dev`} />
              <p className="pt-4 text-sm font-semibold text-ink-2">A topic is one JSON object in src/data/paths/</p>
              <CodeBlock
                code={`{\n  "slug": "typescript-generics",\n  "title": "TypeScript Generics",\n  "description": "Write reusable, type-safe functions.",\n  "level": "intermediate",\n  "order": 7,\n  "content": "## Why generics\\n\\nGenerics let you...",\n  "resources": [\n    { "title": "TS Handbook: Generics", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html", "type": "docs" }\n  ]\n}`}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="display text-4xl font-medium md:text-5xl">Stuck? Ask the people on the trail.</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-2">Nobody gets judged for a first PR. That&rsquo;s the whole point.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { href: DISCORD_URL, icon: FaDiscord, t: "Discord", d: "100+ members. Questions, pairing and PR help.", cta: "Join the server" },
            { href: WHATSAPP_URL, icon: FaWhatsapp, t: "WhatsApp channel", d: "1,000+ followers. New tasks and announcements.", cta: "Follow the channel" },
            { href: REPO_URL, icon: GitPullRequest, t: "GitHub", d: "The code, the issues and every stone placed so far.", cta: "Open the repo" },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08} className="h-full">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-[26px] border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-soft">
                <c.icon size={30} className="text-ink transition-colors group-hover:text-accent" />
                <h3 className="display mt-6 text-2xl font-medium">{c.t}</h3>
                <p className="mt-2 flex-1 text-ink-2">{c.d}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-semibold">
                  {c.cta} <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
