import Link from "next/link";
import { FaDiscord, FaGithub, FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";
import { paths } from "@/data";
import { DISCORD_URL, KANBAN_URL, REPO_URL, WHATSAPP_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-[2] mt-24 overflow-hidden border-t border-line bg-paper-2">
      <div className="topo absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 pb-10 pt-20">
        <p className="display max-w-3xl text-4xl font-medium leading-[1.1] text-ink md:text-6xl">
          Every learner is a future contributor. <span className="italic text-accent">Leave a stone.</span>
        </p>

        <div className="mt-16 grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-4" aria-label="Cairn by SJA Pathway, home">
              <Logo size="lg" />
              <span className="display text-3xl font-semibold">Cairn</span>
            </Link>
            <p className="max-w-sm text-ink-2">
              A free, open-source roadmap for learning web development, built by the people who walk it.
            </p>
            <div className="flex gap-3">
              {[
                { href: REPO_URL, label: "GitHub", icon: <FaGithub size={19} /> },
                { href: DISCORD_URL, label: "Discord", icon: <FaDiscord size={19} /> },
                { href: WHATSAPP_URL, label: "WhatsApp channel", icon: <FaWhatsapp size={19} /> },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-ink-2 transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-3">Trails</h2>
            <ul className="space-y-1">
              <li><Link href="/paths" className="link-underline inline-block py-1.5 text-ink-2 hover:text-ink">All paths</Link></li>
              {paths.map((p) => (
                <li key={p.slug}>
                  <Link href={`/paths/${p.slug}`} className="link-underline inline-block py-1.5 text-ink-2 hover:text-ink">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-3">Community</h2>
            <ul className="space-y-1">
              <li><Link href="/contribute" className="link-underline inline-block py-1.5 text-ink-2 hover:text-ink">Contribute</Link></li>
              <li><a href={KANBAN_URL} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1.5 text-ink-2 hover:text-ink">Kanban board</a></li>
              <li><a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1.5 text-ink-2 hover:text-ink">Discord</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1.5 text-ink-2 hover:text-ink">WhatsApp channel</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-sm text-ink-3 sm:flex-row sm:items-center">
          <p>MIT licensed · Built in the open by SJA Pathway and its contributors</p>
          <a href={`${REPO_URL}/blob/dev/LICENSE`} target="_blank" rel="noopener noreferrer" className="link-underline">Licence</a>
        </div>
      </div>
    </footer>
  );
}
