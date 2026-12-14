import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Publications } from "@/components/sections/publications";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Navbar />
      <main id="content">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
