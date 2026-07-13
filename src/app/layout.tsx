import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/Header/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Zaheer | Blockchain Engineer & Systems Architect",
  description: "Blockchain Engineer & Systems Architect specializing in decentralized applications, smart contracts, and high-performance web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className={`${inter.className} relative min-h-screen selection:bg-blue-100 selection:text-blue-900 bg-[#f4f5f6] overflow-x-hidden`}>
        <CustomCursor />
        <SmoothScroll>
          <div className="main-container">
            <NavBar />
            <main className="relative z-0">{children}</main>
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}




