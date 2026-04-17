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
        Let's Connect
        <br />
        <TypeAnimation sequence={["Ready to build something amazing?", 2000, ""]} className="text-gray-400 text-xl font-normal normal-case tracking-normal mt-2 block" />
      </h1>
      <button
        className=" rounded-xl py-2 px-8 bg-white hover:bg-gray-500 hover:text-white"
        onClick={openEmailClient}
      >
        Contact Me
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
