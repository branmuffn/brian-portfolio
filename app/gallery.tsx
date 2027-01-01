"use client";

import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";
import type { Clip, Shot } from "./content";
import { PanelOpen, pinched } from "./clickable-card";
import { posterFor, warm, warmPoster } from "./warm";
import { ZoomImage } from "./zoom-image";
import { Glyph } from "./glyph";

type Props = {
  shots: Shot[];
  label: string; // the project's name, so each carousel and its arrows have their own name (a11y X-e, 2026-12-08)
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
  plain?: boolean; // project cards: no zoom (a click on the image opens the panel), smaller arrows
  captions?: boolean; // project panels: show each screenshot's caption under it
  clip?: Clip; // project panels: a short video tour, opened with the "Screenshots | Video tour" switch above the viewer
};

// The video tour (Brian picked B3, 2026-12-16): a still picture with one big play button until it's played, then the
// browser's own controls (pause, full screen). Loads nothing until played (preload none). Opened from the switch, it plays.
function ClipView({ clip, label, autoplay }: { clip: Clip; label: string; autoplay: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const [clicked, setClicked] = useState(false);
  const started = clicked || autoplay;
  const play = () => {
    setClicked(true);
    v.current?.play().catch(() => {});
  };
  useEffect(() => {
    if (autoplay) v.current?.play().catch(() => {}); // if the browser refuses, the poster and its play button stay
  }, [autoplay]);
  return (
    <div className="relative">
      <video
        ref={v}
        src={clip.src}
        poster={posterFor(clip.poster)}
        controls={started}
        playsInline
        preload="none"
        width={1280}
        height={896}
        aria-label={`${label}: video tour, ${clip.seconds} seconds`}
        className="block aspect-[16/10] w-full rounded-md border border-line bg-navy-raised object-contain"
      />
      {!started && (
        <button
          type="button"
          onClick={play}
          className="group/play absolute inset-0 grid place-items-center rounded-md bg-navy/35 transition-colors hover:bg-navy/20"
          aria-label={`Play the video tour: ${label} (${clip.seconds} seconds)`}
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-2xl text-navy shadow-xl ring-4 ring-navy/40 transition group-hover/play:scale-105 max-sm:h-11 max-sm:w-11 max-sm:text-lg">
            <Glyph name="play" className="fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

// "Screenshots · 3 | ▶ Video tour" (no length on the button, Brian 12-20): centered on phones, left-aligned with the panel's text on computers.
function ViewSwitch({ n, video, set }: { n: number; video: boolean; set: (v: boolean) => void }) {
  return (
    <div className="mb-2.5 flex max-sm:justify-center" role="group" aria-label="Screenshots or video tour">
      <div className="inline-flex rounded-full bg-navy p-1 text-sm font-semibold ring-1 ring-line">
        {[false, true].map((v) => (
          <button
            key={String(v)}
            type="button"
            // aria-current, not aria-pressed: the panel reads aria-pressed="true" as "a screenshot is zoomed" (Esc, swipe down)
            aria-current={video === v}
            onClick={() => set(v)}
            // after: a taller tap area (44px) than the pill you see
            className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 ${video === v ? "bg-accent text-navy" : "text-muted hover:text-ink"}`}
          >
            {v ? (
              <>
                <Glyph name="play" className="fill-current" /> Video tour
              </>
            ) : (
              `Screenshots · ${n}`
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// A card screenshot without zoom.
function Plain({ src, alt, width, height, sizes, first }: Shot & { sizes: string; first: boolean }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-navy-raised">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        data-first={first || undefined}
        className="absolute inset-0 h-full w-full object-contain transition-transform duration-300 ease-out motion-safe:group-hover/card:scale-[1.02]"
      />
    </div>
  );
}

// A few screenshots with arrows, dots and swipe, like a product or Instagram carousel.
// Each one still zooms in place (see ZoomImage). One screenshot = no arrows.
export function Gallery({ shots, label, sizes, className = "", style, plain = false, captions = false, clip }: Props) {
  const [i, setI] = useState(0);
  const [video, setVideo] = useState(false); // the video tour is showing instead of the screenshots
  const touch = useRef<{ x: number; y: number } | null>(null);
  const keyed = useRef(false); // an arrow key was pressed on the picture itself
  const n = shots.length;
  const Shot = plain ? Plain : ZoomImage;
  // An open panel fetches the next screenshot (and the video's still picture) as soon as the current one is here, so an
  // arrow or a swipe shows it at once.
  const view = useRef<HTMLDivElement>(null);
  const opened = useContext(PanelOpen);
  const next = shots[(i + 1) % n];
  useEffect(() => {
    if (!opened) return;
    const now = view.current?.querySelector("img");
    const ahead = () => {
      if (n > 1) warm(next, sizes);
      if (clip) warmPoster(clip.poster);
    };
    if (!now || now.complete) return ahead();
    now.addEventListener("load", ahead, { once: true });
    return () => now.removeEventListener("load", ahead);
  }, [opened, next, sizes, clip, n]);
  // Each screenshot is its own button, so the one with the keyboard's focus is gone once an arrow key changes it: the new one
  // takes the focus, and the next arrow key works too.
  useEffect(() => {
    if (!keyed.current) return;
    keyed.current = false;
    view.current?.querySelector<HTMLElement>("[aria-pressed]")?.focus({ preventScroll: true });
  }, [i]);
  const cur = video && clip ? { title: "Video tour", caption: clip.caption } : shots[i];
  const caption = captions && cur.caption && (
    // min-h: room for two lines, so switching pictures doesn't make the panel jump
    <p className="mt-3 min-h-[3.4em] text-lg leading-snug max-sm:mt-1.5 max-sm:min-h-0 max-sm:text-base">
      {cur.title && <span className="font-semibold text-ink">{cur.title}. </span>}
      {cur.caption}
    </p>
  );
  const tabs = clip && captions && <ViewSwitch n={n} video={video} set={setVideo} />;
  if (video && clip)
    return (
      <div className={className} style={style}>
        {tabs}
        <ClipView clip={clip} label={label} autoplay />
        {caption}
      </div>
    );
  if (n === 1)
    return (
      <div ref={view} className={className} style={style}>
        {tabs}
        <Shot {...shots[0]} sizes={sizes} first />
        {caption}
      </div>
    );

  const go = (d: number) => {
    setI((x) => (x + d + n) % n);
    if (plain) warm(shots[(i + 2 * d + 2 * n) % n], sizes); // cards: the one after it, ready for the next tap
  };
  const zoomedIn = (t: EventTarget) => Boolean((t as HTMLElement).closest('[aria-pressed="true"]'));
  const arrow =
    `absolute top-1/2 z-10 grid ${plain ? "h-9 w-9 text-xl" : "h-11 w-11 text-2xl max-sm:h-9 max-sm:w-9 max-sm:text-xl after:absolute after:-inset-1"} -translate-y-1/2 place-items-center rounded-full bg-navy/85 leading-none text-ink shadow-lg ring-1 ring-white/25 transition hover:bg-navy hover:text-accent ${plain ? "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:opacity-100 focus-visible:opacity-100" : ""}`;

  // Cards: the dots sit on the picture in a small dark pill, so the card needs no row for them (F3, Brian picked it 2026-12-24).
  // They are small to hit there; the arrows do the same.
  const dots = (
    <div
      className={
        plain
          ? "absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 rounded-full bg-navy/85 px-1"
          : `flex ${captions ? "justify-start max-sm:hidden" : "justify-center"} mt-1 max-sm:mt-0`
      }
    >
      {shots.map((s, k) => (
        <button
          key={s.src}
          type="button"
          onClick={() => setI(k)}
          aria-label={`Screenshot ${k + 1} of ${n}`}
          aria-current={k === i}
          tabIndex={-1}
          className={`grid place-items-center ${plain ? "h-6 min-w-4 px-1" : "h-8 w-8"}`}
        >
          <span
            className={`block rounded-full transition-all ${plain ? "h-1.5" : "h-2"} ${k === i ? `${plain ? "w-4" : "w-5"} bg-accent` : `${plain ? "w-1.5 bg-ink/60" : "w-2 bg-muted/60"} hover:bg-ink`}`}
          />
        </button>
      ))}
    </div>
  );

  return (
    <div ref={view} className={className} style={style} role="group" aria-roledescription="carousel" aria-label={`${label} screenshots`}>
      {tabs}
      <div
        className="group/gal relative"
        onPointerEnter={(e) => plain && e.pointerType === "mouse" && warm(next, sizes)}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          keyed.current = (e.target as HTMLElement).hasAttribute("aria-pressed");
          go(e.key === "ArrowLeft" ? -1 : 1);
        }}
        onTouchStart={(e) => {
          // One finger only: two are making the page bigger, not swiping.
          const one = e.touches.length === 1 && !zoomedIn(e.target) && !pinched();
          touch.current = one ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
        }}
        onTouchEnd={(e) => {
          const s = touch.current;
          touch.current = null;
          if (!s) return;
          const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
        }}
      >
        <Shot key={shots[i].src} {...shots[i]} sizes={sizes} first={i === 0} />
        <button type="button" onClick={() => go(-1)} className={`${arrow} left-2`} aria-label={`Previous screenshot: ${label}`}>
          <Glyph name="left" />
        </button>
        <button type="button" onClick={() => go(1)} className={`${arrow} right-2`} aria-label={`Next screenshot: ${label}`}>
          <Glyph name="right" />
        </button>
        <span
          className={`pointer-events-none absolute right-2 top-2 rounded bg-navy/85 px-2 py-1 font-mono text-xs text-ink ${plain ? "sr-only" : ""}`}
          aria-live="polite"
        >
          {i + 1} / {n}
        </span>
        {plain && dots}
      </div>
      {caption}
      {!plain && dots}
    </div>
  );
}
