"use client";

import { useEffect, useId, useState } from "react";
import type { TimelineItem as Entry } from "./content";
import { Glyph } from "./glyph";
import { keepDots } from "./keep-dots";

// The desktop sidebar's ticks and the phone outline call this when they jump to a job, so its details open
// (Brian, 2026-11-15: jumping to a job opens it; a project stays a card). Ids that aren't jobs are ignored.
const OPEN = "timeline-open";
export function openTimelineEntry(id: string) {
  window.dispatchEvent(new CustomEvent(OPEN, { detail: id }));
}

// One job or school on the Experience timeline (Brian, 2026-11-14): date, organization and title show; the bullets fold
// behind a chevron on phones (click or tap the entry or the chevron to open). Laptops (lg, 1024 px and up) start open
// (Brian, 2026-12-16, second look: the bullets hold the strongest proof). open = null means "not touched yet": CSS decides.
export function TimelineItem({ t, anchor }: { t: Entry; anchor?: string }) {
  const [touched, setOpen] = useState<boolean | null>(null);
  const [laptop, setLaptop] = useState(false);
  const id = useId();
  const points = t.points ?? [];
  const open = touched ?? laptop;
  const toggle = () => setOpen(!open);
  const onEntry = () => {
    if (!window.getSelection()?.toString()) toggle(); // don't fold while selecting text
  };
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setLaptop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Open when the outline jumps here, or when the page is opened with this job's link (/#job-...).
  const folds = points.length > 0;
  useEffect(() => {
    if (!anchor || !folds) return;
    const onJump = (e: Event) => (e as CustomEvent<string>).detail === anchor && setOpen(true);
    const onHash = () => window.location.hash === `#${anchor}` && setOpen(true);
    onHash();
    window.addEventListener(OPEN, onJump);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener(OPEN, onJump);
      window.removeEventListener("hashchange", onHash);
    };
  }, [anchor, folds]);
  return (
    // anchor: where the phone scroll rail's outline jumps to
    <li id={anchor} className="relative scroll-mt-6">
      <span
        aria-hidden
        className={`absolute -left-[2.4rem] top-1.5 h-3 w-3 rounded-full ring-4 ring-navy ${t.kind === "work" ? "bg-accent" : "bg-ink"}`}
      />
      <div onClick={points.length ? onEntry : undefined} className={points.length ? "cursor-pointer" : undefined}>
        <p className="font-mono text-sm uppercase tracking-wider text-muted">
          {t.dates}&nbsp;· {t.kind === "work" ? "Work" : "Education"}
        </p>
        {/* The chevron button sits beside the heading, not inside it, so the heading's name is just the organization
            (a11y BT-04, 2026-12-08). Same flex row and classes as before, so nothing moves. */}
        <div className="mt-1 flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold leading-snug text-ink">{t.org}</h3>
          {points.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={id}
              aria-label={`${open ? "Hide" : "Show"} details: ${t.org}`}
              onClick={(e) => {
                e.stopPropagation();
                toggle();
              }}
              className="-my-2.5 -mr-2 grid h-11 w-11 shrink-0 place-items-center text-lg text-accent"
            >
              <span aria-hidden className={`inline-grid transition-transform motion-reduce:transition-none ${touched === null ? "lg:rotate-90" : open ? "rotate-90" : ""}`}>
                <Glyph name="right" />
              </span>
            </button>
          )}
        </div>
        <p className="mt-1">
          {keepDots(t.title)}
          {t.place && <span className="text-muted">&nbsp;· {t.place}</span>}
        </p>
      </div>
      {points.length > 0 && (
        <ul id={id} className={`mt-3 space-y-2 leading-relaxed ${touched === null ? "hidden lg:block print:block" : open ? "" : "hidden"}`}>
          {points.map((pt) => (
            <li key={pt} className="relative pl-5">
              <span aria-hidden className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rotate-45 bg-accent" />
              {pt}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
