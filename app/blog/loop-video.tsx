"use client";

import { useEffect, useRef, useState } from "react";

// A short screen recording that plays like a GIF (muted, looping). It waits for a reader who prefers less motion:
// for them it starts paused on its first frame, and the button plays it.
export function LoopVideo({ src, poster, width, height, label }: { src: string; poster: string; width: number; height: number; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) v.play().catch(() => setPlaying(false));
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  }

  return (
    <div className="relative">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={!playing}
        className="absolute right-3 bottom-3 flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-navy/85 px-3 text-xs font-medium text-ink backdrop-blur hover:border-accent"
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}
        </svg>
        {playing ? "Pause" : "Play"}
        <span className="sr-only"> the animation</span>
      </button>
    </div>
  );
}
