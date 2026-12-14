import { ArrowUpRight } from "lucide-react";
import { PUBLICATIONS } from "@/lib/data";
import { Achievements } from "./achievements";
import { Beyond } from "./beyond";

export function Publications() {
  return (
    <section id="publications" className="wrap block-section split">
      <h2>
        Research<span>.</span>
      </h2>
      <div className="flow">
        {PUBLICATIONS.map((paper) => (
          <a
            className="paper"
            key={paper.title}
            href={paper.url}
            target="_blank"
            rel="noreferrer"
          >
            <span className="mono">
              {paper.venue} <ArrowUpRight />
            </span>
            <h3>{paper.title}</h3>
            <p>{paper.description}</p>
          </a>
        ))}
        <Achievements />
        <Beyond />
      </div>
    </section>
  );
}
