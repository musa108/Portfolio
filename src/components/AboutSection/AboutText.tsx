"use client"
import { motion } from "framer-motion";
import type { FC } from "react";
import { Blocks, Smartphone, Palette, Code } from "lucide-react";

const services = [
  {
    title: "Blockchain Development",
    description: "Building secure, decentralized applications and smart contracts with precision.",
    icon: <Blocks size={24} />
  },
  {
    title: "Web & Mobile App",
    description: "Transforming ideas into exceptional web and mobile app experiences.",
    icon: <Smartphone size={24} />
  },
  {
    title: "Design & Creative",
    description: "Crafting visually stunning designs that connect with your audience.",
    icon: <Palette size={24} />
  },
  {
    title: "Development",
    description: "Bringing your vision to life with the latest technology and design trends.",
    icon: <Code size={24} />
  }
];

const AboutText: FC = () => {
  const skills = ["Next.js", "TypeScript", "Rust", "Solidity", "Node.js", "PostgreSQL"];


  return (
    <div className="py-24 px-10" id="services">
      <div className="text-center mb-20 max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-[#1a1a1a] leading-tight"
        >
          Dedicated to building high-performance <br /> web applications with elegant solutions.
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skills.map((skill) => (
            <span key={skill} className="px-4 py-2 rounded-full border border-gray-100 bg-gray-50/50 text-xs font-bold text-gray-500 uppercase tracking-widest">
              {skill}
            </span>
          ))}
        </motion.div>

        <div className="w-full h-px bg-gray-100 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4">
             <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Services</span>
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {services.map((service, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-start text-left"
          >
            <div className="mb-6 text-gray-400">
              {service.icon}
            </div>
            <h3 className="text-lg font-bold mb-4 text-gray-900">{service.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AboutText;


