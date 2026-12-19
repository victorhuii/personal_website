import { useState } from "react";
import { LISTENING_PREVIEW } from "../content/siteContent";
import "../styles/listening-plaque.css";

function Turntable({ track }) {
  return (
    <a className="listening-turntable" href={track.url} target="_blank" rel="noreferrer"
      aria-label={`Listen to ${track.title} by ${track.artist} on Spotify (opens in a new tab)`}>
      <div className="vinyl-platter" aria-hidden="true">
        <div className="vinyl-record">
          <div className="vinyl-label" key={track.title}>
            <img src={track.cover} alt="" width="60" height="60" />
          </div>
          <span className="vinyl-spindle" />
        </div>
      </div>
      <svg className="vinyl-hardware" viewBox="0 0 160 120" aria-hidden="true" fill="none">
        <circle cx="137" cy="23" r="10" fill="#d9d5cb" stroke="#b1aaa0" />
        <circle cx="137" cy="23" r="6.5" fill="#77736e" stroke="#aca8a1" />
        <g className="vinyl-tonearm">
          <path d="M137 23v37q0 8-6 13L111 89" stroke="#514e4a" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M137 23v37q0 8-6 13L111 89" stroke="#e2ddd5" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="105" y="85" width="14" height="7" rx="1.4" fill="#383632" transform="rotate(-39 112 88.5)" />
          <circle cx="137" cy="23" r="3" fill="#bcb7ae" />
        </g>
        <rect x="128" y="98" width="21" height="10" rx="2" fill="#dad5cc" stroke="#b6ada0" />
        <rect x="131" y="100.5" width="7" height="5" rx="1" fill="#827d74" />
        <circle cx="145" cy="103" r="1.45" fill="#875b3d" />
        <circle cx="12" cy="12" r="2" fill="#c5c0b6" stroke="#b4ada1" />
        <circle cx="12" cy="108" r="2" fill="#c5c0b6" stroke="#b4ada1" />
      </svg>
    </a>
  );
}

export default function ListeningPlaque() {
  const [period, setPeriod] = useState("week");
  const { track, artist } = LISTENING_PREVIEW[period];

  return (
    <section className="listening-plaque" aria-label="On repeat music preview"
      data-cursor-reveal="image" data-cursor-key="listening-plaque">
      <div className="listening-header">
        <h3>On repeat</h3>
        <div className="listening-period" role="group" aria-label="Listening period" data-period={period}>
          <span className="listening-period-pill" aria-hidden="true" />
          {Object.keys(LISTENING_PREVIEW).map(value => (
            <button key={value} type="button" aria-pressed={period === value} onClick={() => setPeriod(value)}>
              {value === "week" ? "Week" : "Month"}
            </button>
          ))}
        </div>
      </div>
      <div className="listening-track" aria-live="polite">
        <Turntable track={track} />
        <div className="listening-track-copy" key={period}>
          <span className="listening-label">Top song</span>
          <a className="listening-track-title" href={track.url} target="_blank" rel="noreferrer">{track.title}</a>
          <span className="listening-track-artist">{track.artist}</span>
          <a className="listening-open" href={track.url} target="_blank" rel="noreferrer">Spotify <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="listening-artist" aria-live="polite" key={period}>
        <a href={artist.url} target="_blank" rel="noreferrer" aria-label={`${artist.name} on Spotify`}>
          <img src={artist.image} alt="" width="38" height="38" loading="lazy" />
          <span><span className="listening-label">Top artist</span><strong>{artist.name}</strong></span>
          <span className="listening-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="listening-status">Sample listening data · Preview</p>
    </section>
  );
}
