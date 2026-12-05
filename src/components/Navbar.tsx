"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import { KANBAN_URL, REPO_URL } from "@/lib/site";

const links = [
  { name: "Paths", href: "/paths" },
  { name: "Contribute", href: "/contribute" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 md:px-6 md:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 md:px-4 ${
          scrolled
            ? "border-line bg-card/80 shadow-soft backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="group flex min-h-11 items-center gap-3 rounded-full pr-3" aria-label="Cairn by SJA Pathway, home">
          <motion.span whileHover={{ y: -2, rotate: -2 }} transition={{ type: "spring", stiffness: 300 }}>
            <Logo />
          </motion.span>
          <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />
          <span className="display text-2xl font-semibold text-ink">Cairn</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive(l.href) ? "text-accent-ink" : "text-ink-2 hover:text-ink"
              }`}
            >
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {l.name}
            </Link>
          ))}
          <a
            href={KANBAN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink"
          >
            Kanban
            <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex"
          >
            <FaGithub size={17} /> Star on GitHub
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-card p-3 shadow-soft md:hidden"
          >
            {[...links, { name: "Kanban board", href: KANBAN_URL }, { name: "GitHub", href: REPO_URL }].map((l, i) => {
              const external = l.href.startsWith("http");
              const cls =
                "flex min-h-14 items-center justify-between rounded-2xl px-4 text-lg font-medium text-ink transition-colors hover:bg-paper-2";
              return (
                <motion.div key={l.href} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  {external ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={() => setOpen(false)}>
                      {l.name} <ArrowUpRight size={18} className="text-ink-3" />
                    </a>
                  ) : (
                    <Link href={l.href} className={cls} onClick={() => setOpen(false)}>
                      {l.name}
                      {isActive(l.href) && <span className="h-2 w-2 rounded-full bg-accent" />}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
