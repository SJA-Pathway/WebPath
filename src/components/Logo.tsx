/* eslint-disable @next/next/no-img-element */

/** SJA Pathway logo on a light chip, so its charcoal "J" stays readable in dark mode. */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const h = size === "lg" ? "h-16" : "h-11 md:h-12";
  return (
    <span className="inline-flex items-center rounded-2xl bg-[#f7f3ea] px-2 py-1 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
      <img src="/sja-pathway-logo.png" alt="SJA Pathway" width={480} height={394} className={`${h} w-auto`} />
    </span>
  );
}
