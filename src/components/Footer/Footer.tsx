'use client'
import Link from "next/link";
import type { FC } from "react";

interface FooterProps {}

const Footer: FC<FooterProps> = ({}) => {

    const getYear = new Date().getFullYear();
  return (
    <main className="xl:mt-20 mt-28">
      <ul className=" flex justify-center items-center gap-10  text-gray-500 font-bold bg-white rounded-xl w-max m-auto py-2 px-4 ">
        <li className="hover:text-white hover:bg-gray-500 py-2 px-4 rounded-xl  hover:ease-in-out duration-300">
          <Link href={"/Project"}>Work</Link>
        </li>
        <li className="hover:text-white hover:bg-gray-500 to-green-300 py-2 px-4 rounded-xl hover:ease-in-out duration-300">
          <Link href={"/About"}>About</Link>
        </li>
        <li className="hover:text-white hover:bg-gray-500 to-green-300 py-2 px-4 rounded-xl hover:ease-in-out duration-300">
          <Link href={"/Contact"}>Contact</Link>
        </li>
      </ul>
      <p className="text-center text-white my-2">© {getYear} Be Creative</p>
    </main>
  );
};
export default Footer;
