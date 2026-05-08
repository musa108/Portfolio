"use client";
import Link from "next/link";

export default function NavBar() {


  return (
    <nav className="w-full py-8 px-10 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-2xl font-black tracking-tighter mr-6">
          ZAHEER<span className="text-gray-300">.</span>
        </Link>
      </div>

      <div className="flex items-center gap-6 text-xs font-semibold text-gray-500">
        <a href="https://twitter.com/zaheerdev" target="_blank" className="hover:text-black transition-colors">X</a>
        <span>/</span>
        <a href="https://www.linkedin.com/in/musa-umaru-470a8a230/" target="_blank" className="hover:text-black transition-colors">Linkedin</a>
        <span>/</span>
        <a href="https://github.com/musa108" target="_blank" className="hover:text-black transition-colors">GitHub</a>
      </div>
    </nav>
  );
}

