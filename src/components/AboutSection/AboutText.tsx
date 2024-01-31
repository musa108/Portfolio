"use client"
import type { FC } from "react";
import aboutAnime from '@/assets/images/AnimeAbout.json'
import Lottie from "lottie-react";

interface AboutTextProps {}

const AboutText: FC<AboutTextProps> = ({}) => {
  return (
    <main className="flex max-xl:flex-col-reverse justify-center gap-6 items-center mt-16 ">
      <section className="xl:w-[600px] w-[365px] space-y-4">
        <h1 className="xl:text-2xl text-xl text-white w-full uppercase">
          I am a passionate software developer based in
          Nigreria. With a love for turning ideas into reality through code, I
          thrive in the world of software development where innovation meets
          functionality.
        </h1>
        <p className="xl:text-lg text-base text-white w-full">
          I specialize in React,NextJs,Tailwind, bringing expertise in
          Javascript, Typescript, and Python. I am always eager to explore new
          technologies and stay up-to-date with the ever-evolving landscape of
          software development.
        </p>
      </section>
      <section className=" w-[400px] h-full">
           <Lottie animationData={aboutAnime}/>
      </section>
    </main>
  );
};
export default AboutText;
