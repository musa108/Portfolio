"use client";
import { motion } from "framer-motion";

const brands = [
  { name: "NEXORA", icon: "⬡" },
  { name: "ARCHEON", icon: "△" },
  { name: "FINOVO", icon: "◈" },
  { name: "AUDIOMI", icon: "◎" },
  { name: "Lumina", icon: "○" },
  { name: "vertex", icon: "◇" },
];

export default function TestimonialsAndStats() {
  return (
    <section className="bg-white py-20 px-6 md:px-14" id="about">
      {/* Brand logos */}
      <div className="mb-16">
        <p className="text-[9px] font-extrabold tracking-[0.4em] text-gray-400 uppercase mb-8">
          TRUSTED BY INNOVATIVE BRANDS
        </p>
        <div className="flex flex-wrap gap-8 items-center">
          {brands.map((brand, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-gray-400 hover:text-gray-700 transition-colors cursor-default"
            >
              <span className="text-xl">{brand.icon}</span>
              <span className="text-sm font-extrabold tracking-widest uppercase">
                {brand.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonial + Satisfaction */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 rounded-3xl p-8 md:p-10 relative overflow-hidden"
          style={{ backgroundColor: "#9aa896" }}
        >
          {/* Large quote mark */}
          <div className="text-7xl font-serif text-white/30 leading-none mb-4 select-none">
            &#8220;
          </div>
          <p className="text-white text-base md:text-lg font-medium leading-relaxed mb-8">
            Zaheer is an exceptional engineer who brings clarity, creativity,
            and precision to every project he undertakes.
          </p>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center text-white font-bold text-sm">
              J
            </div>
            <div>
              <p className="text-white font-bold text-sm">Jessica Parker</p>
              <p className="text-white/70 text-xs">Product Director, Finovo</p>
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex gap-2 mt-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${
                  i === 0 ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Client Satisfaction Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gray-50 border border-gray-100 p-8 flex flex-col items-center justify-center gap-4"
        >
          <p className="text-[9px] font-extrabold tracking-[0.35em] text-gray-400 uppercase">
            CLIENT SATISFACTION
          </p>

          {/* Circular Progress */}
          <div className="relative w-28 h-28">
            <svg
              className="w-full h-full -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="9"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#2563eb"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 42 * 0.98} ${2 * Math.PI * 42}`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-gray-900">98%</span>
            </div>
          </div>

          <p className="text-[10px] text-gray-400 font-medium text-center">
            BASED ON 47+ REVIEWS
          </p>
        </motion.div>
      </div>
    </section>
  );
}
