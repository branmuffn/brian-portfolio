---
title: Downstream: Tracing a Crisis Abroad to the U.S. Cities Where Its Students Live
subtitle: A concept prototype that turns a rising news signal from one country into a short, explained list of U.S. places to check on, in one static HTML page.
project: Downstream
date: 2026-12-10
readMinutes: 9
hero: /projects/downstream.jpg | Downstream map of U.S. metros ranked by priority score for a rising Nigeria signal (mock data) | The map view with a mock Nigeria scenario: metros sized by students, ranked by priority score. All data is mock.
links: Try the demo=https://downstream-map.vercel.app/?demo=1
stack: HTML, JavaScript, D3 7.9.0, Supabase, Vercel, Claude Code
---
When a currency crashes, a flood hits or conflict breaks out, students from that country are often thousands of miles away, studying in the U.S. Downstream connects that news to where those students are, so staff at IFI, which serves international students, can see which U.S. places may need a check-in this week, and why. It's an early concept prototype, and **every number in it is mock data**. **[Try the demo](https://downstream-map.vercel.app/?demo=1)**, no sign-up needed.

## Where the idea came from

Downstream is my proposed capstone for the Master's in Analytics at Georgia Tech (the OMSA practicum), with Frontier Commons as the sponsor and IFI as the organization it would serve. I wanted work for the class that is also useful to the organization. The plan is to build it properly in my final semester, Spring 2027.

The question it answers is narrow on purpose: **where should we check in this week, and where is no action needed?** There's no systematic way today to connect news from abroad to where those students are in the U.S. Downstream doesn't try to predict anything about any one person. It points to places, never to people. A flag means "worth a look," not "every student here is affected."

[NEEDS BRIAN: confirm this line] I designed the prototype and Claude Code wrote most of the code.

## What it looks like

### 1. A one-minute tour

The demo opens straight into a 7-step guided tour: pick a country, read its signal, see where its students are, read the map symbols, use the ranked list, open a place to see why it ranks there, and make the view yours in Settings. Underlined words show a plain-language definition on hover or tap.

![The seven cards of the Downstream demo tour, from Start with a country to Make it yours (mock data)](/blog/downstream/tour.mp4 "The seven-card tour that opens the demo (mock data).")

### 2. From there to here

The overview starts with a flow map. Choose a country and curved lines run from it to the U.S. metros where its students are, thicker where there are more students. You can show the top 5, the top 10, or only the flagged places, and zoom with the buttons, a pinch, or Ctrl and scroll.

![The From there to here flow map switching from Nigeria to India to Indonesia, then to the top 10 places (mock data)](/blog/downstream/flow-map.mp4 "Nigeria, India, Indonesia, then the top 10. The map turns to face each country (mock data).")

### 3. The map and the ranked list

The main map has the countries whose signal is rising this week on the left, the U.S. in the middle and a ranked list on the right. States are shaded by how many students from the selected country study there. Zoom in and the states give way to metro circles, sized by students. Each circle's symbol is a suggested response tier: **Respond** (filled, with a ring), **Check in** (half-filled), or **Watch** (hollow, no action needed). The tiers differ by shape as well as color, so color is never the only cue. A search box finds any metro or campus.

![The map going from the States list to Texas with its metros, then opening Houston with its score and reasons (mock data)](/blog/downstream/map-zoom.mp4 "States first, then Texas and its metros, then Houston with the reasons behind its score (mock data).")

### 4. Open a place to see why

Every place explains its rank: the suggested next step, an estimated range of students, their share of the local international students, and the exact math behind the score. Student numbers show as ranges (20% either side of the estimate) because the data is estimated and a year or two old. At the bottom sits one question: **Was this flag useful?** Yes, or Not really.

### 5. The weekly digest

Downstream also previews a short Monday email for regional staff, built from the same scores as the map. It lists up to five places, starting with Respond and then Check in, each with a one-line reason and a suggested next step, and ends with the countries to keep in mind. Why only five? A short list gets read; the rest stay on the map. Each place in the email has the same Yes / Not really buttons.

![Downstream weekly digest preview: a Monday email listing places to check in on, with Yes and Not really buttons (mock data)](/projects/downstream-digest.jpg "The digest preview: 'This week: 6 places to check in on', in mock data.")

### 6. How the score works, and changing it

A whole page explains the score, with every assumption written out in plain words so the people using it can question it. Four sliders change the two blends and the two tier lines, and the map, the list, the digest and a worked example all update as you drag. The demo even suggests a test: slide **Student presence** toward local share and watch Lafayette, Louisiana climb from third to first, because in the mock data Nigerian students are about 30% of its international students.

![How the Downstream priority score works, with sliders, a worked example and the top places (mock data)](/projects/downstream-score.jpg "The score page: the formula, four sliders, a worked example and the live top list.")

![Moving the Student presence slider from 80% head count to 50% and then 0%: Houston falls from 38 to 29 to 13 while Lafayette, LA rises from 33 to 45 to 65 (mock data)](/blog/downstream/slider.mp4 "Slide toward local share and the ranking flips: Houston goes 38, 29, 13 while Lafayette, LA goes 33, 45, 65 (mock data).")

Settings cover the rest: light or dark theme, reduced motion, comparing news with last week or the last 30 days, which event types count, hiding places under 50, 100, 250 or 500 students, and ranges or single estimates.

## Under the hood

### 1. The priority score

Every place gets a score from 0 to 100:

> **Priority score = signal strength × student presence ÷ 100.** Signal strength is what's happening in the country. Student presence is who's here.

