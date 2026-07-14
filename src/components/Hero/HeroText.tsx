"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import zaheerPortrait from "@/assets/images/zaheer-portrait.png";
import robotProfile from "@/assets/images/robot_profile.png";

const HeroText = () => {
  return (
    <div className="relative w-full min-h-screen flex">
      {/* Left Vertical Text Strip */}
      <div className="hidden lg:flex flex-col items-center justify-center w-14 shrink-0 border-r border-gray-200 py-12">
        <span className="vertical-text text-[9px] font-extrabold tracking-[0.4em] text-gray-400 uppercase select-none rotate-180">
          BUILDING TOMORROW. TODAY.
        </span>
      </div>

      {/* Main Hero Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 relative overflow-hidden">
        {/* === LEFT COLUMN === */}
        <div className="flex flex-col justify-center px-8 md:px-14 py-20 relative z-10">
          {/* Project tag */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[9px] font-extrabold tracking-[0.35em] text-gray-400 uppercase mb-4"
          >
            HI THERE
          </motion.span>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-base font-medium text-gray-600 mb-2"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 mb-2 leading-none"
          >
            <span className="text-blue-600">ZAHEER</span>
          </motion.h1>

          {/* Title / Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-[11px] font-extrabold tracking-[0.3em] text-gray-500 uppercase mb-6"
          >
            SOFTWARE ENGINEER &amp; SYSTEMS ARCHITECT
          </motion.p>

          {/* Divider */}
          <div className="w-14 h-[2px] bg-blue-600 mb-7" />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-gray-500 leading-relaxed max-w-xs mb-10"
          >
            Full Stack Software Engineer with 3+ years of experience building production-ready fintech,
            AI, blockchain, and enterprise web applications. Experienced designing scalable frontend architectures,
             building secure backend services, and delivering responsive user experiences.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-blue-600 text-white text-[11px] font-extrabold tracking-widest hover:bg-blue-700 transition-all duration-300 flex items-center gap-2.5 shadow-lg shadow-blue-500/25"
            >
              VIEW MY WORK
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#about"
              className="px-7 py-3 rounded-full border border-gray-200 bg-white text-[11px] font-extrabold tracking-widest text-gray-600 hover:border-blue-200 hover:text-blue-600 transition-all duration-300 flex items-center gap-2.5"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle cx="12" cy="12" r="10" />
                <polygon points="10,8 16,12 10,16" fill="white" />
              </svg>
              ABOUT ME
            </a>
          </motion.div>

          {/* Client Trust Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-2.5">
              {["#6366f1", "#ec4899", "#f59e0b"].map((color, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: color }}
                >
                  {["J", "S", "M"][i]}
                </div>
              ))}
              <div className="w-9 h-9 rounded-full border-2 border-white shadow-sm bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-bold">
                +
              </div>
            </div>
            <div>
              <p className="text-[10px] font-extrabold text-blue-600 tracking-widest uppercase mb-0.5">
                AVAILABLE FOR PROJECTS
              </p>
              <p className="text-[10px] text-gray-400 font-medium">
                Trusted by forward-thinking brands worldwide.
              </p>
            </div>
          </motion.div>
        </div>

        {/* === RIGHT COLUMN === */}
        <div className="relative hidden lg:flex items-center justify-center overflow-hidden">
          {/* Robot background profile silhouette */}
          <div className="absolute inset-0 flex items-end justify-center opacity-20 pointer-events-none">
            <Image
              src={robotProfile}
              alt="Robot Profile"
              fill
              className="object-contain object-right"
            />
          </div>

          {/* Decorative Circle */}
          <div className="absolute top-1/2 right-8 -translate-y-1/2 w-64 h-64 rounded-full border border-gray-200 pointer-events-none" />
          <div className="absolute top-1/2 right-8 -translate-y-1/2 w-48 h-48 rounded-full border border-blue-100 pointer-events-none" />

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative z-10 w-72 h-96 rounded-3xl overflow-hidden shadow-2xl shadow-gray-200"
          >
            <Image
              src={zaheerPortrait}
              alt="Zaheer - Blockchain Engineer"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Location Badge - Top Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-24 right-8 glass-morphism rounded-2xl px-5 py-3 shadow-sm border border-gray-100"
          >
            <p className="text-[8px] font-extrabold tracking-widest text-gray-400 uppercase mb-1">
              BASED IN
            </p>
            <p className="text-sm font-bold text-gray-800">Lagos, Nigeria</p>
          </motion.div>

          {/* Available Badge - Middle Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute top-44 right-8 glass-morphism rounded-2xl px-5 py-3 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <p className="text-[8px] font-extrabold tracking-widest text-gray-400 uppercase">
                AVAILABLE WORLDWIDE
              </p>
            </div>
          </motion.div>

          {/* Social Icons - Far Right Strip */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-5 pr-2 border-l border-gray-100 pl-3">
            <a
              href="https://www.linkedin.com/in/musa-umaru-470a8a230/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-600 transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-pink-500 transition-colors"
              aria-label="Dribbble"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" strokeWidth="2" />
                <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-700 transition-colors"
              aria-label="Behance"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.5 10.5a2 2 0 010 4H4V7h5a2 2 0 010 4m.5 0H4m6 4.5H4M16 6.5h6m-3 0a4 4 0 110 8 4 4 0 010-8z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroText;
