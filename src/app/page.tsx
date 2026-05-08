import Hero from "@/components/Hero/Hero";
import AboutText from "@/components/AboutSection/AboutText";
import Projects from "@/components/ProjectSection/Projects";
import Contact from "@/components/ContactSection/Contact";

export default function Home() {
  return (
    <main className="flex flex-col gap-24 md:gap-32 pb-24">
      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-24">
        <div className="container mx-auto">
          <AboutText />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-24">
        <Projects />
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24">
        <Contact />
      </section>
    </main>
  );
}

