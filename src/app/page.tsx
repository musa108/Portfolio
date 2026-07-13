import Hero from "@/components/Hero/Hero";
import AboutText from "@/components/AboutSection/AboutText";
import Projects from "@/components/ProjectSection/Projects";
import Contact from "@/components/ContactSection/Contact";
import TestimonialsAndStats from "@/components/TestimonialsAndStats";
import Process from "@/components/Process";
import StatsStrip from "@/components/StatsStrip";

export default function Home() {
  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      {/* Featured Work */}
      <section id="projects" className="scroll-mt-24">
        <Projects />
      </section>

      {/* What I Do / Services */}
      <section id="services" className="scroll-mt-24">
        <AboutText />
      </section>

      {/* Testimonials + Brand Logos + Satisfaction */}
      <section id="about" className="scroll-mt-24">
        <TestimonialsAndStats />
      </section>

      {/* My Process */}
      <section id="process" className="scroll-mt-24">
        <Process />
      </section>

      {/* Statistics Strip */}
      <StatsStrip />

      {/* Contact Section + Footer */}
      <section id="contact" className="scroll-mt-24">
        <Contact />
      </section>
    </main>
  );
}
