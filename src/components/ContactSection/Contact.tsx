"use client";
import type { FC } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import statusBlock from "@/assets/images/status_block.png";

const Contact: FC = () => {
  const year = new Date().getFullYear();
  return (
    <>
      {/* Contact Section */}
      <section className="py-20 px-6 md:px-14 bg-white" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column */}
          <div>
            <p className="text-[9px] font-extrabold tracking-[0.4em] text-gray-400 uppercase mb-4">
              GET IN TOUCH
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-6">
              LET&apos;S CREATE SOMETHING{" "}
              <span className="text-blue-600">EXTRAORDINARY</span>
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-10 max-w-sm">
              Have a project in mind or just want to say hello? I&apos;d love
              to hear from you.
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:nmanagi23@gmail.com"
                className="flex items-center gap-3 text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                nmanagi23@gmail.com
              </a>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                Lagos, Nigeria
              </div>
            </div>
          </div>

          {/* Right Column: Form + Status Block */}
          <div className="flex flex-col gap-8">
            {/* Contact Form */}
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="col-span-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="col-span-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
                />
              </div>
              <input
                type="text"
                placeholder="Project Type"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
              />
              <textarea
                rows={4}
                placeholder="Tell me about your project"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"
              />
              <button
                type="submit"
                className="self-start px-7 py-3 rounded-full bg-blue-600 text-white text-[11px] font-extrabold tracking-widest hover:bg-blue-700 transition-all duration-300 flex items-center gap-2.5 shadow-lg shadow-blue-500/20"
              >
                SEND MESSAGE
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
              </button>
            </form>

            {/* Status Block */}
            <div className="relative rounded-2xl bg-gray-50 border border-gray-100 p-6 flex items-center gap-6 overflow-hidden">
              <div className="relative w-20 h-20 shrink-0">
                <Image
                  src={statusBlock}
                  alt="Available for Freelance"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-[9px] font-extrabold tracking-widest text-green-600 uppercase">
                    AVAILABLE
                  </p>
                </div>
                <p className="text-sm font-bold text-gray-800 leading-snug">
                  AVAILABLE FOR FREELANCE<br />AND FULL-TIME OPPORTUNITIES
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f9fafb] border-t border-gray-100 px-6 md:px-14 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 17h20L2 7h20" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-widest text-gray-900">
                  ZAHEER
                </p>
                <p className="text-[9px] text-gray-400 font-bold tracking-wider">
                  BLOCKCHAIN ARCHITECT
                </p>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              Design. Insights. New studies, and show-straight® to your inbox.
            </p>
            <p className="text-[9px] text-gray-300 mt-4">
              © {year} Zaheer. All rights reserved.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[9px] font-extrabold tracking-[0.35em] text-gray-500 uppercase mb-4">
              NAVIGATION
            </p>
            <ul className="flex flex-col gap-2">
              {["Home", "About", "Work", "Services", "Let's Talk"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace("'s talk", "contact").replace(" ", "")}`}
                      className="text-[11px] text-gray-400 hover:text-blue-600 transition-colors font-medium"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Follow Me */}
          <div>
            <p className="text-[9px] font-extrabold tracking-[0.35em] text-gray-500 uppercase mb-4">
              FOLLOW ME
            </p>
            <ul className="flex flex-col gap-2">
              {[
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/musa-umaru-470a8a230/",
                },
                { label: "GitHub", href: "https://github.com/musa108" },
                { label: "Dribbble", href: "#" },
                { label: "Behance", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-gray-400 hover:text-blue-600 transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-[9px] font-extrabold tracking-[0.35em] text-gray-500 uppercase mb-4">
              NEWSLETTER
            </p>
            <p className="text-[10px] text-gray-400 leading-relaxed mb-4">
              Design. Insights. New studies, and show-straight® to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white text-xs text-gray-700 placeholder:text-gray-300 outline-none focus:border-blue-400 transition-all"
              />
              <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Contact;
