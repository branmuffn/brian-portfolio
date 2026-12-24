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
| Source facts | `resume.pdf`, `about-me.md` in Brian's private notes, outside this repo (moved 2026-11-15) | **Private: never commit or deploy them** (still git- and Vercel-ignored here in case a copy lands in this folder) |

No database, no env vars, no API keys. Supabase belongs to Split Tea (repo `split-tea`), not this site.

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
  change, run the `check-panels.mjs` tool from Brian's private notes (with `/tmp`) against the dev server on port 3123: every line must say "fits".
- Projects (2026-11-14 redesign, Brian chose A1/A2 + B1): main page is a 2-column grid of short cards (`oneLine`).
  Panels show big screenshots with one caption each (`shots[].caption`); all projects with screenshots, OnBoard included, use
  desktop shots. Projects without screenshots use `details` (plain sentences, max 3). Work in progress goes in `next`.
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
  screens scroll it when the finger holds near its top/bottom edge. Drag checks: `rail-drag-check.mjs` in Brian's private notes. Items come from `rail` in `app/page.tsx`: sections, project cards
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

- **Keyboard and icons (2026-11-27, review PF-01..05; card cue updated 2026-12-16):** each card has a small visible
  "Details" button at its bottom right (`data-open-details` in `app/clickable-card.tsx`; focus returns to it on close). The first Esc zooms a zoomed
  screenshot back out, the second closes the panel. Screenshot dots are not Tab stops (`tabIndex={-1}`; the arrows and
  arrow keys move). Icons (‹ › ✕ ↗ and the timeline chevron) are drawn SVGs from `app/glyph.tsx`, never typed
  characters. A project's first link `note` (e.g. the Streamlit "may take ~30 s to wake") also shows beside the card's link line.
- **Card = one action (second look point 1, 2026-12-16):** the whole card, title included, opens the panel; the card
  title is plain text (the panel title still links out). The first link is its own line at the bottom left of the card,
  "Try the demo" with ↗ (OnBoard: "See the winners", set by `cardLink` in `content.ts`), new tab, and a tap on it never
  opens the panel. Cards with no link (TD, To-do) show only the "Details" cue.
- **Next.js 16.4.6** (2026-11-27 security update). A first local `npm run build` may stop once with an upgrade notice;
  rerunning continues. Check `npm audit --omit=dev` after upgrades.
