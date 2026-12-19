import WorkCover from "./WorkCover";

export default function WorkCard({ project, onOpen, cursorReveal = false, featured = false, priority = false, previewActive = false, onPreview }) {
  const experience = project.kind === "experience";
  const detail = project.year || (featured ? project.category : "");
  const directLinks = featured ? (project.links || []).filter(link =>
    link.href && ["Full case study", "Live app", "Live demo", "Recorded demo", "GitHub"].includes(link.label)) : [];
  const coverProject = featured && project.featuredCover ? { ...project, cover: project.featuredCover } : project;

  const hasPreview = experience && Boolean(project.cover?.video);
  return (
    <article data-preview-id={hasPreview ? project.id : undefined}
      onPointerEnter={hasPreview ? () => onPreview(project.id) : undefined}
      onPointerLeave={hasPreview ? () => onPreview(null) : undefined}
      onFocus={hasPreview ? () => onPreview(project.id) : undefined}
      onBlur={hasPreview ? () => onPreview(null) : undefined}
      className={`work-card-entry${project.featuredCover && featured ? " work-card-entry--lead" : ""}`}>
      <button type="button" className="work-card"
        onClick={event => onOpen(project, event.currentTarget)}
        aria-haspopup="dialog" aria-label={`Open ${project.title}`}>
        <div className="work-card-frame" data-cursor-reveal={cursorReveal ? "image" : undefined}
          data-cursor-key={cursorReveal ? project.id : undefined}>
          <WorkCover project={coverProject} priority={priority} playPreview={previewActive} />
        </div>
        <span className="work-card-copy">
          <span className="work-card-label">
            <span className="work-card-title">{project.title}</span>
            {detail && <span className={`work-card-detail${project.year ? " work-card-date" : ""}`}>{detail}</span>}
          </span>
          {experience && <span className="work-card-role">{project.role}</span>}
          {featured && project.featuredResult && <span className="work-card-result">{project.featuredResult}</span>}
          <span className="work-card-description">{project.summary}</span>
          {featured && project.featuredCredit && <span className="work-card-credit">{project.featuredCredit}</span>}
          <span className="work-card-view">{experience ? "View experience" : "View project"} <span aria-hidden="true">→</span></span>
        </span>
      </button>
      {directLinks.length > 0 && <div className="work-card-links" aria-label={`${project.title} links`}>
        {directLinks.sort((a, b) => Number(b.href.startsWith("#")) - Number(a.href.startsWith("#")) || Number(a.label === "GitHub") - Number(b.label === "GitHub")).map(link =>
          <a key={link.label} href={link.href} target={link.href.startsWith("#") ? undefined : "_blank"}
            rel={link.href.startsWith("#") ? undefined : "noopener noreferrer"}>{link.label === "Full case study" ? "Case study" : link.label} <span aria-hidden="true">{link.href.startsWith("#") ? "→" : "↗"}</span></a>)}
      </div>}
    </article>
  );
}
