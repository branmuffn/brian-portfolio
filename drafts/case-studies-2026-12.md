# Portfolio case studies (drafts, December 2026)

Drafts for review. Every fact comes from the project's own repo (README, agent docs, code or git history).
Anything a repo doesn't state is marked [NEEDS BRIAN]. Source notes for each section are at the end of the file.

---

## Scribe Bot

**Problem.** Recording a conversation is easy. Turning a 45-minute recording into "who owes what by when" is the
hard part, and most tools that do it send your audio to someone else's cloud.

**Who it's for.** I built it for my own conversations first. Anyone with a Mac that stays on and their own AI key can
run it, and a public web demo with made-up meetings lets anyone click through it. It's a personal tool: I'm the user.

**What I built.** A private, self-hosted app that turns recordings into searchable transcripts, tasks with owners
and due dates ("you owe" and "they owe you"), decisions and notes about people. Recordings sync from a phone to a
home server, where speech recognition, speaker separation and voiceprint matching run locally (sherpa-onnx with
Parakeet). Only transcript text goes to Claude, and only for meetings I choose. The web app is FastAPI and HTMX,
installable on phone and desktop.

**Key design decisions.**
- **Measure before choosing.** A first milestone benchmarked the hard parts on the actual server, a 2014 MacBook Pro.
  Local language models caught about a third of the key items on a scored test call, against roughly 89% for
  Claude, and took 16 to 33 minutes per 23-minute call. Extraction moved to Claude; speech stayed local.
- **Privacy as rules, not promises.** Each recording waits in an Inbox with its length and estimated AI cost before
  anything runs. "Transcript only" meetings never reach any AI. Every outbound AI call is logged in a Data Ledger, and
  spend has a $10 monthly hard cap with alerts at 50%, 80% and 100%.
- **A boring stack on purpose.** SQLite for data, search and the job queue; no database server, no Redis, no
  front-end build. One old laptop runs everything, so fewer moving parts means fewer failures.
- **Built to recover.** Jobs resume from their last finished step after a crash, backups get a monthly restore
  test, and deploys roll back on a failed health check.
- **Pinned dependencies.** LiteLLM is pinned to an exact version after malicious PyPI releases in 2026.

**How it was tested.** pytest on synthetic data only, with the macOS Keychain faked so it runs on Linux CI. GitHub
Actions runs the suite and a gitleaks secret scan on every push; a pre-commit hook blocks commits that look like
secrets. The repo holds 739 test functions in 54 files, including a page-speed budget (every main page under one
second) and an every-button sweep. The last recorded run in the history was 412 passed, 18 skipped.
On December 8, 2026 the public repo's suite ran 970 passed, 18 skipped (with `uv sync --group full`); the private
app it comes from runs 1,086. A deliberate failed deploy proved the rollback works.

**What's next.** Tune output quality against a small rated benchmark set after real use. The longer-term goal is
running the AI on my own hardware too, once I have a machine that can handle it.

---

## Splitwise clone

**Problem.** A clone of Splitwise: track shared costs in a group, work out who owes whom, and settle up. It started
as a 3-feature brief in week 3 of the Frontier Commons build bootcamp and grew well past it. I wanted a free version
for myself instead of paying for pricier apps: easier than a spreadsheet, cheaper than the paid alternatives. At the
end of the day it's just math and accounting.

**Who it's for.** Me and friends on trips, mainly. Bootcamp reviewers get a one-click demo with no sign-up.

**What I built.** A live Next.js, TypeScript and Supabase app on Vercel. Groups with invite links and 6-character
join codes; expenses in multiple currencies with five split types (equal, exact, percent, shares and itemized, with tax
and tip shared in proportion); receipts, recurring expenses and comments; per-currency balances with simplified or
pairwise settle-up; activity feed, search, CSV export, hand-built charts, dark mode and live updates. "Start now" needs
only a name, and friends can be added before they join, then claim their history from the invite link. It does not
move real money.

**Key design decisions.**
- **Money as integers.** Amounts are stored in each currency's minor unit, and splits use largest-remainder rounding
  so shares always add up to the total. The server recomputes with the same code and re-checks inside one
  transaction.
- **Security in the database.** Row level security on every table, no service key anywhere, and the activity log is
  written only by triggers. A member could once take over a group through the REST API, so table-wide updates
  were replaced with per-column grants.
- **A fresh demo account per click.** A shared login could be broken by one reviewer for everyone. Demo accounts are
  deleted by a daily job after 30 days.
- **No extra libraries.** Charts are hand-built.
- **Server next to the database.** Pages took 0.9 to 1.7 seconds while every query crossed the country, so the
  server was pinned to the database's region. Signed-in pages now load in 0.25 to 0.43 seconds (measured
  December 8, 2026).

