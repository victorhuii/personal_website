import { useEffect, useRef, useState } from "react";

// Static poster by default. Only the collection's active preview mounts a
// video, and it pauses whenever it is offscreen or the document is hidden.
function ActivePreview({ cover }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    let visible = false;
    const update = () => {
      if (visible && !document.hidden) element.play().catch(() => {});
      else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: .05 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      element.pause();
    };
  }, [cover.video]);

  if (failed) return null;
  return <video ref={video}
    className={`work-banner-native${playing ? " is-playing" : ""}`}
    src={cover.video} poster={cover.poster} muted loop playsInline
    controls={false} disablePictureInPicture preload="metadata" tabIndex={-1}
    onPlaying={() => setPlaying(true)} onError={() => setFailed(true)} />;
}

export default function WorkBannerVideo({ cover, reduced, active, priority }) {
  return <div className="work-banner" aria-hidden="true">
    {cover.poster && <img className="work-banner-poster" src={cover.poster} alt="" loading={priority ? "eager" : "lazy"} decoding="async" />}
    {!reduced && active && <ActivePreview cover={cover} />}
  </div>;
}
