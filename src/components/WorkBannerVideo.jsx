import { useEffect, useRef, useState } from "react";

// Silent, locally hosted clips avoid third-party player UI and caption overlays.
// Posters are actual frames from each clip, so loading never shows a title card.
export default function WorkBannerVideo({ cover, reduced }) {
  const container = useRef(null);
  const video = useRef(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setNear(true);
    }, { threshold: 0.05 });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const updatePlayback = () => {
      if (visible && !document.hidden && !reduced) {
        element.muted = true;
        element.play().catch(() => {});
      } else element.pause();
    };
    updatePlayback();
    document.addEventListener("visibilitychange", updatePlayback);
    return () => document.removeEventListener("visibilitychange", updatePlayback);
  }, [near, visible, reduced, cover.video]);

  return <div ref={container} className="work-banner" aria-hidden="true">
    {cover.poster && <img className="work-banner-poster" src={cover.poster} alt="" loading="lazy" decoding="async" />}
    {!reduced && near && !failed && <video ref={video}
      className={`work-banner-native${playing ? " is-playing" : ""}`}
      src={cover.video} poster={cover.poster} autoPlay muted loop playsInline
      controls={false} disablePictureInPicture preload="metadata" tabIndex={-1}
      onPlaying={() => {
        setPlaying(true);
        if (!visible || document.hidden) video.current?.pause();
      }}
      onError={() => { setFailed(true); setPlaying(false); }} />}
  </div>;
}
