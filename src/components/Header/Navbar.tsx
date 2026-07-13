"use client";
import Link from "next/link";
import { Moon } from "lucide-react";

export default function NavBar() {
  const navItems = [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "SERVICES", href: "#services" },
    { name: "WORK", href: "#projects" },
    { name: "PROCESS", href: "#process" },
  ];

  return (
    <nav className="w-full py-6 px-6 md:px-12 flex justify-between items-center bg-white/70 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative w-9 h-9 flex items-center justify-center bg-blue-600 rounded-lg shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
          <svg
            className="w-5 h-5 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 17h20L2 7h20" />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-extrabold tracking-widest text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
            ZAHEER
          </span>
          <span className="text-[9px] font-bold text-gray-400 tracking-wider">
            BLOCKCHAIN ARCHITECT
          </span>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="text-[11px] font-extrabold tracking-widest text-gray-500 hover:text-blue-600 relative py-1 transition-colors duration-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
          >
            {item.name}
          </a>
        ))}
      </div>

      {/* Right Column Action */}
      <div className="flex items-center gap-4">
        <a
          href="#contact"
          className="px-6 py-2.5 rounded-full border border-gray-200 text-[11px] font-extrabold tracking-widest text-gray-700 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 flex items-center gap-2"
        >
          LET&apos;S TALK
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
        <button className="p-2.5 rounded-full border border-gray-100 hover:bg-gray-50 text-gray-500 transition-colors duration-300">
          <Moon size={16} />
        </button>
      </div>
    </nav>
  );
}
