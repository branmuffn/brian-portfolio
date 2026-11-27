# Brian Tea portfolio: project context

@AGENTS.md

Frontier Commons Build Bootcamp, Week 1. A one-page personal portfolio for Brian Tea, P.E.
(technical program manager and analyst; ex-Dow Chemical, TD Bank intern, Georgia Tech M.S. Analytics).

## Where everything lives

| Piece | Where | Notes |
|---|---|---|
| Code | this folder; GitHub `branmuffn/brian-portfolio` (`main`, **public**) | Push to `main` and Vercel deploys production automatically |
| Live site | https://briantea.vercel.app | Vercel project `branmuffn/brian-portfolio` (linked in `.vercel/`) |
| Page text | `app/content.ts` | Profile, projects, timeline, skills, contact. Edit here first |
| Layout / styles | `app/page.tsx`, `app/side-nav.tsx`, `app/globals.css`, `app/layout.tsx` | Color tokens in `globals.css` (`--color-navy`, `--color-accent` #f2b45a) · project screenshots in `public/projects/` |
| Headshot | `public/headshot.jpg` (resized 714×1000) | The full-size original `Headshot.jpg` is git- and Vercel-ignored; removed from git history 2026-11-15 (filter-repo + force push) |
| Source facts | `resume.pdf`, `about-me.md` in `~/Projects/portfolio-notes/private/portfolio-private/` (moved 2026-11-15) | **Private: never commit or deploy them** (still git- and Vercel-ignored here in case a copy lands in this folder) |

No database, no env vars, no API keys. Supabase belongs to the Splitwise clone, not this site.

## Working rules (the user's preferences)

- **Facts only.** Use only facts from `resume.pdf`, `about-me.md`, or what Brian says in chat. Never
  invent. If something is missing, ask (don't leave visible TODOs on the live site anymore).
- **Never publish private info:** no phone number, no private `resume.pdf`, no `about-me.md`. The email
  (briantea716@gmail.com), LinkedIn and GitHub are intentionally public. `public/Brian-Tea-Resume.pdf` is the
  public copy (phone number removed, 2026-11-11); regenerate it from `resume.pdf` the same way when the resume changes.
- **Voice:** concise, direct, structured, builder framing. **No em dashes** in site copy.
- **Design:** design A (2026-11-13): dark navy `#0b1324`, amber accent `#f2b45a`, sticky sidebar; strong typography, no stock photos, must work at
  phone width (~390px).
- **Stack:** Next.js (App Router) + TypeScript + Tailwind, plus `@vercel/analytics` (approved 2026-11-13). No other libraries beyond what
  create-next-app installs.
- **Ask before acting** on anything outward-facing (new repos, making things public, deleting).
  The user likes all questions batched up front, then one pass of changes.
- The user isn't deeply technical: explain status plainly (done / what to check / what's next).
- For logins (GitHub, Vercel), the user runs the command in their own Terminal. Never ask for
  passwords or use `sudo`.

## Commands

```bash
npm run dev                  # local dev at http://localhost:3000
npm run build && npm run lint
npx tsc --noEmit
git push                     # deploys to production (Vercel Git integration)
npx vercel --prod --yes      # manual deploy fallback
```

Verify a deploy: `curl -s "https://briantea.vercel.app/?v=$RANDOM" | grep -c "<text>"`
(the query string avoids a cached copy).
Phone-width screenshot: headless Chrome won't go below ~500px wide, so load the page in a 390px
`<iframe>` inside a local HTML file and screenshot that.

## Gotchas learned the hard way

- **Project panels must never scroll on desktop** (Brian, 2026-11-14). `fit()` in `app/clickable-card.tsx` shrinks the
  screenshot, picks where role/team/links go, and scales slightly as a last resort. After any panel or project-text
  change, run `node ~/Projects/portfolio-notes/tools/check-panels.mjs /tmp` against the dev server on port 3123: every line must say "fits".
- Projects (2026-11-14 redesign, Brian chose A1/A2 + B1): main page is a 2-column grid of short cards (`oneLine`).
  Panels show big screenshots with one caption each (`shots[].caption`); all projects with screenshots, OnBoard included, use
  desktop shots (`phones`/`Features` is unused). Projects without screenshots use `details` (plain sentences, max 3). Work in progress goes in `next`.
- **Phones (below 640px, `max-sm:` classes; 2026-11-14):** project cards are compact rows (8rem thumbnail beside the title, one-liner
  below, badge under the thumbnail, no arrows/dots); panels use a square Close button (drawn ✕) and tighter type. Target: every panel but
  OnBoard fits one 390x844 screen. Tablet/desktop styles must stay unchanged.
  Screenshots are captured at 2x (2400px wide) so in-place zoom (2.5x) stays sharp.
- **Phone scroll rail** (Brian picked B, 2026-11-15; `app/scroll-rail.tsx`, phones only via `sm:hidden`): a scroll-spy
  table-of-contents rail of ticks on the right edge (sections long, projects/jobs short, current one amber); tapping
  opens an outline `<dialog>` that jumps to any item. **Press and drag** (Brian, 2026-11-15): pressing the rail opens the
  outline at once, the row at the finger's height turns solid amber, letting go jumps there (let go above/below the list
  = close, no move; a quick tap leaves it open). Touch events on the rail (`touch-none`, so swipes there don't scroll the
  page). The outline sits between the top and the bottom bar and fits without scrolling on a Pixel 7 (412x790); smaller
  screens scroll it when the finger holds near its top/bottom edge. Drag checks: `tools/rail-drag-check.mjs` in portfolio-notes. Items come from `rail` in `app/page.tsx`: sections, project cards
  (`id="project-<slug>"`), jobs (`job-<slug>`) and the first school (`education`), so new projects/jobs get ticks
  automatically. Short outline labels: `navLabel` in `content.ts`. The current item is the last one past
  min(25% of the screen, 150px) from the top (phone cards are short). Desktop keeps the sidebar; no rail there (Brian
  agreed it would be clutter). 2026-11-15: sub-ticks S1 (short, thin, faint; sections longer and brighter) and a first
  row "Brian Tea" (T1, `id="top"` on the header; jumps to the very top). Drag check limit: outline under 480px.
