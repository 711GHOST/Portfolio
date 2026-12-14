import { EDUCATION } from "@/lib/data";

export function Education() {
  return (
    <div id="education" className="subsection">
      <h3 className="mono">Education</h3>
      {EDUCATION.map((edu) => (
        <div className="line-row" key={edu.institution}>
          <div>
            <h4>{edu.institution}</h4>
            <p>
              {edu.degree} in {edu.field}
            </p>
          </div>
          <div className="meta">
            {edu.duration}
            <span>GPA {edu.gpa}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
