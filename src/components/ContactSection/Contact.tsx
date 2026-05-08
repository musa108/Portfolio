"use client";
import type { FC } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, MessageSquare } from "lucide-react";

const Contact: FC = () => {
  const openEmailClient = () => {
    window.location.href = "mailto:nmanagi23@gmail.com";
  };

  const socials = [
    { icon: <Twitter size={24} />, href: "https://twitter.com/zaheerdev", label: "Twitter" },
    { icon: <Linkedin size={24} />, href: "https://www.linkedin.com/in/musa-umaru-470a8a230/", label: "LinkedIn" },
    { icon: <Github size={24} />, href: "https://github.com/musa108", label: "GitHub" }
  ];

  return (
    <section className="py-24 px-6 relative" id="contact">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <p className="text-slate-400">
            Have a project in mind? Let&apos;s build something amazing together.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glass-morphism rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] -z-10"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 blur-[100px] -z-10"></div>

          <MessageSquare size={48} className="mx-auto mb-8 text-blue-500" />
          
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Let&apos;s start a <br />
            <span className="text-blue-400">conversation</span>
          </h3>


          <button
            onClick={openEmailClient}
            className="btn-primary flex items-center gap-3 mx-auto px-10 py-5 text-lg"
          >
            <Mail size={22} />
            Send Message
          </button>

          <div className="mt-16 pt-12 border-t border-white/10">
            <p className="text-sm text-slate-500 uppercase tracking-widest mb-8">Connect with me</p>
            <div className="flex justify-center gap-8">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="p-4 rounded-2xl glass-morphism text-slate-300 hover:text-white hover:border-blue-500/50 transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

