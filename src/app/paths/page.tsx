import type { Metadata } from "next";
import { paths } from "@/data";
import PathsClient from "@/components/PathsClient";
import Ridges from "@/components/Ridges";

export const metadata: Metadata = {
  title: "All learning paths",
  description: "Frontend, backend and full-stack trails, each from first steps to advanced topics. Free and open source.",
};

export default function PathsPage() {
  return (
    <>
      <section className="sky relative overflow-hidden pb-40 pt-36 md:pb-52 md:pt-44">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Trailhead</p>
          <h1 className="display mt-4 max-w-3xl text-5xl font-medium leading-[1.05] md:text-7xl">
            Every path starts with <span className="italic text-accent">one stone.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-2 md:text-xl">
            Pick a trail that matches where you want to go. Each one takes you from the fundamentals to the topics that
            get you hired.
          </p>
        </div>
        <Ridges trail={false} />
      </section>
      <PathsClient paths={paths} />
    </>
  );
}
