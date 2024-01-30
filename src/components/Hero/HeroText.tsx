"use client"
import type { FC } from 'react';
import { TypeAnimation } from 'react-type-animation';

interface HeroTextProps {}

const HeroText: FC<HeroTextProps> = ({}) => {
        return (
            <main className=" flex justify-center items-center">
                <TypeAnimation
                //  style={{ whiteSpace: 'pre-line',display: 'block',fontSize:'2.5rem',color:"white",width:"600px" }}
                 className=' animatedText block xl:text-5xl text-xl text-white xl:w-[600px] w-[256px] '
                 sequence={[
                 'Hello, I am Musa Umaru,A Frontend Developer,I love turning ideas into code and creating innovative solutions.',
                 ]}
                 
                //  repeat={Infinity}
                />
            </main>
        );
}
export default HeroText;