"use client";
import { GitHub, LinkedIn, X } from "@mui/icons-material";
import type { FC } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

interface ContactProps {}

const Contact: FC<ContactProps> = ({}) => {
  const openEmailClient = () => {
    const emailAddress = "nmanagi23@gmail.com";
    const mailtoLink = `mailto:${emailAddress}`;
    window.location.href = mailtoLink;
  };

  return (
    <motion.main 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col justify-center items-center gap-12 xl:my-32 my-44 px-4"
    >
      <div className="text-center space-y-4">
          <h1 className="uppercase text-4xl md:text-6xl text-white font-black tracking-tighter">
            Get In Touch
          </h1>
          <TypeAnimation 
            sequence={[
                "Available for freelance opportunities.", 2000,
                "Let's discuss your next big project.", 2000,
                "Connecting vision with technical reality.", 2000
            ]} 
            className="text-blue-400 text-lg md:text-xl font-medium block"
            repeat={Infinity}
          />
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative group rounded-full py-4 px-12 bg-white text-slate-950 font-bold tracking-widest uppercase overflow-hidden transition-all duration-300 shadow-xl hover:shadow-blue-500/20"
        onClick={openEmailClient}
      >
        <span className="relative z-10 text-lg text-black">Send Message</span>
        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </motion.button>

      <div className="flex items-center gap-12 pt-8">
        {[
            { icon: <X />, href: "https://twitter.com/zaheerdev" },
            { icon: <LinkedIn />, href: "https://www.linkedin.com/in/musa-umaru-470a8a230/" },
            { icon: <GitHub />, href: "https://github.com/musa108" }
        ].map((social, i) => (
            <motion.a 
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: "#60a5fa" }}
                className="text-white transition-colors"
            >
                {social.icon}
            </motion.a>
        ))}
      </div>
    </motion.main>
  );
};
export default Contact;
