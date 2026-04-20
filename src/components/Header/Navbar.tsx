"use client";
import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center xl:px-28 px-8 py-4 sticky top-0 z-50 text-white backdrop-blur-md bg-slate-900/70 border-b border-slate-800 transition-all shadow-sm">
      <h1 className="logo text-3xl font-bold tracking-tight">
        <Link href={'/'}>
        ZAHEER
        </Link>
      </h1>
      <div className="flex gap-8 font-medium text-slate-300">
        <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
        <Link href="/About" className="hover:text-blue-400 transition-colors">About</Link>
        <Link href="/Project" className="hover:text-blue-400 transition-colors">Projects</Link>
        <Link href="/Contact" className="hover:text-blue-400 transition-colors">Contact</Link>
      </div>
    </nav>
  );
}
