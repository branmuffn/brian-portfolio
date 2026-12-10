import type { ReactNode } from "react";

// Inline markdown: **bold**, *italic*, `code` and [text](url). Links that leave the site open in a new tab.
const TOKEN = /(\[NEEDS BRIAN:[^\]]*\]|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

export function ExternalNote() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  const out: ReactNode[] = parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("[NEEDS BRIAN:")) {
      // A gap only Brian can fill. Drafts show it loudly so it can't be missed; it never ships to the live site.
      return (
        <mark key={i} className="rounded-md bg-accent/15 px-1.5 py-0.5 text-[0.92em] text-accent ring-1 ring-accent/50">
          {part.slice(1, -1)}
        </mark>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink">
          <Inline text={part.slice(2, -2)} />
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="rounded bg-navy-raised px-1.5 py-0.5 font-mono text-[0.88em] text-ink">
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      const external = /^https?:\/\//.test(href);
      return (
        <a
          key={i}
          href={href}
          className="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Inline text={label} />
          {external && <ExternalNote />}
        </a>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i}>
          <Inline text={part.slice(1, -1)} />
        </em>
      );
    }
    return part;
  });
  return <>{out}</>;
}
