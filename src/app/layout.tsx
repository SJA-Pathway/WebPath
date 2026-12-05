import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["opsz", "SOFT"] });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const description =
  "Cairn is a free, open-source, community-built roadmap for learning web development. Every contributor adds a stone; every learner finds the way. By SJA Pathway.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Cairn: mark the way through web development", template: "%s · Cairn" },
  description,
  openGraph: {
    title: "Cairn: mark the way through web development",
    description,
    url: SITE_URL,
    siteName: "Cairn by SJA Pathway",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Cairn by SJA Pathway", description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#13120f" },
  ],
};

// Applies a saved theme before first paint so there is no flash.
const themeScript = `try{var t=localStorage.getItem("cairn-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${fraunces.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Providers>
          <Navbar />
          <main id="main" className="relative z-[2]">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
