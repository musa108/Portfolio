import Hero from "@/components/Hero/Hero";
import AboutText from "@/components/AboutSection/AboutText";
import Projects from "@/components/ProjectSection/Projects";
import Contact from "@/components/ContactSection/Contact";


export default function Home() {
  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      {/* Services Section */}
      <section id="about" className="scroll-mt-24">
        <AboutText />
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


