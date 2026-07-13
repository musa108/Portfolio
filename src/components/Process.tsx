"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import robotHand from "@/assets/images/robot_hand.png";

const steps = [
  {
    icon: "⊙",
    label: "DISCOVER",
    desc: "Understanding your business, users, and goals.",
  },
  {
    icon: "⊕",
    label: "DEFINE",
    desc: "Research, analysis, and turning insights into strategy.",
  },
  {
    icon: "✏",
    label: "DESIGN",
    desc: "Wireframes, UI/UX, and bringing ideas to life.",
  },
  {
    icon: "</>",
    label: "DEVELOP",
    desc: "Collaborating with developers for seamless execution.",
  },
  {
    icon: "✓",
    label: "DELIVER",
    desc: "Testing, refining, and launching with confidence.",
  },
];

export default function Process() {
  return (
    <section className="py-20 px-6 md:px-14 bg-[#f9fafb]" id="process">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        {/* Left: Text + Timeline */}
        <div className="lg:col-span-2">
          <p className="text-[9px] font-extrabold tracking-[0.4em] text-gray-400 uppercase mb-2">
            MY PROCESS
          </p>
          <p className="text-xs text-gray-400 font-medium mb-10">
            A clear roadmap to success.
          </p>

          {/* Timeline */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-5 left-4 right-0 h-[2px] bg-gray-200 hidden md:block" />
            <div
              className="absolute top-5 left-4 h-[2px] bg-blue-600 hidden md:block"
              style={{ width: "80%" }}
            />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col gap-3"
                >
                  {/* Node */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-mono font-bold border-2 bg-white ${
                      i === 4
                        ? "border-gray-200 text-gray-400"
                        : "border-blue-600 text-blue-600"
                    }`}
                  >
                    {i < 4 ? (
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-gray-300" />
                    )}
                  </div>

                  {/* Label */}
                  <p className="text-[9px] font-extrabold tracking-[0.3em] text-gray-700 uppercase">
                    {step.label}
                  </p>

                  {/* Description */}
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Robot Hand */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="relative h-64 lg:h-80 hidden lg:block"
        >
          <Image
            src={robotHand}
            alt="Robot Hand"
            fill
            className="object-contain object-center"
          />
        </motion.div>
      </div>
    </section>
  );
}
