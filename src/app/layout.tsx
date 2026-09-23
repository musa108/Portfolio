import type { Metadata } from "next";
import RoomMotion from "@/components/RoomMotion";
import "./globals.css";

export const metadata: Metadata = {
  title: "Musa Umaru — A room in my head",
  description: "The personal archive and work of Musa Umaru: ideas, experiments, and things being built.",
  metadataBase: new URL("https://zaheerdev.vercel.app/"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title: "Musa Umaru — A room in my head", description: "Ideas, experiments, and things being built.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><RoomMotion />{children}</body></html>;
}
