import { useEffect } from "react";
import "../styles/cursor-reveals.css";

// The selection gesture is decorative. Content, links and controls are
// available immediately, even if motion is interrupted or a photo fails.
const visitedScopes = new Set();
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function useCursorReveals(rootRef, ready, entranceDelay = 0) {
  useEffect(() => {
    const root = rootRef.current;
    const layer = root?.querySelector("[data-cursor-layer]");
    if (!ready || !layer) return;
    const scope = root.dataset.cursorScope;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (visitedScopes.has(scope) || preference.matches) return;

    let agent;
    let animations = [];
    const stop = () => {
      clearTimeout(timer);
      animations.forEach(animation => animation.cancel());
      animations = [];
      agent?.remove();
      agent = undefined;
    };

    const timer = window.setTimeout(() => {
      visitedScopes.add(scope);
      if (document.hidden || preference.matches || !Element.prototype.animate) return;
      const candidates = [...root.querySelectorAll('[data-cursor-reveal="image"]')];
      const rect = candidates.map(target => target.getBoundingClientRect())
        .find(bounds => bounds.width > 60 && bounds.height > 60 && bounds.top >= 0 &&
          bounds.left >= 0 && bounds.right <= window.innerWidth && bounds.bottom <= window.innerHeight);
      if (!rect) return;

      agent = document.createElement("div");
      agent.className = "portfolio-agent";
      agent.setAttribute("data-reveal-agent", "");
      agent.style.setProperty("--agent-color", "#875b3d");
      agent.style.setProperty("--agent-tint", "#875b3d12");
      agent.innerHTML = '<span class="portfolio-agent-frame"></span><span class="portfolio-agent-cursor"><svg viewBox="0 0 24 28"><path d="m3 2 17 13-8 1-4 8Z" fill="currentColor" stroke="#fffdf5" stroke-width="1.2" stroke-linejoin="round" /></svg></span>';
      layer.append(agent);

      const cursor = agent.querySelector(".portfolio-agent-cursor");
      const frame = agent.querySelector(".portfolio-agent-frame");
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.min(140, window.innerWidth * .24);
      const x = clamp(rect.left + Math.cos(angle) * distance, 8, window.innerWidth - 20);
      const y = clamp(rect.top + Math.sin(angle) * distance, 8, window.innerHeight - 24);
      const move = (left, top) => `translate3d(${left - 2}px,${top - 2}px,0)`;
      const curve = Math.min(24, distance * .2);
      Object.assign(frame.style, {
        left: `${rect.left}px`, top: `${rect.top}px`,
        width: `${rect.width}px`, height: `${rect.height}px`,
      });

      const approach = cursor.animate([
        { transform: move(x, y), opacity: 0, offset: 0 },
        { transform: move(x + (rect.left - x) * .65, y + (rect.top - y) * .65 - curve), opacity: 1, offset: .6 },
        { transform: move(rect.left, rect.top), opacity: 1, offset: 1 },
      ], { duration: 260, easing: "cubic-bezier(.2,.75,.25,1)", fill: "forwards" });
      animations.push(approach);
      approach.onfinish = () => {
        const drag = cursor.animate([
          { transform: move(rect.left, rect.top), opacity: 1 },
          { transform: move(rect.right, rect.bottom), opacity: 1 },
          { transform: move(rect.right + 5, rect.bottom + 5), opacity: 0 },
        ], { duration: 320, easing: "ease-out", fill: "forwards" });
        const selection = frame.animate([
          { transform: "scale(.01,.01)", opacity: .8, offset: 0 },
          { transform: "scale(1,1)", opacity: .8, offset: .75 },
          { transform: "scale(1,1)", opacity: 0, offset: 1 },
        ], { duration: 320, easing: "ease-out", fill: "forwards" });
        animations.push(drag, selection);
        drag.onfinish = stop;
      };
    }, Math.min(entranceDelay, 100));

    const interrupt = () => {
      visitedScopes.add(scope);
      stop();
    };
    const events = ["scroll", "resize", "pointerdown", "keydown"];
    events.forEach(event => window.addEventListener(event, interrupt, { passive: true, capture: true }));
    preference.addEventListener("change", interrupt);
    document.addEventListener("visibilitychange", interrupt);
    return () => {
      stop();
      events.forEach(event => window.removeEventListener(event, interrupt, true));
      preference.removeEventListener("change", interrupt);
      document.removeEventListener("visibilitychange", interrupt);
    };
  }, [rootRef, ready, entranceDelay]);
}
