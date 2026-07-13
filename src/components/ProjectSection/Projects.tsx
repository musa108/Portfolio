"use client";
import type { FC } from "react";
import { projects } from "./Data";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Projects: FC = () => {
  return (
    <section className="py-20 px-6 md:px-14 bg-[#f9fafb]" id="projects">
      {/* Header Row */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <p className="text-[9px] font-extrabold tracking-[0.4em] text-gray-400 uppercase mb-2">
            FEATURED WORK
          </p>
          <div className="w-8 h-[2px] bg-blue-600" />
        </div>
        <a
          href="#projects"
          className="text-[10px] font-extrabold tracking-widest text-gray-500 uppercase hover:text-blue-600 transition-colors flex items-center gap-2"
        >
          VIEW ALL PROJECTS
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {projects.map((project, i) => {
          const isWide = i === 1 || i === 2;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className={`group relative rounded-2xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 ${
                isWide ? "md:col-span-2" : "md:col-span-1"
              }`}
            >
              {/* Image */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                  <Link
                    href={project.Link}
                    target="_blank"
                    className="px-5 py-2.5 rounded-full bg-white text-[10px] font-extrabold tracking-widest text-gray-900 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                  >
                    VIEW
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17l9.2-9.2M17 17V7H7" />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* Caption */}
              <div className="px-4 py-3 bg-white">
                <h3 className="text-[11px] font-extrabold tracking-widest text-gray-800 uppercase mb-0.5">
                  {project.name}
                </h3>
                <p className="text-[10px] text-gray-400 font-medium">
                  {project.Description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
