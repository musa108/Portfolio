"use client"
import type { FC } from "react";
import aboutAnime from '@/assets/images/AnimeAbout.json'
import dynamic from "next/dynamic";
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface AboutTextProps {}

const AboutText: FC<AboutTextProps> = ({}) => {
  return (
    <main className="flex max-xl:flex-col-reverse justify-center gap-6 items-center mt-16 ">
      <section className="xl:w-[600px] w-[365px] space-y-4">
        <h1 className="xl:text-2xl text-xl text-white w-full uppercase leading-relaxed tracking-wide font-semibold">
          I am a passionate software developer based in
          Nigeria. I thrive on translating complex ideas into elegant, user-centric interfaces where innovation meets functionality.
        </h1>
        <p className="xl:text-lg text-base text-gray-300 w-full leading-loose">
          Specializing in the modern tech stack—React, Next.js, and Tailwind CSS—with strong foundations in JavaScript, TypeScript, and Python. I love exploring new technologies and building scalable, innovative digital solutions.
        </p>
      </section>
      <section className=" w-[400px] h-full">
           <Lottie animationData={aboutAnime}/>
      </section>
    </main>
  );
};
export default AboutText;
