import { SITE } from "../content/siteContent";
import "../styles/about-details.css";

const RECRUITER_LINKS = [...SITE.resumes, ...SITE.profiles];

export function PhotoGreeting() {
  return (
    <div className="photo-greeting" data-cursor-reveal="text">
      <span>nice to meet you!</span>
      <svg viewBox="0 0 64 44" fill="none" aria-hidden="true">
        <path d="M3 40H27Q52 40 52 15V5M46 12l6-7 6 7" />
      </svg>
    </div>
  );
}

export function AboutExtras() {
  return (
    <div className="about-extras">
      <nav className="recruiter-links" aria-label="Professional profiles and resume" data-cursor-reveal="text">
        {RECRUITER_LINKS.map(({ label, href }, index) => (
          <span className="recruiter-link-item" key={label}>
            {index > 0 && <span className="recruiter-link-separator" aria-hidden="true">·</span>}
            {href ? <a href={href} target="_blank" rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}>{label}</a> : <span>{label}</span>}
          </span>
        ))}
      </nav>
    </div>
  );
}
