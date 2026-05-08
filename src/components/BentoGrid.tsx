"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export const BentoGrid = ({ children, className }: BentoGridProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto p-4 ${className}`}>
      {children}
    </div>
  );
};

interface BentoItemProps {
  title: string;
  description: string;
  header?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export const BentoGridItem = ({
  title,
  description,
  header,
  icon,
  className,
}: BentoItemProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`row-span-1 rounded-[2.5rem] group/bento hover:shadow-2xl hover:shadow-black/5 transition duration-300 bg-gray-50/50 border border-gray-100 p-6 flex flex-col justify-between space-y-6 ${className}`}
    >
      <div className="flex flex-1 w-full h-full min-h-[10rem] rounded-[2rem] overflow-hidden bg-white border border-gray-50 shadow-sm">
        {header}
      </div>
      <div className="group-hover/bento:translate-x-1 transition duration-300">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-gray-400">{icon}</div>
          <div className="font-bold text-xl text-[#1a1a1a]">
            {title}
          </div>
        </div>
        <div className="font-medium text-sm text-gray-500 leading-relaxed">
          {description}
        </div>
      </div>
    </motion.div>
  );
};

