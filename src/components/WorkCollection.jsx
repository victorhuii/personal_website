import { useCallback, useRef, useState } from "react";
import WorkCard from "./WorkCard";
import WorkProjectDialog from "./WorkProjectDialog";
import useCursorReveals from "../hooks/useCursorReveals";
import "../styles/work.css";

export default function WorkCollection({ scope, groups }) {
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);
  const projects = groups.flatMap(group => group.projects);

  useCursorReveals(rootRef, true, 100);

  const open = (project, trigger) => {
    triggerRef.current = trigger;
    setSelected(project);
  };

  return <>
    <main className={scope === "projects" ? "work-main projects-main gutter" : "work-main gutter"} ref={rootRef} data-cursor-root data-cursor-scope={scope}>
      <div className="work-container">
        {groups.map(({ id, title, projects: cards }) => <section className="work-group" key={id} aria-labelledby={`${scope}-${id}`}>
          <h2 id={`${scope}-${id}`} className="work-group-title">{title}</h2>
          <div className={`work-grid${id === "featured" ? " work-grid--featured" : ""}`}>
            {cards.map((project, index) => <WorkCard key={project.id} project={project} index={index} onOpen={open} cursorReveal />)}
          </div>
        </section>)}
      </div>
      <div className="portfolio-agents" data-cursor-layer aria-hidden="true" />
    </main>
    {selected && <WorkProjectDialog project={selected} projects={projects} triggerRef={triggerRef} onSelect={setSelected} onClosed={close} />}
  </>;
}
