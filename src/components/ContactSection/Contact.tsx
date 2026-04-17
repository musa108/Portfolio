"use client";
import { GitHub, LinkedIn, X } from "@mui/icons-material";
import Link from "next/link";
import type { FC } from "react";
import { TypeAnimation } from "react-type-animation";

interface ContactProps {}

const Contact: FC<ContactProps> = ({}) => {
  const openEmailClient = () => {
    const emailAddress = "nmanagi23@gmail.com";
    const mailtoLink = `mailto:${emailAddress}`;

    window.location.href = mailtoLink;
  };
  return (
    <main className="flex flex-col justify-center items-center gap-8 xl:my-32 my-44">
      <h1 className=" uppercase text-center text-3xl text-white space-x-2 text-wrap font-bold tracking-widest">
        Let&apos;s Connect
        <br />
        <TypeAnimation sequence={["Ready to build something amazing?", 2000, ""]} className="text-gray-400 text-xl font-normal normal-case tracking-normal mt-2 block" />
      </h1>
      <button
        className="relative group rounded-full py-3 px-10 bg-slate-800 text-white font-semibold tracking-widest uppercase overflow-hidden border border-slate-700 hover:border-slate-500 transition-all duration-300"
        onClick={openEmailClient}
      >
        <span className="relative z-10">Contact Me</span>
        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </button>
      <div className="flex items-center gap-20">
        <button>
          <Link href={"https://twitter.com/zaheerdev"}>
            <X sx={{ color: "white", fontSize: "large" }} />
          </Link>
        </button>

        <button>
          <Link href={"https://www.linkedin.com/in/musa-umaru-470a8a230/"}>
            <LinkedIn sx={{ color: "white", fontSize: "large" }} />
          </Link>
        </button>
        <button>
          <Link href={"https://github.com/musa108"}>
            <GitHub sx={{ color: "white", fontSize: "large" }} />
          </Link>
        </button>
      </div>
    </main>
  );
};
export default Contact;
