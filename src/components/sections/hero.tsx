import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/lib/data";
import HeroScene from "@/components/three/hero-scene";

export function Hero() {
  return (
    <section id="home" className="wrap hero" aria-labelledby="name">
      <div className="intro">
        <a href="#contact" className="availability mono">
          <span /> Available for work
        </a>
        <h1 id="name">
          Shwetanshu
          <br />
          Sood<span>.</span>
        </h1>
        <p className="role">AI Engineer &amp; Full-Stack Developer</p>
        <p className="summary">
          I build tools to explore research, check business reports, and match
          people with jobs.
        </p>
        <div className="actions">
          <a className="pill primary" href="#projects">
            View projects <ArrowDown />
          </a>
          <a
            className="pill"
            href={PROFILE.socials.resume}
            download="Shwetanshu-Sood-Resume.pdf"
          >
            Download CV <Download />
          </a>
        </div>
      </div>
      <div className="hero-links">
        <a
          aria-label="GitHub"
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
        >
          <Github />
        </a>
        <a
          aria-label="LinkedIn"
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin />
        </a>
        <a aria-label="Email Shwetanshu" href={"mailto:" + PROFILE.email}>
          <Mail />
        </a>
        <span>
          <MapPin /> {PROFILE.location}
        </span>
      </div>
      <HeroScene />
    </section>
  );
}
