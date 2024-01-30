import Image from "next/image";
import type { FC } from "react";
import gif from '@/assets/images/Animation - 1706610437426.gif'

interface AboutTextProps {}

const AboutText: FC<AboutTextProps> = ({}) => {
  return (
    <main className="flex  items-center mt-16 ml-28">
      <section className="w-[600px]">
        <h1 className="text-2xl text-white w-full">
          Hello there! I am Musa Umaru, a passionate software developer based in
          Nigreria. With a love for turning ideas into reality through code, I
          thrive in the world of software development where innovation meets
          functionality.
        </h1>
        <p className="text-lg text-white w-full">
          I specialize in React,NextJs,Tailwind, bringing expertise in
          Javascript, Typescript, and Python. I am always eager to explore new
          technologies and stay up-to-date with the ever-evolving landscape of
          software development.
        </p>
      </section>

    </main>
  );
};
export default AboutText;
