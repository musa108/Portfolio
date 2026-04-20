"use client"
import { motion } from "framer-motion";
import type { FC } from "react";
import aboutAnime from '@/assets/images/AnimeAbout.json'
import dynamic from "next/dynamic";
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface AboutTextProps {}

const AboutText: FC<AboutTextProps> = ({}) => {
  return (
    <main className="flex flex-col-reverse xl:flex-row justify-center gap-12 items-center mt-16 min-h-[60vh] px-8">
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="xl:w-[700px] w-full space-y-6"
      >
        <h1 className="xl:text-4xl text-2xl text-white w-full uppercase leading-snug tracking-wider font-bold">
          Architecting robust digital solutions with technical precision and creative vision.
        </h1>
        <div className="space-y-4 text-gray-300">
            <p className="xl:text-xl text-lg leading-relaxed">
                As a Software Engineer based in Nigeria, I specialize in building scalable, real-time applications that deliver exceptional user experiences. I bridge the gap between complex backend logic and seamless frontend interfaces.
            </p>
            <p className="xl:text-lg text-base leading-relaxed text-slate-400">
                With expertise in the React ecosystem (Next.js, TypeScript, Tailwind) and a strong foundation in modern engineering principles, I focus on writing clean, maintainable code that solves real-world problems.
            </p>
        </div>
      </motion.section>
      <motion.section 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full max-w-[400px] h-full"
      >
           <Lottie animationData={aboutAnime}/>
      </motion.section>
    </main>
  );
};
export default AboutText;
