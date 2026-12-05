import Link from "next/link";
import Cairn from "@/components/Cairn";
import { makeStones } from "@/lib/stones";

export default function NotFound() {
  return (
    <section className="sky flex min-h-[80svh] items-center justify-center px-6 pt-28 text-center">
      <div className="max-w-lg">
        <Cairn stones={makeStones(3, 13)} className="mx-auto w-32" title="A small cairn" />
        <h1 className="display mt-8 text-5xl font-medium">You&rsquo;ve wandered off the trail.</h1>
        <p className="mt-4 text-lg text-ink-2">
          This page doesn&rsquo;t exist, or it moved. Head back to the trailhead and pick a path from there.
        </p>
        <Link href="/paths" className="mt-10 inline-flex min-h-14 items-center rounded-full bg-accent px-8 font-semibold text-accent-ink transition-transform hover:-translate-y-0.5">
          Back to the trails
        </Link>
      </div>
    </section>
  );
}
