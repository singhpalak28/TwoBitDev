import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { CinematicReveal } from "@/components/cinematic-reveal";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/tech-stack";
import { Manifesto } from "@/components/manifesto";
import { Process } from "@/components/process";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <CinematicReveal />
        <Projects />
        <TechStack />
        <Manifesto />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
