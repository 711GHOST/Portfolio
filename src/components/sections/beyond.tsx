import { ArrowUpRight } from "lucide-react";
import { LEADERSHIP, PURSUITS, CODING_PROFILES } from "@/lib/data";

export function Beyond() {
  return (
    <>
      <details className="fold" id="beyond">
        <summary>Leadership &amp; interests</summary>
        {LEADERSHIP.map(({ icon: Icon, role, org, duration, detail }) => (
          <div key={role} className="note">
            <Icon />
            <div>
              <h4>{role}</h4>
              <small>
                {org} · {duration}
              </small>
              <p>{detail}</p>
            </div>
          </div>
        ))}
        {PURSUITS.map(({ icon: Icon, label, detail }) => (
          <div key={label} className="note">
            <Icon />
            <div>
              <h4>{label}</h4>
              <p>{detail}</p>
            </div>
          </div>
        ))}
      </details>
      <div className="subsection">
        <h3 className="mono">Coding profiles</h3>
        <div className="profiles">
          {CODING_PROFILES.map((profile) => (
            <a
              className="text-link"
              key={profile.label}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
            >
              {profile.label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
