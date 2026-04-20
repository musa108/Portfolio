"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Close } from "@mui/icons-material";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/About" },
    { name: "Projects", href: "/Project" },
    { name: "Contact", href: "/Contact" },
  ];

  return (
    <nav className="flex justify-between items-center xl:px-28 px-8 py-4 sticky top-0 z-50 text-white backdrop-blur-md bg-slate-900/70 border-b border-slate-800 transition-all shadow-sm">
      <h1 className="logo text-3xl font-bold tracking-tight">
        <Link href={'/'}>ZAHEER</Link>
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 font-medium text-slate-300">
        {links.map((link) => (
          <Link key={link.name} href={link.href} className="hover:text-blue-400 transition-colors">
            {link.name}
          </Link>
        ))}
      </div>

      {/* Mobile Menu Icon */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
          {isOpen ? <Close /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-[73px] left-0 w-full bg-slate-900/90 backdrop-blur-lg border-b border-slate-800 md:hidden flex flex-col p-8 gap-6 animate-in slide-in-from-top duration-300">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-slate-300 hover:text-blue-400 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
