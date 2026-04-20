"use client"
import { motion } from "framer-motion";
import type { FC } from 'react';
import { TypeAnimation } from 'react-type-animation';

interface HeroTextProps {}

const HeroText: FC<HeroTextProps> = ({}) => {
        return (
            <motion.main 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className=" flex justify-center items-center"
            >
                <div className="space-y-4">
                    <h1 className="animatedText block xl:text-7xl md:text-6xl text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 xl:w-[800px] md:w-[600px] w-full leading-tight drop-shadow-2xl">
                        Musa Umaru
                    </h1>
                    <TypeAnimation
                        style={{ whiteSpace: 'pre-line' }}
                        className='text-slate-400 block xl:text-3xl text-xl font-medium xl:w-[700px] w-[350px] leading-relaxed'
                        sequence={[
                            "Software Engineer focused on building scalable, user-centric web applications.",
                            2000,
                            "Crafting high-performance digital experiences with React & Next.js.",
                            2000,
                        ]}
                        repeat={Infinity}
                    />
                </div>
            </motion.main>
        );
}
export default HeroText;