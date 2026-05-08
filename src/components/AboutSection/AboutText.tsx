"use client"
import { motion } from "framer-motion";
import type { FC } from "react";
import aboutAnime from '@/assets/images/AnimeAbout.json'
import dynamic from "next/dynamic";
import { BentoGrid, BentoGridItem } from "../BentoGrid";
import { Cpu, Globe, GraduationCap, Sparkles } from "lucide-react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const AboutText: FC = () => {
  return (
    <div className="py-24 px-6 relative" id="about">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-6">
              I&apos;m a Software Engineer based in Nigeria, dedicated to building high-performance 
              web applications that solve complex problems with elegant solutions.
            </p>

            <div className="flex flex-wrap gap-3">
              {["Next.js", "TypeScript", "Three.js", "Tailwind", "Node.js"].map((skill) => (
                <span key={skill} className="px-4 py-2 rounded-full glass-morphism text-sm font-medium text-blue-400">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-[400px] glass-morphism rounded-3xl p-8">
              <Lottie animationData={aboutAnime} />
            </div>
          </motion.div>
        </div>

        <BentoGrid className="max-w-6xl">
          <BentoGridItem
            title="Technical Excellence"
            description="Specializing in the React ecosystem and high-performance frontend architectures."
            icon={<Cpu className="text-blue-500" />}
            className="md:col-span-1"
          />
          <BentoGridItem
            title="Global Vision"
            description="Building digital products that resonate with a global audience, bridging technical gaps."
            icon={<Globe className="text-purple-500" />}
            className="md:col-span-1"
          />
          <BentoGridItem
            title="Constant Learning"
            description="Continuously evolving with the latest technologies to deliver state-of-the-art results."
            icon={<GraduationCap className="text-pink-500" />}
            className="md:col-span-1"
          />
        </BentoGrid>
      </div>
    </div>
  );
};

export default AboutText;

