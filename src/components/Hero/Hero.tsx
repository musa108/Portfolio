import type { FC } from "react";
import HeroText from "./HeroText";
import HeroSocial from "./HeroSocial";


interface HeroProps {}

const Hero: FC<HeroProps> = () => {
  return (
    <main className=" flex items-center xl:gap-x-72 gap-8 xl:ml-28 ml-8 xl:mt-24 my-28">
        <HeroSocial/>
        <HeroText/>
    </main>
  );
};
export default Hero;
