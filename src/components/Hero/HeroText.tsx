"use client"
import { motion } from "framer-motion";
import type { FC } from 'react';
import Image from "next/image";

const HeroText: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-4xl mx-auto">
      {/* Profile Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-10"
      >
        <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden mb-4 ring-4 ring-gray-50 shadow-inner mx-auto">
           {/* Placeholder for Profile Image */}
           <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400"></div>
        </div>
        <div className="absolute top-16 -right-12 glass-morphism px-3 py-1 rounded-full text-[10px] font-bold shadow-sm border border-gray-100 flex items-center gap-1">
          <span>Zaheer</span>
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
        </div>
      </motion.div>
      
      {/* Role */}
      <motion.span 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 mb-4"
      >
        Blockchain Engineer & Systems Architect
      </motion.span>

      
      {/* Headline */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-6xl font-bold tracking-tight mb-12 text-[#1a1a1a] leading-[1.1]"
      >
        Architecting decentralized <br className="hidden md:block" /> 
        systems and high-performance <br className="hidden md:block" />
        digital products.
      </motion.h1>


      {/* Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap justify-center gap-4"
      >
        <button className="btn-dark flex items-center gap-2">
          Latest Projects
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
        </button>
      </motion.div>
    </div>
  );
}

export default HeroText;


