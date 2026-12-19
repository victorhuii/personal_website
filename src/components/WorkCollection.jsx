import { useCallback, useEffect, useRef, useState } from "react";
import WorkCard from "./WorkCard";
import WorkProjectDialog from "./WorkProjectDialog";
import useCursorReveals from "../hooks/useCursorReveals";
import "../styles/work.css";

export default function WorkCollection({ scope, groups }) {
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [visiblePreview, setVisiblePreview] = useState(null);
  const [pointedPreview, setPointedPreview] = useState(null);
  const [previewsPaused, setPreviewsPaused] = useState(false);
  const activePreview = previewsPaused || selected ? null : pointedPreview || visiblePreview;

  useEffect(() => {
    if (scope !== "work") return;
    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.set(entry.target, entry.intersectionRatio);
        else visible.delete(entry.target);
      }
      const mostVisible = [...visible].sort((a, b) => b[1] - a[1])[0]?.[0];
      setVisiblePreview(mostVisible?.dataset.previewId ?? null);
    }, { threshold: [0, .15, .4, .7, 1] });
    rootRef.current.querySelectorAll("[data-preview-id]").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [scope]);
  const close = useCallback(() => setSelected(null), []);
  const projects = groups.flatMap(group => group.projects);

  useCursorReveals(rootRef, true, 100);

  const open = (project, trigger) => {
    triggerRef.current = trigger;
    setSelected(project);
  };

  return <>
    <main id="main-content" tabIndex={-1} className={scope === "projects" ? "work-main projects-main gutter" : "work-main gutter"} ref={rootRef} data-cursor-root data-cursor-scope={scope}>
      <div className="work-container">
        <h1 className="visually-hidden">{scope === "projects" ? "Projects" : "Work"}</h1>
        {scope === "work" && <div className="work-preview-toolbar">
          <button type="button" onClick={() => setPreviewsPaused(value => !value)}>{previewsPaused ? "Play company previews" : "Pause company previews"}</button>
        </div>}
        {groups.map(({ id, title, projects: cards }) => <section className="work-group" key={id} aria-labelledby={`${scope}-${id}`}>
          {scope === "projects" && id === groups[1]?.id && <nav className="project-category-nav" aria-label="Project categories">
            {groups.filter(group => group.id !== "featured").map(group => <button type="button" key={group.id}
              onClick={() => document.getElementById(`${scope}-${group.id}`)?.scrollIntoView({ block: "start" })}>{group.title}</button>)}
          </nav>}
          <h2 id={`${scope}-${id}`} className="work-group-title">{title}</h2>
          <div className={`work-grid${id === "featured" ? " work-grid--featured" : scope === "projects" ? " work-grid--catalog" : ""}`}>
            {cards.map((project, index) => <WorkCard key={project.id} project={project} onOpen={open} cursorReveal
              featured={id === "featured"} priority={id === "featured" && index === 0}
              previewActive={activePreview === project.id} onPreview={setPointedPreview} />)}
          </div>
        </section>)}
      </div>
      <div className="portfolio-agents" data-cursor-layer aria-hidden="true" />
    </main>
    {selected && <WorkProjectDialog project={selected} projects={projects} triggerRef={triggerRef} onSelect={setSelected} onClosed={close} />}
  </>;
}
