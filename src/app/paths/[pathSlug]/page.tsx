import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { paths, getPath } from "@/data";
import TopicsListSection from "@/components/TopicsListSection";
import Cairn from "@/components/Cairn";
import { makeStones } from "@/lib/stones";

export function generateStaticParams() {
  return paths.map((p) => ({ pathSlug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pathSlug: string }> }) {
  const { pathSlug } = await params;
  const path = getPath(pathSlug);
  if (!path) return {};
  return { title: path.title, description: path.description };
}

export default async function PathPage({ params }: { params: Promise<{ pathSlug: string }> }) {
  const { pathSlug } = await params;
  const path = getPath(pathSlug);
  if (!path) notFound();

  const sorted = [...path.topics].sort((a, b) => a.order - b.order);
  const counts = sorted.reduce<Record<string, number>>((m, t) => ({ ...m, [t.level]: (m[t.level] ?? 0) + 1 }), {});

  return (
    <>
      <section className="sky relative overflow-hidden pb-16 pt-32 md:pt-40">
        <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-10 px-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Link href="/paths" className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-2 hover:text-ink">
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> All trails
            </Link>
            <h1 className="display mt-6 text-5xl font-medium leading-[1.03] md:text-7xl">{path.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-ink-2 md:text-xl">{path.description}</p>
            <dl className="mt-10 flex flex-wrap gap-3">
              <div className="rounded-full border border-line bg-card px-5 py-2.5 text-sm">
                <dt className="sr-only">Topics</dt>
                <dd><span className="font-semibold">{sorted.length}</span> stones on this trail</dd>
              </div>
              {Object.entries(counts).map(([lvl, n]) => (
                <div key={lvl} className="rounded-full border border-line bg-card px-5 py-2.5 text-sm capitalize text-ink-2">
                  <dt className="sr-only">Level</dt>
                  <dd>{n} {lvl}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mx-auto hidden w-56 md:block">
            <Cairn stones={makeStones(sorted.length, path.slug.length * 3)} delay={0.3} accentLast title={`A cairn with ${sorted.length} stones, one per topic`} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-10 pt-6">
        <TopicsListSection topics={sorted} pathSlug={path.slug} />
      </section>
    </>
  );
}
