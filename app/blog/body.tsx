import Image from "next/image";
import type { Block, Media } from "./posts";
import { Inline } from "./inline";
import { LoopVideo } from "./loop-video";

// Tall phone screenshots are shown narrower, so a phone-shaped picture doesn't fill a laptop screen.
const isTall = (m: Media) => m.height > m.width * 1.2;

export function Figure({ media, priority = false, wide = true }: { media: Media; priority?: boolean; wide?: boolean }) {
  const tall = isTall(media);
  const frame = media.src.endsWith(".svg") ? "" : "ring-1 ring-line/70 bg-navy-raised";
  return (
    <figure className={`my-10 ${tall ? "mx-auto max-w-[22rem]" : wide ? "lg:-mx-16" : ""}`}>
      <div className={`overflow-hidden rounded-xl ${frame}`}>
        {media.src.endsWith(".mp4") ? (
          <LoopVideo src={media.src} poster={media.poster!} width={media.width} height={media.height} label={media.alt} />
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            priority={priority}
            unoptimized={media.src.endsWith(".svg")}
            sizes={tall ? "352px" : "(min-width: 1024px) 832px, 100vw"}
            className="block h-auto w-full"
          />
        )}
      </div>
      {media.caption && (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted italic">
          <Inline text={media.caption} />
        </figcaption>
      )}
    </figure>
  );
}

export function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "h2":
            return (
              <h2 key={i} id={b.id} className="mt-16 mb-5 scroll-mt-8 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
                <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-accent" />
                <Inline text={b.text} />
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} id={b.id} className="mt-10 mb-3 scroll-mt-8 text-lg font-semibold text-ink sm:text-xl">
                <Inline text={b.text} />
              </h3>
            );
          case "p":
            return (
              <p key={i} className="my-5 leading-[1.75]">
                <Inline text={b.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="my-5 space-y-2.5 pl-1">
                {b.items.map((it, k) => (
                  <li key={k} className="relative pl-6 leading-[1.7]">
                    <span aria-hidden="true" className="absolute top-[0.7em] left-0.5 h-1.5 w-1.5 rounded-full bg-accent" />
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} start={b.start} className="my-5 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-accent">
                {b.items.map((it, k) => (
                  <li key={k} className="pl-1.5 leading-[1.7]">
                    <Inline text={it} />
                  </li>
                ))}
              </ol>
            );
          case "figure":
            return <Figure key={i} media={b.media} />;
          case "callout":
            return (
              <aside key={i} className="my-8 rounded-r-xl border-l-4 border-accent bg-navy-raised px-5 py-1 text-body sm:px-6 [&_p]:my-4 [&_ul]:my-4">
                <Body blocks={b.blocks} />
              </aside>
            );
          case "stats":
            return (
              <dl key={i} className="my-10 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))]">
                {b.items.map((s, k) => (
                  <div key={k} className="flex flex-col-reverse rounded-xl border border-line/70 bg-navy-raised px-4 py-4">
                    <dt className="mt-1.5 text-[0.82rem] leading-snug text-muted">
                      <Inline text={s.label} />
                    </dt>
                    <dd className="text-2xl font-bold tracking-tight text-accent sm:text-[1.7rem]">{s.value}</dd>
                  </div>
                ))}
              </dl>
            );
          case "table":
            return (
              <div key={i} className="my-8 overflow-x-auto rounded-xl border border-line/70" tabIndex={0} role="region" aria-label="Table">
                <table className="w-full border-collapse text-left text-[0.92rem]">
                  <thead className="bg-navy-raised">
                    <tr>
                      {b.head.map((h, k) => (
                        <th key={k} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap text-ink">
                          <Inline text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, k) => (
                      <tr key={k} className="border-t border-line/50">
                        {r.map((c, j) => (
                          <td key={j} className={`px-4 py-3 align-top leading-snug ${j === 0 ? "font-medium text-ink" : ""}`}>
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "code":
            return (
              <figure key={i} className="my-8">
                {b.lang && (
                  <figcaption className="rounded-t-xl border border-b-0 border-line/70 bg-[#0e182c] px-4 py-2 font-mono text-xs tracking-wide text-muted uppercase">
                    {b.lang}
                  </figcaption>
                )}
                <pre
                  tabIndex={0}
                  className={`overflow-x-auto border border-line/70 bg-[#08101f] px-4 py-4 font-mono text-[0.84rem] leading-relaxed text-ink ${b.lang ? "rounded-b-xl" : "rounded-xl"}`}
                >
                  <code>{b.code}</code>
                </pre>
              </figure>
            );
        }
      })}
    </>
  );
}
