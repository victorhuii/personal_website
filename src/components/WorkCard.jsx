import WorkCover from "./WorkCover";

export default function WorkCard({ project, index, onOpen, cursorReveal = false }) {
  const detail = project.template ? "Template" : project.year || project.category;
  return (
    <button type="button" className="work-card" data-cursor-reveal={cursorReveal ? "image" : undefined}
      data-cursor-key={cursorReveal ? project.id : undefined}
      style={{ "--work-stagger": `${index * 30}ms` }} onClick={event => onOpen(project, event.currentTarget)}
      aria-haspopup="dialog" aria-controls="work-project-dialog" aria-label={`Open ${project.title}`}>
      <div className="work-card-frame">
        <WorkCover project={project} />
      </div>
      <span className="work-card-label">
        <span className="work-card-title">{project.title}</span>
        {detail && <span className={`work-card-detail${project.year ? " work-card-date" : ""}`}>{detail}</span>}
      </span>
      <span className="work-card-description">{project.summary}</span>
    </button>
  );
}
