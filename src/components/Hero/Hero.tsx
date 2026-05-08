import type { FC } from "react";
import HeroText from "./HeroText";
import HeroSocial from "./HeroSocial";
import Hero3D from "./Hero3D";

const Hero: FC = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Hero3D />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <HeroText />
        
        <div className="absolute bottom-10 left-10 hidden xl:block">
          <HeroSocial />
        </div>
      </div>
    </section>
  );
};

export default Hero;

