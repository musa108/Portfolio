import type { FC } from "react";
import HeroText from "./HeroText";
import HeroSocial from "./HeroSocial";
import Hero3D from "./Hero3D";

interface HeroProps {}

const Hero: FC<HeroProps> = () => {
  return (
    <main className="flex flex-col-reverse xl:flex-row items-center justify-between xl:px-28 px-8 xl:mt-20 mt-10 min-h-[80vh] relative z-10 w-full overflow-hidden">
        <div className="flex xl:flex-row flex-col-reverse items-center justify-center gap-8 xl:gap-16 z-20">
            <HeroSocial/>
            <HeroText/>
        </div>
        <div className="z-10 xl:absolute xl:right-10 hidden md:block">
            <Hero3D />
        </div>
    </main>
  );
};
export default Hero;
