import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/Header/Navbar";
import Footer from "@/components/Footer/Footer";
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
    <html lang="en" className="dark">
      <body className={`${inter.className} relative min-h-screen selection:bg-purple-500/30 selection:text-white bg-[#030712] overflow-x-hidden`}>
        <CustomCursor />
        <SmoothScroll>
          {/* Ambient Background Glows */}
          <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-500/10 blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-500/10 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>

          
          <NavBar />
          <main className="relative z-0 pt-20">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}


