import type { Metadata, Viewport } from "next";
import { ViewTransitions } from "next-view-transitions";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";

const title = "Musa Umaru — Software Engineer & Blockchain Engineer";
const description = "Portfolio of Musa Umaru, a Software Engineer and Blockchain Engineer in Lagos, Nigeria: production fintech, enterprise systems, AI agents and systems experiments.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://zaheerdev.vercel.app/"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#f7efdd" };

/** Enables hide-then-reveal only when motion is allowed and scripting works; CSS has a failsafe if hydration never runs. */
const motionInit = "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion-ready')";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <head><script dangerouslySetInnerHTML={{ __html: motionInit }} /></head>
        <body>{children}</body>
      </html>
    </ViewTransitions>
  );
}