- **Desktop sidebar V2** (Brian, 2026-11-15; `SideNav` in `app/side-nav.tsx`, `lg:` only): beside the current section a
  column of ticks for its projects / jobs (from the same `rail` list), current = long amber tick, names on hover or
  keyboard focus only, click jumps (stays current until the visitor scrolls). Two cards per row count as the left one.

- **Next.js 16**: read `node_modules/next/dist/docs/` before using unfamiliar APIs (see AGENTS.md).
- **macOS is case-insensitive:** an ignore rule `Headshot.jpg` also matched `public/headshot.jpg`
  and broke a deploy. Anchor root-only rules with a leading slash (`/Headshot.jpg`).
- `~/.config` was owned by root, so `gh auth login` couldn't save. The user fixed this with
  `sudo chown` in their own Terminal.
- `create-next-app` refuses non-empty folders: scaffold in a subfolder, then move it up.

- **Keyboard and icons (2026-11-27, review PF-01..05):** each card has a "View details" button that appears only when
  tabbed to (`data-open-details` in `app/clickable-card.tsx`; focus returns to it on close). The first Esc zooms a zoomed
  screenshot back out, the second closes the panel. Screenshot dots are not Tab stops (`tabIndex={-1}`; the arrows and
  arrow keys move). Icons (‹ › ✕ ↗ and the timeline chevron) are drawn SVGs from `app/glyph.tsx`, never typed
  characters. A project's first link `note` (e.g. the Streamlit "may take ~30 s to wake") also shows under the card title.
- **Next.js 16.4.6** (2026-11-27 security update). A first local `npm run build` may stop once with an upgrade notice;
  rerunning continues. Check `npm audit --omit=dev` after upgrades.

## Current site content (as of 2026-11-11)

Hero (headshot, name, tagline "Engineer. Learner. Builder.", headline, intro, Resume button) → Projects →
Experience & education timeline + skills → Contact (email, LinkedIn, GitHub, resume) → footer with "Source on GitHub".
2026-11-15 (Brian): 7 projects (Azure vendor-risk card moved into the Dow job as a bullet; self-hosted automation card removed; Scribe Bot is open source with clean 2x demo shots); skills are short text lines (trimmed); TD job has its 3 resume bullets (the TD card keeps summary + metric). 2026-11-14: "How I build with AI" removed; headshot 224px laptop / 184px phone (160px under 880px tall, 112px
under 760px); Experience entries are `app/timeline-item.tsx`: bullets fold behind a ▸ on all screen sizes (Brian trying it; was phones only).

Projects, in order (2026-11-27, from `app/content.ts`): OnBoard (Winner · $20K prize), Frontline Squad (Live),
Synthetic identity fraud analysis (TD), Scribe Bot (Open source, demo repo), Downstream (In progress), Splitwise clone
(Live demo), Pledge reconciliation dashboard. Notes on the older items (items 5-6 were removed 2026-11-15):

1. **OnBoard** (featured): Gloo AI Hackathon 2026, Best of the Ministry Track, $20,000 team prize,
   ongoing. Card shows the 5-of-7 tester stat, Brian's role, the team, the stack, and links.
   Use **7 survey responses**, not "8 testers" (the user chose the survey numbers).
2. **TD Bank synthetic identity fraud analysis** (featured): ~0.25% of accounts, ~7% of loss dollars.
3. **Splitwise clone** (Live): https://split-tea.vercel.app, GitHub
   `branmuffn/splitwise-clone`. Code is in `~/Projects/splitwise-clone` (has its own CLAUDE.md).
4. **Pledge reconciliation dashboard**: Streamlit https://klrju2rpjcgffbf5yktsqp.streamlit.app/,
   GitHub `branmuffn/fc-dashboard`.
5. **Cloud-based AI vendor risk assessment** (Azure, from resume; no link).
6. **Self-hosted automation and local AI** (n8n, Docker, Ollama, MLX, llama.cpp; no link).

Decisions: `about-me.md` contains three AI-written profiles; the third ("aspiring entrepreneur")
contradicts the resume and is ignored. The degree is "M.S. Analytics" (the resume's education section).

## Open items

- **Resolved 2026-11-11: OnBoard GitHub link removed** (Brian shows the front end only, not the code). Was: `thanizmy/OnBoard` (team repo, linked on the card)
  and the fork `branmuffn/OnBoard` are both **private** (404 when logged out). The user hasn't
  decided yet: remove the link, or ask Thanh to make the team repo public. A private fork can't
  be made public on its own.
- Optional: add the "two installable apps (worker + partner)" and "three privacy levels" details
  to the OnBoard card (both in the OnBoard README).
- Optional: custom domain. (Social link-preview image: done, `app/opengraph-image.png` + `twitter-image.png`.)
- Done 2026-11-15 (Brian asked): the original `Headshot.jpg` was removed from git history (filter-repo, force push).
  Clone fresh on other machines instead of pulling.
