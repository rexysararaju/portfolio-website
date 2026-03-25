import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Home() {
  return (
    <>
      {/* Hero has its own entrance animations — no wrapper needed */}
      <Hero />

      <AnimatedSection delay={0.05}>
        <About />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <Skills />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <Projects />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <Experience />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <Contact />
      </AnimatedSection>
    </>
  );
}
