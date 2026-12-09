"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface Chapter {
  label: string;
  timeLabel: string;
  seconds: number;
}

const CHAPTERS: Chapter[] = [
  { label: "Consent & Intake", timeLabel: "0:00", seconds: 0 },
  { label: "AI Voice Interview", timeLabel: "0:20", seconds: 20 },
  { label: "Document Scan", timeLabel: "0:48", seconds: 48 },
  { label: "Doctor H&P & Queue", timeLabel: "0:59", seconds: 59 },
];

export function DemoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const playFromOverlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    void video.play().catch(() => {
      // Allow native controls fallback if browser blocks programmatic playback
    });
  };

  const seekToChapter = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    setCurrentTime(seconds);
    setHasStarted(true);
    void video.play().catch(() => {});
  };

  const activeChapterIdx = CHAPTERS.reduce((bestIdx, chapter, idx) => {
    return currentTime >= chapter.seconds ? idx : bestIdx;
  }, 0);

  return (
    <section id="demo" className="demo-section">
      <div className="page-container">
        <div className="demo-header">
          <p className="eyebrow">75-Second Walkthrough</p>
          <h2 className="section-h2 demo-h2">See ClinIQ in action.</h2>
          <p className="demo-subcopy">
            Patient consent, multilingual voice history, prescription OCR, and
            a doctor-ready H&amp;P report — captured end-to-end on Android.
          </p>
        </div>

        <div className="demo-frame-wrap">
          <div className="demo-glow" aria-hidden="true" />
          <div className="demo-video-shell">
            <video
              ref={videoRef}
              src="/cliniq-demo.mp4"
              poster="/cliniq-demo-poster.jpg"
              controls={hasStarted}
              playsInline
              preload="metadata"
              aria-label="ClinIQ 75-second end-to-end product walkthrough video"
              onPlay={() => setHasStarted(true)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              className="demo-video-el"
            />

            {!hasStarted && (
              <button
                type="button"
                onClick={playFromOverlay}
                className="demo-play-overlay"
                aria-label="Play 75-second ClinIQ product demo video"
              >
                <span className="demo-play-disc">
                  <Play size={26} fill="currentColor" strokeWidth={2} style={{ marginLeft: 3 }} aria-hidden="true" />
                </span>
                <span className="demo-play-label">Watch Demo (1:15)</span>
              </button>
            )}
          </div>
        </div>

        <div className="demo-chapters" role="group" aria-label="Demo video chapters">
          {CHAPTERS.map((chapter, idx) => {
            const isActive = hasStarted && idx === activeChapterIdx;
            return (
              <button
                key={chapter.timeLabel}
                type="button"
                onClick={() => seekToChapter(chapter.seconds)}
                className={`demo-chapter-pill${isActive ? " is-active" : ""}`}
              >
                <span className="demo-chapter-time">{chapter.timeLabel}</span>
                <span>{chapter.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DemoSection;
