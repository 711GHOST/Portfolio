import { ACHIEVEMENTS } from "@/lib/data";

export function Achievements() {
  return (
    <details className="fold" id="achievements">
      <summary>Achievements</summary>
      {ACHIEVEMENTS.map(({ icon: Icon, title, description }) => (
        <div key={title} className="note">
          <Icon />
          <div>
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
        </div>
      ))}
    </details>
  );
}
