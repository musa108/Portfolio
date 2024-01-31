"use client"
import type { FC } from 'react';
import { TypeAnimation } from 'react-type-animation';

interface HeroTextProps {}

const HeroText: FC<HeroTextProps> = ({}) => {
        return (
            <main className=" flex justify-center items-center">
                <TypeAnimation
                //  style={{ whiteSpace: 'pre-line',display: 'block',fontSize:'2.5rem',color:"white",width:"600px" }}
                 className=' animatedText block xl:text-5xl text-2xl text-white xl:w-[600px] w-[300px] leading-loose'
                 sequence={[
                 'Hello,My is Name Musa Umaru,I am Frontend Developer And I love turning ideas into code and creating innovative solutions.',
                 ]}
                 
                //  repeat={Infinity}
                />
            </main>
        );
}
export default HeroText;