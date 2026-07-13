import type { FC } from "react";
import HeroText from "./HeroText";

const Hero: FC = () => {
  return (
    <section
      id="home"
      className="relative w-full bg-white overflow-hidden"
    >
      <HeroText />
    </section>
  );
};

export default Hero;
