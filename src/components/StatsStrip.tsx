"use client";
import { motion } from "framer-motion";

const stats = [
  { number: "47+", label: "PROJECTS COMPLETED", icon: "⬡" },
  { number: "31", label: "HAPPY CLIENTS", icon: "◎" },
  { number: "5+", label: "YEARS EXPERIENCE", icon: "◈" },
  { number: "98%", label: "CLIENT SATISFACTION", icon: "△" },
];

export default function StatsStrip() {
  return (
    <section className="bg-[#9aa896] py-12 px-6 md:px-14">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-start gap-2"
          >
            <div className="flex items-center gap-2 text-white/70">
              <span className="text-lg">{stat.icon}</span>
              <p className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/70">
                {stat.label}
              </p>
            </div>
            <p className="text-4xl font-black text-white tracking-tight">
              {stat.number}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
