import Link from "next/link";
import type { FC } from "react";

interface FooterProps {}

const Footer: FC<FooterProps> = ({}) => {
  return (
    <main className="xl:mt-20 mt-28">
      <ul className=" flex justify-center items-center gap-10  text-gray-500 font-bold bg-white rounded-xl w-max m-auto py-2 px-4 ">
        <li className="hover:text-white hover:bg-gray-500 py-2 px-4 rounded-xl">
          <Link href={"/Project"}>Work</Link>
        </li>
        <li className="hover:text-white hover:bg-gray-500 to-green-300 py-2 px-4 rounded-xl">
          <Link href={"/About"}>About</Link>
        </li>
        <li className="hover:text-white hover:bg-gray-500 to-green-300 py-2 px-4 rounded-xl">
          <Link href={"/Contact"}>Contact</Link>
        </li>
      </ul>
    </main>
  );
};
export default Footer;
