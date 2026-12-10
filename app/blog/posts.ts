// Project write-ups: reads content/blog/*.md at build time and turns each file into simple blocks.
// The files use a small markdown dialect (see content/blog/README.md). No markdown library, on purpose:
// the site keeps to what create-next-app installs.
import fs from "node:fs";
import path from "node:path";

export type Link = { label: string; href: string };
export type Media = { src: string; alt: string; caption?: string; width: number; height: number; poster?: string };

export type Block =
  | { kind: "h2"; text: string; id: string }
  | { kind: "h3"; text: string; id: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[]; start: number }
  | { kind: "figure"; media: Media }
  | { kind: "callout"; blocks: Block[] }
  | { kind: "stats"; items: { value: string; label: string }[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "code"; lang: string; code: string };

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  project: string;
  date: string;
  readMinutes: number;
  hero: Media;
  links: Link[];
  stack: string[];
  blocks: Block[];
};

const DIR = path.join(process.cwd(), "content", "blog");
const PUBLIC = path.join(process.cwd(), "public");

// Order on the index page matches the project cards on the main page.
const ORDER = [
  "onboard",
  "frontline-squad",
  "td-fraud-analysis",
  "scribe-bot",
  "todo-system",
  "downstream",
  "splitwise-clone",
  "pledge-dashboard",
];

/** Width and height of a local image (PNG, JPEG or SVG), so pages don't jump while images load. */
function imageSize(src: string): { width: number; height: number } {
  const file = path.join(PUBLIC, src);
  const buf = fs.readFileSync(file);
  if (src.endsWith(".svg")) {
    const vb = /viewBox="\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)"/.exec(buf.toString("utf8"));
    if (!vb) throw new Error(`${src}: SVG has no viewBox`);
    return { width: Math.round(Number(vb[1])), height: Math.round(Number(vb[2])) };
  }
  if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) {
        i++;
        continue;
      }
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      // SOF0..SOF15 except DHT (C4), JPG (C8) and DAC (CC) hold the size
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
  }
  throw new Error(`${src}: can't read image size`);
}

function media(src: string, alt: string, caption?: string): Media {
  if (src.endsWith(".mp4")) {
    const poster = src.replace(/\.mp4$/, "-poster.jpg");
    return { src, alt, caption, poster, ...imageSize(poster) };
  }
  return { src, alt, caption, ...imageSize(src) };
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[*`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const FIGURE = /^!\[([^\]]*)\]\((\S+)(?:\s+"([^"]*)")?\)\s*$/;

function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let i = 0;
  const isStart = (l: string) =>
    /^(#{2,3} |- |\d+\. |> ?|:::|```|\|)/.test(l) || FIGURE.test(l) || l.trim() === "";
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i++;
    } else if (line.startsWith("### ")) {
      const text = line.slice(4).trim();
      blocks.push({ kind: "h3", text, id: slugify(text) });
      i++;
    } else if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push({ kind: "h2", text, id: slugify(text) });
      i++;
    } else if (FIGURE.test(line)) {
      const [, alt, src, caption] = FIGURE.exec(line)!;
      blocks.push({ kind: "figure", media: media(src, alt, caption) });
      i++;
    } else if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      blocks.push({ kind: "code", lang, code: code.join("\n") });
    } else if (line.startsWith(":::stats")) {
      const items: { value: string; label: string }[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(":::")) {
        const [value, ...rest] = lines[i].split("|");
        if (value.trim()) items.push({ value: value.trim(), label: rest.join("|").trim() });
        i++;
      }
      i++;
      blocks.push({ kind: "stats", items });
    } else if (line.startsWith(">")) {
      const inner: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) inner.push(lines[i++].replace(/^> ?/, ""));
      blocks.push({ kind: "callout", blocks: parseBlocks(inner) });
    } else if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      blocks.push({ kind: "table", head: rows[0], rows: rows.slice(1) });
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) items.push(lines[i++].slice(2).trim());
      blocks.push({ kind: "ul", items });
    } else if (/^\d+\. /.test(line)) {
      const start = Number(/^(\d+)/.exec(line)![1]);
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, "").trim());
      blocks.push({ kind: "ol", items, start });
    } else {
      const para: string[] = [];
      while (i < lines.length && !isStart(lines[i])) para.push(lines[i++].trim());
      if (para.length === 0) para.push(lines[i++].trim()); // a line that only looks like a block start
      blocks.push({ kind: "p", text: para.join(" ") });
    }
  }
  return blocks;
}

function parsePost(slug: string): Post {
  const raw = fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8").replace(/\r\n/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`${slug}.md: missing front matter`);
  const meta: Record<string, string> = {};
  for (const l of m[1].split("\n")) {
    const at = l.indexOf(":");
    if (at > 0) meta[l.slice(0, at).trim()] = l.slice(at + 1).trim();
  }
  const [heroSrc, heroAlt, heroCaption] = meta.hero.split("|").map((s) => s.trim());
  return {
    slug,
    title: meta.title,
    subtitle: meta.subtitle,
    project: meta.project,
    date: meta.date,
    readMinutes: Number(meta.readMinutes),
    hero: media(heroSrc, heroAlt, heroCaption),
    links: (meta.links ?? "")
      .split(" ; ")
      .filter(Boolean)
      .map((pair) => {
        const at = pair.indexOf("=");
        return { label: pair.slice(0, at).trim(), href: pair.slice(at + 1).trim() };
      }),
    stack: (meta.stack ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    blocks: parseBlocks(m[2].split("\n")),
  };
}

let cache: Post[] | undefined;

export function getPosts(): Post[] {
  if (!cache) {
    const slugs = fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".md") && f !== "README.md")
      .map((f) => f.replace(/\.md$/, ""));
    slugs.sort((a, b) => (ORDER.indexOf(a) + 99 * +!ORDER.includes(a)) - (ORDER.indexOf(b) + 99 * +!ORDER.includes(b)));
    cache = slugs.map(parsePost);
  }
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}
