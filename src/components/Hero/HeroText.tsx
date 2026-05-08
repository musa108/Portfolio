"use client"
import { motion } from "framer-motion";
import type { FC } from 'react';

const HeroText: FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4,
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 1.2, 
        ease: [0.25, 0.1, 0.25, 1.0] 
      } 
    }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col items-center justify-center text-center px-4 max-w-5xl"
    >
      <motion.span 
        variants={item}
        className="text-amber-500 font-medium tracking-[0.3em] uppercase text-xs mb-6"
      >
        Digital Craftsman & Engineer
      </motion.span>
      
      <motion.h1 
        variants={item}
        className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight mb-8 leading-[0.9]"
      >
        Humanizing <br /> 
        <span className="text-gradient">Technology</span>
      </motion.h1>

      <motion.p 
        variants={item}
        className="text-slate-400 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed mb-12 font-medium"
      >
        I build digital experiences that feel natural, responsive, and truly helpful. 
        Focusing on the intersection of technical precision and human intuition.
      </motion.p>

      <motion.div variants={item} className="flex flex-wrap justify-center gap-6">
        <a href="#projects" className="btn-primary">
          Explore Work
        </a>
        <a href="#contact" className="px-8 py-3 rounded-full border border-amber-500/20 glass-morphism font-semibold text-amber-500 hover:bg-amber-500/5 transition-all">
          Start a Conversation
        </a>
      </motion.div>

    </motion.div>
  );
}

export default HeroText;
