"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export const BentoGrid = ({ children, className }: BentoGridProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ${className}`}>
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
      className={`row-span-1 rounded-3xl group/bento hover:shadow-xl transition duration-200 glass-morphism p-4 flex flex-col justify-between space-y-4 ${className}`}
    >
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-2xl overflow-hidden bg-white/5 border border-white/10">
        {header}
      </div>
      <div className="group-hover/bento:translate-x-2 transition duration-200">
        <div className="flex items-center gap-2 mb-2">
          {icon}
          <div className="font-bold text-lg text-white">
            {title}
          </div>
        </div>
        <div className="font-normal text-sm text-slate-400">
          {description}
        </div>
      </div>
    </motion.div>
  );
};
