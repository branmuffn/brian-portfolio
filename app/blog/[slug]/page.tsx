import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "../../content";
import { Body, Figure } from "../body";
import { ExternalNote } from "../inline";
import { getPost, getPosts } from "../posts";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const title = `${post.title} | ${profile.name}`;
  return {
    title,
    description: post.subtitle,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", url: `/blog/${slug}`, title, description: post.subtitle, images: [post.hero.src] },
    twitter: { card: "summary_large_image", title, description: post.subtitle, images: [post.hero.src] },
  };
}

const anchor = (title: string) => `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const all = getPosts();
  const at = all.findIndex((p) => p.slug === slug);
  const prev = all[at - 1];
  const next = all[at + 1];
  const card = projects.find((p) => p.title === post.project);
  const sections = post.blocks.filter((b) => b.kind === "h2");

  return (
    <div className="min-h-full">
      <header className="border-b border-line/40">
        <div className="mx-auto flex max-w-[60rem] items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <Link href="/" className="text-sm font-semibold tracking-wide text-ink hover:text-accent">
            {profile.name}
          </Link>
          <Link href="/blog" className="text-sm text-muted hover:text-accent">
            All write-ups
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[44rem] px-6 pt-12 pb-20 sm:px-8 sm:pt-16">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
          {post.project}
          {card?.context && <span className="text-muted"> · {card.context}</span>}
        </p>
        <h1 className="mt-4 text-[2rem] leading-[1.15] font-bold tracking-tight text-balance text-ink sm:text-[2.6rem]">{post.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-pretty text-body sm:text-xl">{post.subtitle}</p>

        <p className="mt-6 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
        </p>

        {post.links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {post.links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold ${
                    i === 0 ? "bg-accent text-navy hover:bg-[#f6c67f]" : "border border-line text-ink hover:border-accent hover:text-accent"
                  }`}
                >
                  {l.label}
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 11 11 5M6 5h5v5" />
                  </svg>
                  <ExternalNote />
                </a>
              </li>
            ))}
          </ul>
        )}

        <Figure media={post.hero} priority />

        {sections.length > 2 && (
          <nav aria-label="On this page" className="my-10 rounded-xl border border-line/60 px-5 py-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">On this page</p>
            <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-[0.95rem] sm:grid-cols-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-body hover:text-accent">
                    {s.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <article className="text-[1.05rem] text-body">
          <Body blocks={post.blocks} />
        </article>

        {post.stack.length > 0 && (
          <section aria-labelledby="built-with" className="mt-16 border-t border-line/40 pt-8">
            <h2 id="built-with" className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Built with
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {post.stack.map((s) => (
                <li key={s} className="rounded-full border border-line/70 px-3 py-1 text-sm text-body">
                  {s}
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav aria-label="More write-ups" className="mt-12 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={`/blog/${prev.slug}`} className="group rounded-xl border border-line/70 px-5 py-4 hover:border-accent">
              <span className="text-xs tracking-[0.14em] text-muted uppercase">Previous</span>
              <span className="mt-1 block font-semibold text-ink group-hover:text-accent">{prev.project}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/blog/${next.slug}`} className="group rounded-xl border border-line/70 px-5 py-4 text-right hover:border-accent">
              <span className="text-xs tracking-[0.14em] text-muted uppercase">Next</span>
              <span className="mt-1 block font-semibold text-ink group-hover:text-accent">{next.project}</span>
            </Link>
          )}
        </nav>

        <p className="mt-10 text-center text-sm text-muted">
          {card && (
            <>
              <Link href={`/#${anchor(card.title)}`} className="text-body underline decoration-line underline-offset-4 hover:text-accent">
                See the {post.project} card on my portfolio
              </Link>
              {" · "}
            </>
          )}
          <a href={`mailto:${profile.email}`} className="text-body underline decoration-line underline-offset-4 hover:text-accent">
            Say hi
          </a>
        </p>
      </main>
    </div>
  );
}
