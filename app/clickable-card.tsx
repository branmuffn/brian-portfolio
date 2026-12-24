"use client";

import { useEffect, useRef, type ReactNode, type TouchEvent } from "react";
import { Glyph } from "./glyph";

// A project card. Clicking anywhere on it (title included; only its outside link is skipped)
// opens a panel with the whole project on one screen. The panel grows out of the card and
// shrinks back into it on close. Esc, the Close button, or a click outside the panel closes it. On touch screens a
// swipe down that starts with the panel scrolled to its top also closes it, like the Close button (Brian, 2026-12-16).
//
// No scrolling inside the panel on desktop: fit() shrinks the screenshot (via --fit-h) until the
// whole panel fits the window. It runs on open and on every resize, so longer text can't bring the
// scrollbar back. Phones and tablets get a full-height sheet that scrolls, as apps do.
export function ClickableCard({
  id,
  className,
  title,
  panel,
  footer,
  children,
}: {
  id?: string; // anchor for the phone scroll rail
  className: string;
  title: string;
  panel?: ReactNode;
  footer?: ReactNode; // the bottom row, left of the "Details" cue (the project's outside link, if any)
  children: ReactNode;
}) {
  const card = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  // Swipe down to close: where the finger started, how far it has pulled, and when (for a quick flick).
  const pull = useRef<{ x: number; y: number; t: number; dy: number; on: boolean | null } | null>(null);

  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const fit = () => {
    const el = sheet.current;
    if (!el) return;
    el.style.removeProperty("--fit-h");
    el.style.zoom = "";
    delete el.dataset.wide;
    if (window.innerWidth < 1024) return;
    const over = () => el.scrollHeight > el.clientHeight + 1;
    const setH = (h: number) => el.style.setProperty("--fit-h", `${h}px`);
    const keep = Math.max(260, Math.round(window.innerHeight * 0.42)); // don't shrink the screenshot below this at first
    // Shrink the screenshot until the panel fits (or hits `keep`), with role/team/links beside it ("right")
    // or under it ("left"); keep whichever fits with the bigger screenshot.
    const shrink = (meta: "right" | "left") => {
      el.dataset.meta = meta;
      let h = Math.round(window.innerHeight * 0.62);
      setH(h);
      while (over() && h > keep) {
        const before = el.scrollHeight;
        setH(h - 12);
        // The text column is the tall one: a smaller screenshot doesn't help, so keep it big.
        if (el.scrollHeight >= before) {
          setH(h);
          break;
        }
        h -= 12;
      }
      return { h, fits: !over(), extra: el.scrollHeight - el.clientHeight };
    };
    const place = () => {
      const right = shrink("right");
      const left = shrink("left");
      const useLeft =
        left.fits && right.fits ? left.h > right.h : left.fits ? true : right.fits ? false : left.extra < right.extra;
      shrink(useLeft ? "left" : "right");
    };
    place();
    // Short windows: if the text column is still too tall, widen it (40% instead of 30%, so fewer lines) and place
    // again. Keep it only if that helps; panels that already fit never get here and keep their normal look.
    if (over()) {
      const extra = el.scrollHeight - el.clientHeight;
      el.dataset.wide = "1";
      place();
      if (el.scrollHeight - el.clientHeight >= extra) {
        delete el.dataset.wide;
        place();
      }
    }
    let h = parseInt(el.style.getPropertyValue("--fit-h"));
    // Then scale the whole panel down a little, and as a last resort shrink the screenshot, but only while that
    // actually helps (when the text column is the tall one, a smaller screenshot just leaves an empty gap).
    let z = 1;
    while (over() && z > 0.8) {
      z -= 0.025;
      el.style.zoom = String(z);
    }
    while (over() && h > 160) {
      const before = el.scrollHeight;
      setH(h - 12);
      if (el.scrollHeight >= before) {
        setH(h);
        break;
      }
      h -= 12;
    }
  };


  useEffect(() => {
    const onResize = () => dialog.current?.open && fit();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Where the card sits, as a transform of the panel: same left edge, top and width.
  const fromCard = () => {
    const a = card.current!.getBoundingClientRect();
    const p = sheet.current!.getBoundingClientRect();
    return `translate(${a.left - p.left}px, ${a.top - p.top}px) scale(${a.width / p.width})`;
  };

  const open = () => {
    const d = dialog.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.style.overflow = "hidden"; // the page behind stays put
    fit();
    sheet.current!.focus({ preventScroll: true }); // keyboard focus starts on the panel, not the Close button
    if (calm()) return;
    sheet.current!.animate(
      [{ transform: fromCard(), opacity: 0.3 }, { transform: "none", opacity: 1 }],
      { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
    d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, pseudoElement: "::backdrop" });
  };

  // Every way out of the panel (Close, Esc, the dark margin, a swipe down) stops its video tour, sound included.
  const quiet = () => sheet.current?.querySelectorAll("video").forEach((v) => {
      v.pause();
      if (document.fullscreenElement === v) document.exitFullscreen().catch(() => {});
    });

  const close = () => {
    const d = dialog.current;
    if (!d?.open || closing.current) return;
    quiet();
    if (calm()) return d.close(); // onClose unlocks the page
    closing.current = true;
    const anim = sheet.current!.animate([{ transform: "none", opacity: 1 }, { transform: fromCard(), opacity: 0 }], {
      duration: 220,
      easing: "cubic-bezier(0.4, 0, 1, 1)",
      fill: "forwards",
    });
    d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, pseudoElement: "::backdrop", fill: "forwards" });
    anim.onfinish = () => {
      d.close();
      d.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      closing.current = false;
    };
  };

  // Touch only. The gesture counts only if the panel is at its top when the finger lands and the drag is mostly
  // downward (a sideways swipe stays a screenshot swipe). The panel follows the finger; let go past 90px (or flick)
  // and it slides away, otherwise it springs back.
  const onTouchStart = (e: TouchEvent) => {
    const el = sheet.current;
    pull.current = null;
    if (!el || e.touches.length !== 1 || el.scrollTop > 0 || closing.current) return;
    if (el.querySelector('[aria-pressed="true"]')) return; // a zoomed screenshot keeps its own gestures
    const t = e.touches[0];
    pull.current = { x: t.clientX, y: t.clientY, t: performance.now(), dy: 0, on: null };
  };
  const onTouchMove = (e: TouchEvent) => {
    const p = pull.current;
    const el = sheet.current;
    if (!p || !el) return;
    const t = e.touches[0];
    const dx = t.clientX - p.x;
    const dy = t.clientY - p.y;
    if (p.on === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      p.on = dy > 0 && Math.abs(dy) > Math.abs(dx) && el.scrollTop <= 0;
      if (!p.on) return void (pull.current = null);
    }
    p.dy = Math.max(0, dy);
    el.style.transform = `translateY(${p.dy}px)`;
  };
  const onTouchEnd = () => {
    const p = pull.current;
    const el = sheet.current;
    pull.current = null;
    if (!p?.on || !el) return;
    const fast = p.dy > 40 && p.dy / Math.max(1, performance.now() - p.t) > 0.6;
    if (p.dy > 90 || fast) {
      const d = dialog.current;
      if (!d?.open) return;
      quiet();
      if (calm()) {
        el.style.transform = "";
        return d.close();
      }
      closing.current = true;
      const from = `translateY(${p.dy}px)`;
      el.style.transform = "";
      const anim = el.animate([{ transform: from, opacity: 1 }, { transform: "translateY(100dvh)", opacity: 0.4 }], {
        duration: 220,
        easing: "cubic-bezier(0.4, 0, 1, 1)",
        fill: "forwards",
      });
      d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, pseudoElement: "::backdrop", fill: "forwards" });
      anim.onfinish = () => {
        d.close();
        d.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        closing.current = false;
      };
      return;
    }
    if (calm()) return void (el.style.transform = "");
    el.animate([{ transform: `translateY(${p.dy}px)` }, { transform: "none" }], { duration: 180, easing: "ease-out" });
    el.style.transform = "";
  };

  return (
    <article
      id={id}
      ref={card}
      className={`group/card relative ${className} ${panel ? "cursor-pointer" : ""}`}
      // A quick second click would otherwise select a word.
      onMouseDown={(e) => {
        if (e.detail > 1 && !(e.target as HTMLElement).closest("a, button, dialog")) e.preventDefault();
      }}
      onClick={(e) => {
        if (!panel) return;
        const t = e.target as HTMLElement;
        if (t.closest("dialog")) return;
        if (t.closest("[data-open-details]")) return open();
        if (t.closest("a, button")) return;
        if (window.getSelection()?.toString()) return; // don't open while selecting text
        open();
      }}
    >
      {children}
      {(panel || footer) && (
        // Bottom row: the outside link on the left (if any), a small visible "Details" cue on the right (second look,
        // point 1, 2026-12-16; it replaced a "View details" button that showed only when tabbed to). The cue is the
        // card's one keyboard control for the panel (Tab, then Enter); a click anywhere else on the card does the same.
        // One line at every width: a long note beside the link goes under the link, never "Details" alone on a second line.
        // Phones: spans both grid columns. py-3 -my-3: 44px-tall tap areas without moving the layout.
        <div
          className="mt-auto flex items-baseline gap-x-4 pt-3 max-sm:col-span-2 max-sm:pt-2"
          // A tap on the outside link opens it in a new tab and never also opens the panel.
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) e.stopPropagation();
          }}
        >
          {footer}
          {panel && (
            <button
              type="button"
              data-open-details
              className="relative -mx-1 -my-3 ml-auto inline-flex shrink-0 items-center gap-0.5 rounded-md px-1 py-3 text-sm font-semibold text-accent transition-colors hover:underline group-hover/card:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="sr-only">View </span>Details<span className="sr-only">: {title}</span>
              <Glyph name="right" className="text-base" />
            </button>
          )}
        </div>
      )}
      {panel && (
        <dialog
          ref={dialog}
          aria-label={title}
          // Nothing may start again once the panel is closing or closed: a video still loading on a slow connection, or the
          // phone's own controls resuming it after a swipe that began on the time bar (Brian's Pixel, 2026-12-22).
          onPlayCapture={(e) => {
            if (closing.current || !dialog.current?.open) (e.target as HTMLVideoElement).pause();
          }}
          onPlayingCapture={(e) => {
            if (closing.current || !dialog.current?.open) (e.target as HTMLVideoElement).pause();
          }}
          onClose={() => {
            quiet(); // the last safety net, whichever way the panel closed
            document.documentElement.style.overflow = "";
          }}
          onCancel={(e) => {
            e.preventDefault(); // Esc: animate out instead of vanishing
            const zoomed = sheet.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
            if (zoomed) return zoomed.click(); // first Esc zooms the screenshot back out
            close();
          }}
          className="m-0 h-dvh max-h-none w-screen max-w-none cursor-default bg-transparent p-0 text-body backdrop:bg-black/75"
        >
          {/* The dark margin around the panel is a big target: clicking it closes the panel. */}
          <div
            // Laptops: the dark margin above/below the panel thins on short windows (40px at 800px tall, 16px at 660px).
            className="flex h-full w-full items-center justify-center p-2 sm:p-6 lg:px-16 lg:py-[clamp(1rem,17.14dvh_-_97px,2.5rem)]"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              ref={sheet}
              tabIndex={-1}
              // Re-fit when a screenshot finishes loading (or a new one is shown), since sizes can change then.
              onLoadCapture={() => dialog.current?.open && fit()}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              onTouchCancel={onTouchEnd}
              style={{ transformOrigin: "top left", outline: "none" }}
              className="group/sheet relative max-h-full w-full max-w-[1200px] overflow-auto overscroll-contain rounded-2xl border border-line bg-navy p-4 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={close}
                // Phones: a square ✕ of the same height, so the header keeps its width.
                className="absolute right-3 top-3 z-10 inline-flex min-h-12 items-center gap-2 rounded-xl border border-line bg-navy-raised px-5 text-base font-semibold text-ink transition-colors hover:border-accent hover:text-accent max-sm:right-2 max-sm:top-2 max-sm:w-12 max-sm:justify-center max-sm:px-0"
              >
                <span className="max-sm:sr-only">Close</span> <Glyph name="close" className="text-lg leading-none max-sm:text-[1.35rem]" />
              </button>
              {panel}
            </div>
          </div>
        </dialog>
      )}
    </article>
  );
}
