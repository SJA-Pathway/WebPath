import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, PenLine } from "lucide-react";
import { paths, getTopic } from "@/data";
import { CodeBlock, ReadingProgress } from "@/components/TopicExtras";
import Reveal from "@/components/Reveal";
import { REPO_URL } from "@/lib/site";

type Block = { type: "h2" | "p" | "li" | "code"; content: string };

function parseContent(raw: string | string[]): Block[] {
  const text = Array.isArray(raw) ? raw.join("\n") : raw;
  const blocks: Block[] = [];
  let inCode = false;
  let buf: string[] = [];
  for (const line of text.split("\n")) {
    if (line.startsWith("```")) {
      if (inCode) {
        blocks.push({ type: "code", content: buf.join("\n") });
        buf = [];
      }
      inCode = !inCode;
      continue;
    }
    if (inCode) buf.push(line);
    else if (line.startsWith("## ")) blocks.push({ type: "h2", content: line.slice(3) });
    else if (line.startsWith("- ")) blocks.push({ type: "li", content: line.slice(2) });
    else if (line.trim()) blocks.push({ type: "p", content: line });
  }
  return blocks;
}

/** Renders **bold** and `code` as elements, never as raw HTML, so tags like <p> show up as text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>;
        if (p.startsWith("`") && p.endsWith("`"))
          return (
            <code key={i} className="rounded-md border border-line bg-paper-2 px-1.5 py-0.5 font-mono text-[0.88em] text-ink">
              {p.slice(1, -1)}
            </code>
          );
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

function groupBlocks(blocks: Block[]) {
  const out: (Block | { type: "ul"; items: string[] })[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.type === "li") {
      if (last && last.type === "ul") last.items.push(b.content);
      else out.push({ type: "ul", items: [b.content] });
    } else out.push(b);
  }
  return out;
}

export function generateStaticParams() {
  return paths.flatMap((p) => p.topics.map((t) => ({ pathSlug: p.slug, topicSlug: t.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ pathSlug: string; topicSlug: string }> }) {
  const { pathSlug, topicSlug } = await params;
  const r = getTopic(pathSlug, topicSlug);
  if (!r) return {};
  return { title: `${r.topic.title} · ${r.path.title}`, description: r.topic.description };
}

export default async function TopicPage({ params }: { params: Promise<{ pathSlug: string; topicSlug: string }> }) {
  const { pathSlug, topicSlug } = await params;
  const result = getTopic(pathSlug, topicSlug);
  if (!result) notFound();

  const { path, topic } = result;
  const sorted = [...path.topics].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((t) => t.slug === topic.slug);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;
  const blocks = groupBlocks(parseContent(topic.content));

  return (
    <>
      <ReadingProgress />
      <section className="sky relative pb-12 pt-32 md:pt-40">
        <div className="mx-auto max-w-6xl px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
            <Link href="/paths" className="link-underline hover:text-ink">Trails</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/paths/${path.slug}`} className="link-underline hover:text-ink">{path.title}</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink-2" aria-current="page">Stone {idx + 1} of {sorted.length}</span>
          </nav>
          <h1 className="display mt-6 max-w-4xl text-5xl font-medium leading-[1.04] md:text-7xl">{topic.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-2 md:text-xl">{topic.description}</p>
          <span className="mt-6 inline-flex rounded-full border border-line bg-card px-4 py-2 text-sm capitalize text-ink-2">{topic.level}</span>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0 text-[17px] leading-8 text-ink-2">
          {blocks.map((b, i) => {
            if (b.type === "h2")
              return (
                <h2 key={i} className="display mb-4 mt-12 text-3xl font-medium text-ink first:mt-0">
                  <Inline text={b.content} />
                </h2>
              );
            if (b.type === "code") return <CodeBlock key={i} code={b.content} />;
            if (b.type === "ul")
              return (
                <ul key={i} className="my-6 space-y-3">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-4">
                      <span className="mt-[13px] h-2 w-3 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span><Inline text={it} /></span>
                    </li>
                  ))}
                </ul>
              );
            return (
              <p key={i} className="my-5">
                <Inline text={b.content} />
              </p>
            );
          })}

          <nav aria-label="Topic navigation" className="mt-16 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
            {prev ? (
              <Link href={`/paths/${path.slug}/${prev.slug}`} className="group rounded-[22px] border border-line bg-card p-5 transition-all hover:-translate-y-1 hover:border-accent/60">
                <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-3">
                  <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> Previous stone
                </span>
                <span className="display mt-2 block text-xl text-ink">{prev.title}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/paths/${path.slug}/${next.slug}`} className="group rounded-[22px] border border-line bg-card p-5 text-right transition-all hover:-translate-y-1 hover:border-accent/60">
                <span className="flex items-center justify-end gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-3">
                  Next stone <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
                <span className="display mt-2 block text-xl text-ink">{next.title}</span>
              </Link>
            ) : (
              <Link href="/paths" className="group rounded-[22px] bg-accent p-5 text-right text-accent-ink transition-transform hover:-translate-y-1">
                <span className="text-xs font-medium uppercase tracking-[0.16em] opacity-80">Trail complete</span>
                <span className="display mt-2 block text-xl">Pick your next trail →</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <Reveal y={16}>
            <div className="rounded-[24px] border border-line bg-card p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">This trail</h2>
              <ol className="mt-4 space-y-1">
                {sorted.map((t, i) => {
                  const here = t.slug === topic.slug;
                  return (
                    <li key={t.slug}>
                      <Link
                        href={`/paths/${path.slug}/${t.slug}`}
                        aria-current={here ? "page" : undefined}
                        className={`flex min-h-11 items-center gap-3 rounded-xl px-2 text-sm transition-colors ${here ? "bg-accent-soft font-semibold text-ink" : "text-ink-2 hover:bg-paper-2 hover:text-ink"}`}
                      >
                        <span className={`h-3 w-4 shrink-0 rounded-full ${here ? "bg-accent" : i < idx ? "bg-[var(--stone-b)]" : "border border-line"}`} aria-hidden="true" />
                        {t.title}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>

          {topic.resources.length > 0 && (
            <Reveal y={16} delay={0.1}>
              <div className="rounded-[24px] border border-line bg-card p-6">
                <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">
                  <BookOpen size={14} /> Resources
                </h2>
                <ul className="mt-4 space-y-2">
                  {topic.resources.map((r) => (
                    <li key={r.url}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-3 rounded-xl p-3 transition-colors hover:bg-paper-2">
                        <span>
                          <span className="block font-medium text-ink">{r.title}</span>
                          <span className="text-xs uppercase tracking-[0.14em] text-ink-3">{r.type}</span>
                        </span>
                        <ArrowUpRight size={16} className="mt-1 shrink-0 text-ink-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          <Reveal y={16} delay={0.2}>
            <a
              href={`${REPO_URL}/edit/dev/src/data/paths/${path.slug}.json`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-[24px] border border-dashed border-line p-6 text-sm text-ink-2 transition-colors hover:border-accent hover:text-ink"
            >
              <PenLine size={18} className="shrink-0 text-accent" />
              <span>Spotted something to improve? <span className="font-semibold text-ink">Edit this topic on GitHub.</span></span>
            </a>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
