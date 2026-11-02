import type { Metadata, Viewport } from "next";
import { ViewTransitions } from "next-view-transitions";
import RoomMotion from "@/components/RoomMotion";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Musa Umaru — A room in my head",
  description: "The personal archive and work of Musa Umaru: ideas, experiments, and things being built.",
  metadataBase: new URL("https://zaheerdev.vercel.app/"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title: "Musa Umaru — A room in my head", description: "Ideas, experiments, and things being built.", type: "website" },
};

export const viewport: Viewport = { colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <ViewTransitions><html lang="en" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head><body><div className="scroll-progress" aria-hidden="true" /><RoomMotion />{children}</body></html></ViewTransitions>;
}
