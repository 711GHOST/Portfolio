import { Award } from "lucide-react";
import { EXPERIENCE, INTERNSHIP } from "@/lib/data";

export function Experience() {
  const jobs = [INTERNSHIP, EXPERIENCE];
  return (
    <section id="experience" className="wrap block-section split">
      <h2>
        Experience<span>.</span>
      </h2>
      <div className="flow">
        {jobs.map((job) => (
          <article className="job" key={job.company}>
            <p className="mono">
              {job.duration} · {job.location}
            </p>
            <h3>{job.role}</h3>
            <h4>{job.company}</h4>
            <p>{job.points.join(" ")}</p>
            {job.stats && (
              <dl className="stats">
                {job.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>
                      {stat.value}
                      {stat.suffix}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="award">
              <Award /> {job.award}
            </div>
            <div className="tags">
              {job.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
