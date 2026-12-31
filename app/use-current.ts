import { useEffect, useRef, useState } from "react";

const RELEASE_ON = ["wheel", "keydown", "touchmove", "pointerdown"] as const;

// Which section is being read: the last one whose top has passed a line near the top of the screen (a part of its height,
// at most lineMax px). At the very bottom it is the last one, which may never reach the line (2026-12-31: the menu used
// another way and kept "Contact" lit while Experience was read). One that was just clicked stays lit until the visitor scrolls.
export function useCurrent(ids: string[], linePart: number, lineMax: number) {
  const [current, setCurrent] = useState(ids[0] ?? "");
  const picked = useRef<string | null>(null);
  const key = ids.join(" ");

  useEffect(() => {
    const all = key.split(" ");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (picked.current) return setCurrent(picked.current);
      const line = Math.min(window.innerHeight * linePart, lineMax);
      let now = all[0] ?? "";
      for (const id of all) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) now = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) now = all.at(-1) ?? now;
      setCurrent(now);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const release = () => {
      if (!picked.current) return;
      picked.current = null;
      schedule();
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    for (const e of RELEASE_ON) window.addEventListener(e, release, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      for (const e of RELEASE_ON) window.removeEventListener(e, release);
      cancelAnimationFrame(frame);
    };
  }, [key, linePart, lineMax]);

  const pick = (id: string) => {
    picked.current = id;
    setCurrent(id);
  };
  return [current, pick] as const;
}
