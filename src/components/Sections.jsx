import { useRef, useState } from "react";
import { SITE, EXPERIENCE, TECHNICAL_SKILLS, COMMUNITIES, QUOTES, SHELF_COLLECTIONS } from "../content/siteContent";
import Reveal from "./Reveal";
import ShelfCollection from "./Shelf";
import InstagramIcon from "./InstagramIcon";
import CommunityPhotoDialog from "./CommunityPhotoDialog";
import useContentTransition from "../hooks/useContentTransition";
import useDisclosureMotion from "../hooks/useDisclosureMotion";
import "../styles/experience.css";
import "../styles/community.css";
import "../styles/philosophy.css";

export { default as AboutSection } from "./AboutSection";

export function ExperienceSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabs = useRef([]);
  const detailRef = useRef(null);
  const transitionDetails = useContentTransition(detailRef);
  const selected = EXPERIENCE[selectedIndex];
  const selectExperience = index => {
    if (index !== selectedIndex) transitionDetails(() => setSelectedIndex(index));
  };

  const handleTabKeyDown = (event, index) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % EXPERIENCE.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + EXPERIENCE.length) % EXPERIENCE.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = EXPERIENCE.length - 1;
    else return;
    event.preventDefault();
    selectExperience(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="experience" className="experience-section">
      <div className="experience-block">
        <div className="experience-intro">
          <h2 className="h2">Experience</h2>
        </div>
        <div className="experience-layout">
          <div className="experience-tabs" role="tablist" aria-label="Experience" data-cursor-reveal="text">
            {EXPERIENCE.map((exp, index) => (
              <button
                key={exp.company}
                ref={node => { tabs.current[index] = node; }}
                type="button"
                role="tab"
                id={`experience-tab-${index}`}
                aria-controls="experience-detail"
                aria-selected={index === selectedIndex}
                tabIndex={index === selectedIndex ? 0 : -1}
                className={`experience-tab${index === selectedIndex ? " is-selected" : ""}`}
                onClick={() => selectExperience(index)}
                onKeyDown={event => handleTabKeyDown(event, index)}
              >
                <span className="experience-tab-top"><strong>{exp.role}</strong><small>{exp.period.split("–")[0].trim()}</small></span>
                <span className="experience-tab-company">{exp.company}</span>
              </button>
            ))}
          </div>
          <div
            id="experience-detail"
            className="experience-detail"
            role="tabpanel"
            data-cursor-reveal="text"
            aria-labelledby={`experience-tab-${selectedIndex}`}
            tabIndex={0}
          >
            <div className="experience-detail-content" ref={detailRef} key={selected.company}>
              <div className="experience-detail-heading">
                <div>
                  <h3>{selected.role}</h3>
                  <p className="experience-detail-meta"><span>{selected.company}</span><span>{selected.period}</span><span>{selected.location}</span></p>
                </div>
                <span className="experience-detail-logo" style={{ background: selected.logoBackground }}>
                  <img src={selected.logo} alt="" loading="lazy" />
                </span>
              </div>
              <p className="experience-detail-summary">{selected.summary}</p>
              <div className="experience-detail-body">
                <h4>Responsibilities</h4>
                <ul key={`work-${selected.company}`} className="experience-bullet-list">
                  {selected.highlights.map((highlight, index) => <li key={highlight} style={{ "--row-index": index }}>{highlight}</li>)}
                </ul>
              </div>
              <div className="experience-detail-skills">
                <h4>Skills &amp; tools</h4>
                <div className="experience-detail-tools" aria-label="Skills and tools">
                  {selected.tools.map((tool, index) => <span key={tool} style={{ "--row-index": index }}>{tool}</span>)}
                </div>
              </div>
              <div className="experience-detail-achievements">
                <h4>Key achievements</h4>
                <ul key={`achievements-${selected.company}`} className="experience-achievement-list">
                  {selected.achievements.map((achievement, index) => <li key={achievement} style={{ "--row-index": index }}>{achievement}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="experience-skills" data-cursor-reveal="text">
        <h3>Technical skills</h3>
        <dl>
          {TECHNICAL_SKILLS.map(({ category, items }) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function PolaroidCard({ photo, index, onOpen }) {
  return (
    <div data-cursor-reveal="image" data-cursor-key={`community-photo-${photo.id}`} className="polaroid-card" style={{ "--tilt": `${[-2, 2, 0, -5][index % 4]}deg` }}>
      <figure className="polaroid-content">
        <div className="polaroid-photo" style={photo.ratio ? { aspectRatio: photo.ratio, height: "auto" } : undefined}>
          <div className="polaroid-image">
            {photo.src ? <img src={photo.thumbnail || photo.src} alt={photo.caption} loading="lazy" decoding="async" style={{ objectPosition: photo.position || "center", objectFit: photo.fit || "cover", transform: photo.zoom ? `scale(${photo.zoom})` : undefined, transformOrigin: photo.zoomOrigin }} /> :
              <div className="polaroid-placeholder" aria-label="Photo placeholder"><span>✳</span><small>Photo coming soon</small></div>}
          </div>
          {photo.src && <button type="button" className="polaroid-open" aria-label={`View full image: ${photo.caption}`} onClick={event => onOpen(photo, event.currentTarget)} />}
        </div>
        <figcaption className="polaroid-caption">{photo.caption}</figcaption>
      </figure>
    </div>
  );
}

const COMMUNITY_PAGE_SIZE = 4;

function CommunityStory({ community }) {
  const [page, setPage] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const photosRef = useRef(null);
  const transitionPhotos = useContentTransition(photosRef);
  const pageCount = Math.ceil(community.photos.length / COMMUNITY_PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(0, pageCount - 1));
  const firstPhoto = currentPage * COMMUNITY_PAGE_SIZE;
  const photos = community.photos.slice(firstPhoto, firstPhoto + COMMUNITY_PAGE_SIZE);
  const galleryId = `community-gallery-${community.id}`;

  return (
    <article className="community-story" id={`community-${community.id}`}>
      <div className="community-story-heading" data-cursor-reveal="text">
        <div className="community-story-identity">
          <span className="community-story-logo" aria-hidden="true">{community.logo ? <img src={community.logo} alt="" width="66" height="66" loading="lazy" /> : community.mark}</span>
          <h3>{community.name}</h3>
          <span className="community-social-links">
          {community.websiteUrl && <a className="community-instagram community-website" href={community.websiteUrl} target="_blank" rel="noopener noreferrer"
            aria-label={`${community.name} website (opens in a new tab)`}>
            <svg viewBox="2 2 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></svg>
          </a>}
          <a className="community-instagram" href={community.instagramUrl} target="_blank" rel="noopener noreferrer"
            aria-label={`${community.name} on Instagram (opens in a new tab)`}>
            <InstagramIcon />
          </a>
          </span>
        </div>
        <p>{community.description}</p>
      </div>
      <div ref={photosRef} id={galleryId} className="community-polaroids" role="group" aria-label={`${community.name} photos`}>{photos.map((photo, index) =>
        <PolaroidCard key={photo.id} photo={photo} index={index} onOpen={(photo, trigger) => setSelectedPhoto({ photo, trigger })} />)}</div>
      {selectedPhoto && <CommunityPhotoDialog photo={selectedPhoto.photo} trigger={selectedPhoto.trigger} onClose={() => setSelectedPhoto(null)} />}
      {pageCount > 1 && <div className="community-gallery-controls">
        <span className="community-gallery-status" role="status" aria-atomic="true">
          {photos.length ? `Photos ${firstPhoto + 1}–${firstPhoto + photos.length} of ${community.photos.length}` : "No photos yet"}
        </span>
        {[-1, 1].map(direction => <button key={direction} type="button" className="community-gallery-next"
          aria-label={`${direction < 0 ? "Previous" : "Next"} photos for ${community.name}`} aria-controls={galleryId}
          disabled={direction < 0 ? currentPage === 0 : currentPage >= pageCount - 1}
          onClick={() => transitionPhotos(() => setPage(currentPage + direction))}>
          <span aria-hidden="true">{direction < 0 ? "<" : ">"}</span>
        </button>)}
      </div>}
    </article>
  );
}

export function CommunitiesSection({ archiveOpen, onArchiveChange }) {
  const archiveRef = useRef(null);
  const archiveBodyRef = useRef(null);
  const toggleArchive = useDisclosureMotion(archiveRef, archiveBodyRef, archiveOpen, onArchiveChange);
  return (
    <section id="community" className="communities-section">
      <h2 className="h2" data-cursor-reveal="text">My Communities</h2>
      <p className="section-sub" data-cursor-reveal="text">{SITE.communitiesSubtitle}</p>
      <div className="community-stories">
        {COMMUNITIES.filter(community => !community.past).map(community => <CommunityStory community={community} key={community.id} />)}
        <details ref={archiveRef} className="community-archive" id="past-clubs" open={archiveOpen}>
          <summary onClick={toggleArchive} data-cursor-reveal="text" data-cursor-key="past-clubs-toggle" aria-controls="past-club-stories" aria-expanded={archiveOpen}>
            Past clubs
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
          </summary>
          <div id="past-club-stories" ref={archiveBodyRef}>
            {COMMUNITIES.filter(community => community.past).map(community => <CommunityStory community={community} key={community.id} />)}
          </div>
        </details>
      </div>
    </section>
  );
}

export function PhilosophySection() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title"><Reveal>
      <h2 id="philosophy-title" className="h2" data-cursor-reveal="text">Notes to live by.</h2>
      <div className="philosophy-notes">
        {QUOTES.map(quote => <article data-cursor-reveal="text" className="philosophy-note" key={quote.id}>
          <blockquote>{quote.text}</blockquote>
        </article>)}
      </div>
    </Reveal></section>
  );
}

export function ShelfSection() {
  return (
    <section id="shelf"><Reveal>
      <h2 className="h2" data-cursor-reveal="text">Shelf</h2>
      <div className="shelf-collections">
        {SHELF_COLLECTIONS.map(collection => <ShelfCollection key={collection.id} collection={collection} />)}
      </div>
    </Reveal></section>
  );
}
