"use client";
import type { FC } from "react";
import { projects } from "./Data";
import { BentoGrid, BentoGridItem } from "@/components/BentoGrid";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Launch, GitHub } from "@mui/icons-material";

const Projects: FC = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden" id="projects">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Selected <span className="text-gradient">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            A curation of digital experiences where engineering meets empathy.
          </motion.p>
        </div>

        <BentoGrid className="max-w-6xl mx-auto">
          {projects.map((project, i) => (
            <BentoGridItem
              key={project.id}
              title={project.name}
              description={project.Description || "Bespoke digital solution crafted with precision."}
              header={
                <div className="relative group/card h-full w-full overflow-hidden rounded-xl bg-neutral-900">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/card:scale-105 grayscale hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                    <Link 
                      href={project.Link} 
                      target="_blank"
                      className="p-4 bg-amber-500 rounded-full hover:scale-110 transition-transform shadow-xl"
                    >
                      <Launch sx={{ color: "black", fontSize: 24 }} />
                    </Link>
                  </div>
                </div>
              }
              className={i === 1 || i === 2 ? "md:col-span-2" : "md:col-span-1"}
              icon={<Code sx={{ color: "#fbbf24", fontSize: 20 }} />}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
};

export default Projects;


