import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/Header/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Musa Umaru | Software Engineer",
  description: "Software Engineer specializing in building scalable, user-centric web applications and high-performance digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className={`${inter.className} relative min-h-screen selection:bg-gray-200 selection:text-black bg-[#f2f2f2] overflow-x-hidden`}>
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



