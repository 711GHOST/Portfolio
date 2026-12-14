import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/data";

export function Footer() {
  return (
    <footer className="wrap">
      <p>
        © {new Date().getFullYear()} {PROFILE.name}
      </p>
      <nav aria-label="More">
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#achievements">Achievements</a>
        <a href="#beyond">Interests</a>
      </nav>
      <a className="text-link" href="#home">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}
