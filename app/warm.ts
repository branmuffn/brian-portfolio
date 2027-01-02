import { getImageProps } from "next/image";

// Pictures asked for a moment before they are needed (2026-12-24: on a slow line each one took 0.6 to 1.4 seconds after the
// tap). getImageProps gives the same addresses and sizes as <Image>, so the browser picks the very file the page will show
// and finds it already there. Low priority: it never holds up something the visitor is waiting for.
type Pic = { src: string; width: number; height: number };
const asked = new Map<string, HTMLImageElement>(); // by picture and size: a card's small one is not the panel's big one

// Phones set to save data get pictures only when they are needed.
export const mayWarm = () => !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

export function warm({ src, width, height }: Pic, sizes: string) {
  const key = `${src} ${sizes}`;
  if (asked.has(key) || !mayWarm()) return;
  const { props } = getImageProps({ src, width, height, sizes, alt: "" });
  const img = new window.Image();
  img.fetchPriority = "low";
  img.sizes = sizes;
  img.srcset = props.srcSet ?? "";
  img.src = props.src;
  asked.set(key, img);
}

// A video's still picture, made small like the screenshots (a third of the file it was).
export const posterFor = (poster: string) => getImageProps({ src: poster, width: 600, height: 420, alt: "" }).props.src;

export function warmPoster(poster: string) {
  if (asked.has(poster) || !mayWarm()) return;
  const img = new window.Image();
  img.fetchPriority = "low";
  img.src = posterFor(poster);
  asked.set(poster, img);
}