**Signal strength** blends two parts. The *jump* is how much worse the country's news got versus last week: a 62% rise scores 62, and a drop scores 0. *Severity* is the country's overall instability level on a 1-to-5 scale, from 0 points at level 1 to 100 at level 5. By default the blend is 65% jump and 35% severity, because a country that's always unstable isn't news; a sharp rise is. If fewer than 10 independent news sources reported it, the signal counts 25% less.

**Student presence** also blends two parts. *Head count* runs on a log scale from 50 students (0 points) to 14,000 (100 points), so the biggest metros don't drown out everything else. *Local share* is the country's share of a metro's international students, with 35% or more scoring 100. The default blend is 80% head count and 20% local share. Head count favors big cities; local share keeps small college towns from being missed.

![Diagram: the worked example for Houston and Nigeria, signal strength 75 times student presence 51 gives 38, past the Respond line at 35 (mock data)](/blog/downstream/score.svg "The worked example from the demo, step by step. Mock data, default settings.")

Here's the demo's worked example, Houston and Nigeria, all mock:

| Part | Points |
|---|---|
| Jump +62%, severity 5 of 5 | 62 × 65% + 100 × 35% = 75 |
| About 1,450 students, 6% share | 60 × 80% + 17 × 20% = 51 |
| Priority score | 75 × 51 ÷ 100 = 38 |

Check in starts at 28 and Respond at 35, so Houston is **Respond**. Every step rounds to whole points, so the math shown on screen is exact and anyone can redo it by hand. Two rules sit outside the sliders: places with fewer than 50 estimated students from a country are always hidden, because small groups are easier to identify, and the score is a way to compare places, not a percentage or a probability. Scores rarely pass 60; that takes a severe, fast-rising event and a large, concentrated group of students at once.

The country signals come from Upstream, Frontier Commons' news-monitoring prototype; Downstream works on its own and uses those country-level signals. In the prototype, the signals, the student counts, the 24 metros and the 5 country scenarios are all mock.

### 2. One static HTML page

![Diagram: Vercel serves static files; the browser does all the scoring and drawing; Supabase is optional and stores only each person's own settings and ratings](/blog/downstream/architecture.svg "One page load, then everything runs in the browser.")

The whole app is a single `index.html` with no build step, plus a small sign-in script. The mock data and the U.S. and world map shapes are embedded in the page, which comes to about 522 KB. D3 7.9.0 and supabase-js 2.117.3 are copied into the project (matching the official releases byte for byte) and served from the app's own domain, so a blocked or slow third-party CDN can't break a live demo. Those files are cached for a year.

Everything runs in the browser: scoring every place, drawing both maps and building the digest. Only the view on screen renders; the others wait until you open them. Caching the flow map's world outline cut the re-render on a slider drag from about 31 ms to about 1 ms. Saved settings are checked on load, so a stale or bad value can't break the page, and if D3 fails to load, the map says so and the ranked list still works.

### 3. Maps with D3

The U.S. map uses D3's zoom: from 0.85x to 8x, and once you zoom past 2x the states switch to metro circles on their own. Circle sizes use a square-root scale, so a circle's area, not its width, tracks the number of students. The flow map uses a Natural Earth projection rotated so each country and the U.S. both fit, with curved lines whose thickness also grows with the square root of the student count.

### 4. Optional accounts and team feedback with Supabase

Without an account, settings and ratings are saved on your device. With one, they're saved to Supabase and follow you to another browser. There are only two tables, each protected by row level security so a person can read and write only their own rows. The team-wide "hit rate" (the share of flags rated useful) comes from a database function that returns totals only, never anyone's individual ratings. For now the live site runs in demo mode: accounts are built but not switched on.

That feedback loop is the point. During a semester, staff would rate each week's flagged places, and the share rated useful would guide how the assumptions get tuned.

### 5. Accessibility

The prototype had an accessibility pass with no visible change: buttons, the legend and the formula have proper names; keyboard focus rings are never clipped; dialogs and the tour keep focus inside them; list changes are announced to screen readers; the map search is a full combobox (arrow keys mark an option, Enter picks it); and each slider says what its number means ("65% jump, 35% severity", not just "65"). Five demo views were checked at phone and desktop widths and stayed pixel-identical before and after, in both Chromium and Firefox. Reduced motion, from Settings or from your device, turns animations off.

## What's next

The next step is a real dataset of students by country for every U.S. metro, from public government and university data, shown as ranges like the prototype does. Until then, everything you click in the demo is mock data.

The demo is also honest about what Downstream can't tell you: who is affected (it works with groups, never individuals), whether students share an experience (nationality isn't region, faith or family situation), cause and effect, exact numbers, or whether the news is true.

## A few lessons

- **Show the math.** A score anyone can redo by hand is a score people can question and change.
- **Mix big and small on purpose.** Head count favors big cities. Local share, one slider away, is what surfaces a college town like Lafayette.
- **Build the guardrails into the product.** Ranges instead of exact counts, a privacy floor of 50, and "places, never people" are features, not footnotes.
- **Label mock data everywhere.** Mock tags sit on the signals, the ranked list, the digest and each place panel, and the header says "Prototype with mock data" on every view.
- **Make the demo hard to break.** No build step, and the two libraries served from the app's own domain, mean fewer things can go wrong on demo day.

## Try it

**[Try the demo](https://downstream-map.vercel.app/?demo=1)**, take the one-minute tour, and drag a slider on the score page. All data is mock. I'd love to hear what you'd add, cut or question.
