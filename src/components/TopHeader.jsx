import { useRef } from "react";
import { SITE } from "../content/siteContent";
import TypedTagline from "./TypedTagline";
import SlidingPillNavigation from "./SlidingPillNavigation";
import useCursorReveals from "../hooks/useCursorReveals";
import "../styles/compact-navigation.css";

export default function TopHeader({ page }) {
  const rootRef = useRef(null);
  useCursorReveals(rootRef, true, 100);
  return (
    <header className="site-heading gutter" ref={rootRef} data-cursor-root data-cursor-scope="site-header">
      <div className="site-heading-inner">
        <div className="compact-topbar">
          <a className="compact-mark identity-mark" href="#/" aria-label={`${SITE.name} — back to landing page`}>
            <span aria-hidden="true">v.</span>
          </a>
          <SlidingPillNavigation page={page} />
        </div>
        <div className="identity-copy">
          <p className="identity-name">{SITE.name}</p>
          <p><TypedTagline /></p>
        </div>
      </div>
      <div className="portfolio-agents" data-cursor-layer aria-hidden="true" />
    </header>
  );
}