- **Accessibility picks V7** (Brian, 2026-12-08, PR #5): sidebar project ticks at least 24 px tall, bottom bar 11 px at
  360 px and below (long names hyphenate under 375 px), rail sub-ticks 3.3:1 and card borders 3:1, the "In progress" dot
  pulses 3 times then stops. In short landscape the headline sits under the photo with "Boston, MA" lined up under it.
  Laptop windows 1280+ wide and 760 or less tall use the small photo so the contact buttons stay on screen.
- **Phones held sideways** (2026-12-09, PR #6; the `land:` variant in `globals.css` = landscape, at most 540 px tall,
  600 to 1023 px wide): the left column `#top` is pinned, so with a short screen or bigger phone text it could cut off
  CONTACT and the buttons (Brian's Pixel 7 in Firefox). `app/land-fit.tsx` measures it and steps down until it fits:
  `links-2` contact buttons 2x2 (only when a label spills past its button; the hidden "opens in a new tab" text is
  ignored), then `fit-1` tighter spacing, `fit-2` section names 2x2 (never 3+1), `fit-3` headline hidden, `fit-4` the
  column scrolls with the page (also on laptops, 1024 px+, if big text outgrows the window). It re-measures on resize,
  rotation and font load. While measuring, `#top.fitting` turns animation off: the reduced-motion rules give every
  element a tiny transition, and reading mid-change made the result random.
- **Edge space (K27, Brian picked option B + "the 4 section names centred", 2026-12-09):** sides 24 px under 390 px
  wide (long project titles need it), 32 px from 390, 56 px from 640, 80 px on laptops; sideways 48 px sides and 28 px
  top and bottom, and land-fit keeps that bottom gap (measured from the last child). Sideways, the wrapper around
  `.hero-top` + the section nav is `display: contents`, so the column's justify-between centres the names between the
  intro and the contact buttons; `roomy` (more space between the 2x2 rows) is kept only if it still fits. The photo ring
  has 6 px of room (`land:-ml-1.5 land:pl-1.5`); the right rail sits 12 px in. Bigger edges mean the smallest sideways
  screens with big text reach `fit-3`/`fit-4` sooner (nothing is cut off).
- **Speed (2026-12-24; Brian is often on a slow line):** pictures are imported in `content.ts` (never typed as "/projects/..."), so
  browsers keep them for good. A card on screen for a second fetches its panel's first picture quietly; an open panel fetches the
  next screenshot and the video's still picture (`app/warm.ts`); until the big picture is here the card's small one stands in
  (`--thumb`). Zooming asks for the full-size picture. `app/early-taps.ts` is a tiny script inside the page that opens and closes
  panels before the main script has arrived; a card says it is ready with `data-ready`. `app/back-closes.ts`: the phone's Back closes
  an open panel instead of leaving the site. A finger on a link or button shows at once (`:active` in `globals.css`).
- **Check after any header, hero or layout change:** `portfolio-a11y-check.mjs [BASE]` from Brian's private notes
  (BASE defaults to http://localhost:3123; works on the live URL too). 18 checks in Chromium and Firefox: narrow phones,
  text spacing, ticks, contrast, laptop sizes, 14 sideways sizes x 3 text sizes, 6 upright widths at 150% text. Brian's
  Pixel runs Firefox, so both engines matter.

## Current site content (as of 2026-12-09)

Hero (headshot, name, tagline "Engineer. Learner. Builder.", headline, intro, Resume button) → Projects →
Experience & education timeline + skills → Contact (email, LinkedIn, GitHub, resume) → footer with "Source on GitHub".
2026-11-15 (Brian): 7 projects (Azure vendor-risk card moved into the Dow job as a bullet; self-hosted automation card removed; Scribe Bot is open source with clean 2x demo shots); skills are short text lines (trimmed); TD job has its 3 resume bullets (the TD card keeps summary + metric). 2026-11-14: "How I build with AI" removed; headshot 224px laptop / 184px phone (160px under 880px tall, 112px
under 760px); Experience entries are `app/timeline-item.tsx`: bullets fold behind a ▸ on phones and start open on laptops, 1024 px and up (Brian, 2026-12-16).

Projects, in order (2026-12-09, from `app/content.ts`; 8 cards): OnBoard (Winner · $20K prize), Frontline Squad (Live),
Synthetic identity fraud analysis (TD), Scribe Bot (Open source; "Try the demo" scribe-bot.vercel.app + GitHub;
shots of the new Today, a talk and Tasks from Demo mode, 2026-12-09, K17 A), To-do system (Ongoing; Google Sheets +
Apps Script, sample-data shots incl. the Gmail "Add to To-Do" panel, PR #4 2026-12-08; the panel's code is never
published), Downstream (In progress, "Try the demo"), Split Tea (Live demo), Pledge reconciliation dashboard.
Numbers on cards, re-checked 2026-12-21: Frontline 80+ = its README's count of test scripts (111 in `tests/`, 94 of them
open the game in a browser; a push runs none of them by itself); maps 7 = `MAP_LIST` without the empty custom map;
pledge dashboard 40 = pytest cases incl. parametrized ones. Draft case studies (Scribe Bot, Splitwise,
Downstream) wait on Brian in draft PR #1. Notes on the older items (items 5-6 were removed 2026-11-15):

1. **OnBoard** (featured): Gloo AI Hackathon 2026, Best of the Ministry Track, $20,000 team prize,
   ongoing. Card shows the 5-of-7 tester stat, Brian's role, the team, the stack, and links.
   Use **7 survey responses**, not "8 testers" (the user chose the survey numbers).
2. **TD Bank synthetic identity fraud analysis** (featured): ~0.25% of accounts, ~7% of loss dollars.
3. **Split Tea** (Live): https://split-tea.vercel.app, GitHub
   `branmuffn/split-tea`. Code is in `~/Projects/splitwise-clone` (has its own CLAUDE.md).
4. **Pledge reconciliation dashboard**: Streamlit https://klrju2rpjcgffbf5yktsqp.streamlit.app/,
   GitHub `branmuffn/fc-dashboard`.
5. **Cloud-based AI vendor risk assessment** (Azure, from resume; no link).
6. **Self-hosted automation and local AI** (n8n, Docker, Ollama, MLX, llama.cpp; no link).

Decisions: the degree is "M.S. Analytics" (the resume's education section).

## Open items

- **Resolved 2026-11-11: OnBoard GitHub link removed** (Brian shows the front end only, not the code).
- Optional: add the "two installable apps (worker + partner)" and "three privacy levels" details
  to the OnBoard card (both in the OnBoard README).
- Optional: custom domain. (Social link-preview image: done, `app/opengraph-image.png` + `twitter-image.png`.)
- Done 2026-11-15 (Brian asked): the original `Headshot.jpg` was removed from git history (filter-repo, force push).
  Clone fresh on other machines instead of pulling.