**How it was tested.** 40 unit tests on Node's built-in runner for money, splits and balances, including randomized
settle-up checks. 193 end-to-end checks across 6 files submit real forms as several fake users against the live
database. SQL permission tests run in an in-memory Postgres: 39 of 39 pass, and 12 failed on the old schema. Lint,
type checks and a build run before commits. There is no CI yet.

**What's next.** CI on every pull request, server-sent reminder emails, 1-on-1 expenses outside groups, avatars, and
an undo for deleted expenses.

---

## Downstream

**Problem.** When a currency crashes, a flood hits or conflict breaks out, students from that country are often
studying in the U.S. There's no systematic way to connect that news to where those students are.

**Who it's for.** IFI regional staff and national leadership, answering one question: where should we check in this
week, and where is no action needed?

**What I built.** A concept prototype for a Georgia Tech OMSA practicum with Frontier Commons and IFI. It turns a
country's rising news signal into a ranked list of U.S. metros where that country's students are, with the reasoning
shown. It has a zoomable country-to-metro flow map built with D3, a ranked list, a weekly digest preview (a short
Monday email of up to five places), a page that explains the score, a guided demo and optional accounts on Supabase.
All data in the prototype is mock.

**Key design decisions.**
- **A score anyone can question.** Each place gets a 0 to 100 priority score: signal strength times student
  presence. Every assumption is written out in plain words, and five of the twelve can be adjusted with sliders.
- **Head count and local share.** Head count favors big cities; local share keeps small college towns from being
  missed.
- **Places, never people.** A flag means "worth a look," not "every student here is affected."
- **Feedback built in.** Staff rate each flag as useful or not. A database function returns team totals only,
  never anyone's individual ratings.
- **Nothing to break on demo day.** One static HTML file with no build step, with D3 and supabase-js served from the
  app's own domain so a blocked CDN can't break the demo.

**How it was tested.** No automated test suite is in the repo. A written deploy checklist covers eight checks on
production, from the demo tour to saved settings, password reset, phones and a clean browser console. The latest
fix was checked in a browser at 412 and 1280 pixels wide. Caching the map outline cut re-render time on a slider drag from
about 31 ms to about 1 ms. The live site runs in demo-only mode for now (accounts are built but not switched on), so
half the checklist applies: on December 8, 2026 the landing screen and demo, the one-click demo link, phones and a
clean browser console all passed in Chrome and Firefox. The four account checks wait until sign-in is switched on.

**What's next.** The proposed Spring 2027 scope: connect to Frontier Commons' Upstream country signals, build real
student estimates by country for each metro from SEVIS, IPEDS and university data, shown as ranges, then validate
with weekly staff ratings and report the hit rate. If Upstream data isn't available, GDELT stands in. Current status
of the real dataset: not in yet, so the prototype still runs on mock data.

---

## Gaps filled (December 8, 2026)

Brian answered 1, 3 (no numbers), 4, 5, 6, 8 (none) and 10. Claude measured 2 (full test run of scribe-bot-demo at
82b13b9), 7 (live site, 4 loads per page) and 9 (live site, Chrome and Firefox, computer and phone). No [NEEDS BRIAN]
left.

## Sources

Scribe Bot (branmuffn/scribe-bot-demo): README.md (The problem, What it does, How it works, Stack, Run it yourself,
Tests); docs/HOW_IT_WAS_BUILT.md sections 1 to 6; .github/workflows/ci.yml; .githooks/pre-commit;
tests/unit/test_page_speed.py; test counts from `grep -rhE '^\s*(async )?def test_' tests | wc -l` and
`ls tests/unit/test_*.py | wc -l`; commits 6a8126b (412 passed, 18 skipped) and 077d232 (every-button test).

Splitwise clone (branmuffn/splitwise-clone): README.md (Features, How it works); CLAUDE.md (project summary, working
rules, one-click demo, end-to-end tests, current status, what's next); src/lib/balances.test.ts; commits a654a7a
(column grants, 39/39 SQL tests), 56800e8 (region move, 0.9 to 1.7 s), 80ec511 (demo cleanup). Load time after the
move: Playwright, signed-in demo account, median of 4 warm loads (December 8, 2026).

Downstream (branmuffn/downstream-app): README.md; CLAUDE.md; DEPLOY.md section 5; index.html (landing text, score
page, limits, proposed practicum scope); supabase/schema.sql (team_hit_rate); commits 53ca6b3 (vendored libraries,
~31 ms to ~1 ms), fed97ec (5 of 12 assumptions adjustable), 0c31292 (browser check at 412 and 1280 wide).
