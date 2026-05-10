"use client";
import type { FC } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";

const Contact: FC = () => {
  const year = new Date().getFullYear();
  return (
    <section className="py-32 px-10 border-t border-gray-100" id="contact">
      <div className="container mx-auto max-w-4xl text-center">
        {/* Decorative Icon */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-10"
        >
          <div className="w-8 h-8 text-gray-400">
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 14l11-11M21 3v5M21 3h-5"/><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
          </div>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-16 text-[#1a1a1a] tracking-tight"
        >
          Tell me about your <br /> next project
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="mailto:nmanagi23@gmail.com" className="btn-dark flex items-center gap-2">
            <Mail size={16} />
            Email Zaheer
          </a>
          <a href="https://wa.me/2349059219035" className="btn-light flex items-center gap-2">
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </motion.div>
        
        <div className="mt-40 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
           <span>© {year} ZAHEER. All rights reserved.</span>
           <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/musa-umaru-470a8a230/" target="_blank" className="hover:text-black transition-colors">Linkedin</a>
              <a href="https://twitter.com/zaheerdev" target="_blank" className="hover:text-black transition-colors">X</a>
              <a href="https://github.com/musa108" target="_blank" className="hover:text-black transition-colors">GitHub</a>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;


