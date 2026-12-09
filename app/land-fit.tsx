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

export function LandFit() {
  useEffect(() => {
    const hd = document.getElementById("top");
    if (!hd) return;
    const mq = window.matchMedia(PINNED);
    let raf = 0;
    const fit = () => {
      hd.classList.remove(...LEVELS);
      if (!mq.matches) return;
      // Each step adds to the ones before; stop at the first that fits. "Fits" = the content ends inside the column;
      // its bottom padding may be used up (short laptops already do that), 1 px of rounding allowed.
      const fits = () => hd.scrollHeight - parseFloat(getComputedStyle(hd).paddingBottom) <= hd.clientHeight + 1;
      for (const lvl of LEVELS) {
        if (fits()) break;
        hd.classList.add(lvl);
      }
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
    const ro = new ResizeObserver(later);
    if (hd.firstElementChild) ro.observe(hd.firstElementChild);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", later);
      mq.removeEventListener("change", later);
      ro.disconnect();
    };
  }, []);
  return null;
}
