import { Education } from "./education";
import { Skills } from "./skills";

export function About() {
  return (
    <section id="about" className="wrap block-section split">
      <h2>
        About me<span>.</span>
      </h2>
      <div className="flow">
        <p className="lead">
          I’m Shwetanshu, a software engineer studying data science and AI at
          IIT Mandi.
        </p>
        <p>
          I started with C++ and data structures, then moved into machine
          learning. At TCS, I automated reports that teams used to prepare by
          hand. That experience shaped the questions I ask when I build a
          product. What takes people the most time? How can they check the
          result?
        </p>
        <p>
          My MBA gives me a chance to explore those questions through customer
          interviews and market research alongside the engineering work.
        </p>
        <Education />
        <Skills />
      </div>
    </section>
  );
}
