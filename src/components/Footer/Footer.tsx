'use client'
import Link from "next/link";
import type { FC } from "react";

interface FooterProps {}

const Footer: FC<FooterProps> = ({}) => {

    const getYear = new Date().getFullYear();
  return (
    <main className="xl:mt-16 mt-36 pb-8 border-t border-slate-800 pt-8">
      <ul className="flex justify-center items-center xl:gap-10 gap-2 text-slate-400 font-bold bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl w-max m-auto py-2 px-4 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
        <li className="hover:text-blue-400 py-2 px-4 rounded-xl transition-colors duration-300">
          <Link href={"/"}>Home</Link>
        </li>
        <li className="hover:text-blue-400 py-2 px-4 rounded-xl transition-colors duration-300">
          <Link href={"/Project"}>Work</Link>
        </li>
        <li className="hover:text-blue-400 py-2 px-4 rounded-xl transition-colors duration-300">
          <Link href={"/About"}>About</Link>
        </li>
        <li className="hover:text-blue-400 py-2 px-4 rounded-xl transition-colors duration-300">
          <Link href={"/Contact"}>Contact</Link>
        </li>
      </ul>
      <p className="text-center text-slate-500 my-4 tracking-wide">© {getYear} Be Creative. All rights reserved.</p>
    </main>
  );
};
export default Footer;
