"use client";
import { motion } from "framer-motion";
import type { FC } from "react";
import { Blocks, Smartphone, Palette, Code2 } from "lucide-react";

const services = [
  {
    title: "Blockchain Development",
    description:
      "Building secure, decentralized applications and smart contracts with precision.",
    icon: <Blocks size={22} strokeWidth={1.5} />,
    tag: "BLOCKCHAIN DEV",
  },
  {
    title: "Web & Mobile App",
    description:
      "Modern, responsive websites and apps that convert and scale.",
    icon: <Smartphone size={22} strokeWidth={1.5} />,
    tag: "WEB DESIGN",
  },
  {
    title: "Design & Creative",
    description:
      "Building consistent design languages and systems that last.",
    icon: <Palette size={22} strokeWidth={1.5} />,
    tag: "DESIGN SYSTEMS",
  },
  {
    title: "Development",
    description:
      "From concept to launch — developing digital products people love.",
    icon: <Code2 size={22} strokeWidth={1.5} />,
    tag: "PRODUCT DESIGN",
  },
];

const AboutText: FC = () => {
  return (
    <div className="py-20 px-6 md:px-14 bg-white" id="services">
      {/* Section Header */}
      <div className="mb-14">
        <p className="text-[9px] font-extrabold tracking-[0.4em] text-gray-400 uppercase mb-3">
          WHAT I DO
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-none tracking-tight">
            Design. Build. <span className="text-blue-600">Elevate.</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
            End-to-end digital solutions tailored to your goals.
          </p>
        </div>
        <div className="w-12 h-[2px] bg-blue-600 mt-6" />
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col gap-5 p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-lg hover:shadow-gray-100 transition-all duration-400 cursor-default"
          >
            {/* Tag */}
            <p className="text-[9px] font-extrabold tracking-[0.35em] text-blue-500 uppercase">
              {service.tag}
            </p>

            {/* Icon */}
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              {service.icon}
            </div>

            {/* Title & Description */}
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AboutText;
