"use client";
import type { FC } from "react";
import { projects } from "./Data";
import { Card } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
interface ProjectsProps {}

import { motion } from "framer-motion";

const Projects: FC<ProjectsProps> = ({}) => {
  return (
    <main className="flex justify-center gap-8 items-center flex-wrap px-4 py-12">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="w-full max-w-[565px]"
        >
          <Link href={`${project.Link}`}>
            <Card className="relative rounded-2xl cursor-pointer bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 overflow-hidden group hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300 w-full">
              <Image
                src={project.image}
                alt={project.name}
                className="w-full h-[250px] md:h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 py-6 text-center bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent projectName opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="xl:text-2xl font-bold text-xl text-white tracking-widest uppercase">{project.name}</h3>
              </div>
            </Card>
          </Link>
        </motion.div>
      ))}
    </main>
  );
};
export default Projects;
