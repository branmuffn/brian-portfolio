import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile, projects } from "../content";
import { getPosts } from "./posts";

const title = `Write-ups | ${profile.name}`;
const description = "How each project works, with screenshots, short screen recordings and diagrams.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title, description },
};

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <div className="min-h-full">
      <header className="border-b border-line/40">
        <div className="mx-auto flex max-w-[64rem] items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <Link href="/" className="text-sm font-semibold tracking-wide text-ink hover:text-accent">
            {profile.name}
          </Link>
          <Link href="/#projects" className="text-sm text-muted hover:text-accent">
            Back to projects
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-[64rem] px-6 pt-12 pb-20 sm:px-8 sm:pt-16">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Write-ups</p>
        <h1 className="mt-4 text-[2rem] leading-tight font-bold tracking-tight text-ink sm:text-[2.6rem]">How I built them</h1>
        <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-body">
          One write-up per project: what it does, how it looks in use, and what&apos;s under the hood, with screenshots,
          short screen recordings and diagrams.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {posts.map((p, i) => {
            const card = projects.find((c) => c.title === p.project);
            return (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-navy-raised transition-colors hover:border-accent"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-navy">
                    <Image
                      src={p.hero.src}
                      alt=""
                      width={p.hero.width}
                      height={p.hero.height}
                      priority={i < 2}
                      sizes="(min-width: 640px) 480px, 100vw"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-5 py-5">
                    <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                      {p.project}
                      {card?.cardBadge || card?.status ? <span className="text-muted"> · {card.cardBadge ?? card.status}</span> : null}
                    </p>
                    <h2 className="mt-2 text-lg leading-snug font-semibold text-ink group-hover:text-accent">{p.title}</h2>
                    <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-body">{p.subtitle}</p>
                    <p className="mt-4 text-sm text-muted">{p.readMinutes} min read</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
