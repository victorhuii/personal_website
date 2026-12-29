import { useLayoutEffect, useRef } from "react";
import { TOP_PAGES } from "../content/siteContent";
import { motionSettings } from "../utils/motion";
import "../styles/sliding-pill-navigation.css";

export default function SlidingPillNavigation({ page }) {
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const moveRef = useRef(() => {});

  useLayoutEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation;
    let positioned = false;
    let disposed = false;
    let hoveredLink = null;
    let gapProgress = 0;
    let destination = null;

    const position = (transition) => {
      const selected = hoveredLink || nav.querySelector('a[aria-current="page"]');
      if (!selected) { animation?.cancel(); delete nav.dataset.pillReady; positioned = false; return; }

      const to = {
        x: selected.offsetLeft, y: selected.offsetTop,
        width: selected.offsetWidth, height: selected.offsetHeight,
      };
      if (gapProgress) {
        const next = selected.nextElementSibling;
        to.x += (next.offsetLeft - to.x) * gapProgress;
        to.width += (next.offsetWidth - to.width) * gapProgress;
      }
      if (transition && destination && Object.keys(to).every(key => to[key] === destination[key])) return;
      destination = to;

      // Capture the visible position before cancelling a move so rapid clicks
      // continue from the middle of the slide rather than the previous endpoint.
      const navBounds = nav.getBoundingClientRect();
      const pillBounds = pill.getBoundingClientRect();
      const from = {
        x: pillBounds.left - navBounds.left + nav.scrollLeft,
        y: pillBounds.top - navBounds.top + nav.scrollTop,
        width: pillBounds.width, height: pillBounds.height,
      };
      animation?.cancel();
      Object.assign(pill.style, {
        transform: `translate(${to.x}px, ${to.y}px)`,
        width: `${to.width}px`, height: `${to.height}px`,
      });
      nav.dataset.pillReady = "true";
      const distance = Math.max(Math.hypot(to.x - from.x, to.y - from.y), Math.abs(to.width - from.width), Math.abs(to.height - from.height));
      if (positioned && transition && !media.matches && distance > .5) {
        // The leading edge pulls ahead while the trailing edge clings to the
        // previous tab. Limit the stretch when skipping across several tabs.
        const pull = Math.min(42, Math.abs(to.x - from.x) * .4);
        const frames = Array.from({ length: 13 }, (_, index) => {
          const progress = index / 12;
          const stretch = 4 * progress * (1 - progress) * pull;
          const x = from.x + (to.x - from.x) * progress - stretch / 2;
          const width = from.width + (to.width - from.width) * progress + stretch;
          const height = from.height + (to.height - from.height) * progress;
          const y = from.y + (to.y - from.y) * progress;
          return {
            transform: `translate(${x}px, ${y}px) scale(${width / to.width}, ${height / to.height})`,
          };
        });
        const timing = motionSettings();
        animation = pill.animate(frames, {
          duration: timing.move,
          easing: transition === "hover" ? timing.out : timing.inOut,
        });
      }
      positioned = true;
    };

    const hoverLink = event => {
      if (event.pointerType !== "mouse") return;
      let link = event.target.closest("a");
      let progress = 0;
      // Stay attached to each tab, but follow the pointer through the gap.
      if (!link && !media.matches) {
        for (const left of nav.querySelectorAll("a")) {
          const right = left.nextElementSibling;
          if (!right || right.offsetTop !== left.offsetTop) continue;
          const start = left.getBoundingClientRect().right;
          const end = right.getBoundingClientRect().left;
          if (event.clientX <= start || event.clientX >= end) continue;
          link = left;
          progress = (event.clientX - start) / (end - start);
          break;
        }
      }
      if (!link || (link === hoveredLink && progress === gapProgress)) return;
      hoveredLink = link;
      gapProgress = progress;
      position("hover");
    };
    const resetHover = () => {
      if (!hoveredLink) return;
      hoveredLink = null;
      gapProgress = 0;
      position("hover");
    };
    const clearTouchHover = event => {
      if (event.pointerType !== "mouse") resetHover();
    };

    nav.addEventListener("pointermove", hoverLink);
    nav.addEventListener("pointerleave", resetHover);
    nav.addEventListener("pointercancel", resetHover);
    nav.addEventListener("pointerdown", clearTouchHover);
    moveRef.current = position;
    position();
    const resize = new ResizeObserver(() => position());
    resize.observe(nav);
    nav.querySelectorAll("a").forEach(link => resize.observe(link));
    const preferenceChanged = () => position();
    media.addEventListener("change", preferenceChanged);
    document.fonts.ready.then(() => { if (!disposed) position(); });

    return () => {
      disposed = true;
      nav.removeEventListener("pointermove", hoverLink);
      nav.removeEventListener("pointerleave", resetHover);
      nav.removeEventListener("pointercancel", resetHover);
      nav.removeEventListener("pointerdown", clearTouchHover);
      resize.disconnect();
      media.removeEventListener("change", preferenceChanged);
      animation?.cancel();
      moveRef.current = () => {};
    };
  }, []);

  useLayoutEffect(() => { moveRef.current("route"); }, [page]);

  return <nav ref={navRef} className="compact-nav top-links top-links--sliding" aria-label="Main navigation"
    data-cursor-reveal="text" data-cursor-key="main-navigation">
    <span ref={pillRef} className="navigation-sliding-pill" aria-hidden="true" />
    {TOP_PAGES.map(label => {
      const route = label.toLowerCase();
      return <a key={route} href={`#/${route}`} className={page === route ? "active" : ""}
        aria-current={page === route ? "page" : undefined}>{label === "Portfolio" ? "PHOTOGRAPHY" : label.toUpperCase()}</a>;
    })}
  </nav>;
}
