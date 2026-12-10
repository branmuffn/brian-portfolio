"use client";

import { useEffect } from "react";

// Phones held sideways (the land: variant) pin the left column to the screen. On short screens, or with the phone's
// text made bigger (Brian's Pixel 7 in Firefox, 2026-12-08: the links were cut off at the bottom), it can't all fit.
// Then it steps down until it does: fit-1 tighter spacing, fit-2 section names in a 2x2 grid, fit-3 headline hidden,
// fit-4 the column scrolls with the page instead of staying pinned (so nothing is ever cut off). Styles: globals.css.
const LAND = "(orientation: landscape) and (max-height: 540px) and (min-width: 600px) and (max-width: 1023.98px)";
// Laptops pin the column too; with enlarged text it can outgrow the window. There only fit-4 has styles.
const PINNED = `${LAND}, (min-width: 1024px)`;
const LEVELS = ["fit-1", "fit-2", "fit-3", "fit-4"];
// Before the height steps: if a contact button's label is wider than the button (narrow column, big text), the four
// buttons go 2x2 ("links-2"), as on upright phones.
const ALL = ["links-2", ...LEVELS, "roomy"];
// A label may use the button's inner padding (it does on small phones today); it only "spills" past the border.
// The hidden screen-reader text ("opens in a new tab", .sr-only) is skipped: it is laid out wide but never shown.
const spills = (a: Element) => {
  const b = a.getBoundingClientRect();
  return [...a.childNodes].some((n) => {
    if (n instanceof Element && n.classList.contains("sr-only")) return false;
    if (n.nodeType === Node.TEXT_NODE && !n.textContent?.trim()) return false;
    const r = document.createRange();
    r.selectNodeContents(n);
    const t = r.getBoundingClientRect();
    return t.width > 0 && (t.left < b.left - 0.5 || t.right > b.right + 0.5);
  });
};

export function LandFit() {
  useEffect(() => {
    const hd = document.getElementById("top");
    if (!hd) return;
    const mq = window.matchMedia(PINNED);
    const land = window.matchMedia(LAND);
    let raf = 0;
    const fit = () => {
      // "fitting" stops all animation in the column while it measures (globals.css), so each step is read as it ends up.
      hd.classList.add("fitting");
      hd.classList.remove(...ALL);
      if (mq.matches) {
        if ([...hd.querySelectorAll(".hero-links a")].some(spills)) hd.classList.add("links-2");
        // Each step adds to the ones before; stop at the first that fits. "Fits" = the content ends inside the column,
        // 1 px of rounding allowed. Short laptops may use up the bottom padding (they always did); sideways phones keep
        // it (K27, Brian 2026-12-09: the buttons sat on the bottom edge of his Pixel), measured from the last child's
        // bottom so it doesn't depend on how each browser counts padding in scrollHeight.
        const fits = () => {
          if (!land.matches) return hd.scrollHeight - parseFloat(getComputedStyle(hd).paddingBottom) <= hd.clientHeight + 1;
          const last = hd.lastElementChild;
          if (!last) return true;
          const box = hd.getBoundingClientRect(), pad = parseFloat(getComputedStyle(hd).paddingBottom);
          return hd.scrollHeight <= hd.clientHeight + 1 && last.getBoundingClientRect().bottom <= box.bottom - pad + 1;
        };
        for (const lvl of LEVELS) {
          if (fits()) break;
          hd.classList.add(lvl);
        }
        // K27 (Brian 2026-12-09): when the section names are two to a row and the column still stays pinned, give the
        // rows more room ("roomy"), but only if it still fits.
        if (land.matches && hd.classList.contains("fit-2") && !hd.classList.contains("fit-4")) {
          hd.classList.add("roomy");
          if (!fits()) hd.classList.remove("roomy");
        }
      }
      void hd.offsetHeight; // settle the final layout before animation comes back, so nothing animates into place
      hd.classList.remove("fitting");
    };
    const later = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(fit);
    };
    fit();
    // Re-check on rotation, window size, fonts arriving, and text size changes (the content box resizes).
    window.addEventListener("resize", later);
    mq.addEventListener("change", later);
    document.fonts?.ready.then(later);
    document.fonts?.addEventListener("loadingdone", later);
    // The parts themselves, not their wrapper: sideways the wrapper has no box of its own (display: contents, K27).
    const ro = new ResizeObserver(later);
    hd.querySelectorAll('.hero-top, nav[aria-label="Sections"], .hero-links').forEach((el) => ro.observe(el));
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", later);
      mq.removeEventListener("change", later);
      document.fonts?.removeEventListener("loadingdone", later);
      ro.disconnect();
    };
  }, []);
  return null;
}
