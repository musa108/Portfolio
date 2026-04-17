"use client"
import type { FC } from 'react';
import { TypeAnimation } from 'react-type-animation';

interface HeroTextProps {}

const HeroText: FC<HeroTextProps> = ({}) => {
        return (
            <main className=" flex justify-center items-center">
                <TypeAnimation
                 style={{ whiteSpace: 'pre-line' }}
                 className='animatedText block xl:text-6xl text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 xl:w-[700px] w-[350px] leading-tight drop-shadow-lg'
                 sequence={[
                 "Hello, I'm Musa Umaru.\nDriven Frontend Developer crafting beautiful, high-performance web experiences.",
                 ]}
                 
                //  repeat={Infinity}
                />
            </main>
        );
}
export default HeroText;