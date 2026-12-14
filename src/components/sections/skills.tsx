import { SKILL_GROUPS } from "@/lib/data";

export function Skills() {
  return (
    <div id="skills" className="subsection">
      <h3 className="mono">Skills &amp; tools</h3>
      <div className="tags prominent">
        {[
          "Python",
          "TypeScript",
          "React",
          "Next.js",
          "FastAPI",
          "SQL",
          "PyTorch",
          "TensorFlow",
          "Azure",
        ].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <details className="toolkit">
        <summary>Full toolkit</summary>
        {SKILL_GROUPS.map((group) => (
          <div className="tool-row" key={group.category}>
            <h4>{group.category}</h4>
            <p>{group.items.join(", ")}</p>
          </div>
        ))}
      </details>
    </div>
  );
}
