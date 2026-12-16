# Accessibility check: briantea.vercel.app (WCAG 2.2 AA)

Date: 2026-12-08

## How this was checked

Two passes. First, a source review of the site's repo (Next.js and Tailwind), with file:line evidence for each finding and colour contrast computed by script. Second, a live pass in a cloud Chromium browser at 1440 x 900, at 500 px wide (the browser cannot go narrower, so it stands in for a 412 px phone) and at 720 x 600 (about a 1440 x 900 screen zoomed to 200%). No Firefox was available, so Firefox-specific items are from source only. No automated scanner (axe) could reach the site. Nothing was changed in the repo or on the site.

Note on 200% zoom: a real 1440 x 900 laptop at 200% gives a window about 720 x 400 to 450 px, which switches on the site's `land:` layout (height 540 px or less). The 720 x 600 live window was taller than that, so items that depend on `land:` (BT-07, BT-09) are from source only.

## Summary

11 findings: 1 High, 2 Medium, 8 Low. 6 more items are best practice only (see the last list).

Fix first:
1. BT-01: the fixed bottom bar hides the focused link when keyboard users tab on phones, tablets and zoomed windows.
2. BT-02: desktop sidebar tick links are about 34 x 10.6 px and touch each other, below the 24 px minimum.
3. BT-03: the linked resume PDF has no tags or language, so screen readers get no structure.

## Findings

| ID | Priority | Page / area | What fails | WCAG 2.2 rule (number and name) | Fix (one line) | Checked |
|---|---|---|---|---|---|---|
| BT-01 | High | Whole page, bottom bar layout (below 1024 px wide) | The fixed bottom bar fully covers the link that has keyboard focus. | 2.4.11 Focus Not Obscured (Minimum) | Add `scroll-padding-bottom` equal to the bar height plus safe area. | Live |
| BT-02 | Medium | Desktop sidebar, project and job ticks | Tick links are about 34 x 10.6 px with no gap between them. | 2.5.8 Target Size (Minimum) | Make each tick link 24 px tall or add a 14 px gap. | Live |
| BT-03 | Medium | Resume links (header, Contact) | The resume PDF is untagged and has no document language. | 1.3.1 Info and Relationships; 3.1.1 Language of Page | Re-export from Word as a tagged PDF and set the language to English. | Source |
| BT-04 | Low | Experience timeline headings | Each job heading's name includes the button text, for example "TD Bank Show details: TD Bank". | 1.3.1 Info and Relationships | Move the toggle button out of the `h3`. | Live |
| BT-05 | Low | Desktop sidebar tick names | The name shown on hover vanishes when the pointer moves onto it and Escape does not hide it. | 1.4.13 Content on Hover or Focus | Drop `pointer-events-none` from the name and hide it on Escape. | Source |
| BT-06 | Low | "In progress" note, OnBoard and Downstream panels | The pulsing dot animates forever with no way to pause it. | 2.2.2 Pause, Stop, Hide | Limit the ping to a few cycles or remove it. | Source |
| BT-07 | Low | Header, laptop at 200% zoom (`land:` layout) | The headline line and, at very short heights, the location line are hidden. | 1.4.4 Resize Text | Keep the headline visible in the `land:` layout. | Source |
| BT-08 | Low | Project panels, zoomed screenshots | A zoomed screenshot can only be panned with a mouse or finger. | 2.1.1 Keyboard | When zoomed, let arrow keys move the view instead of changing slides. | Source |
| BT-09 | Low | Header in `land:` layout | Header is a fixed-height box with overflow hidden, so larger text may be clipped. | 1.4.12 Text Spacing; 1.4.4 Resize Text | Use `overflow-y-auto` instead of `overflow-hidden`. | Source (unconfirmed) |
| BT-10 | Low | Project panels, desktop | The panel's auto-fit shrinks text, which partly undoes Firefox "Zoom text only". | 1.4.4 Resize Text | Skip the shrink step when the root font size is enlarged. | Source (no Firefox) |
| BT-11 | Low | Phone bottom bar at 320 px | With text spacing increased, the four labels likely run off-screen. | 1.4.12 Text Spacing; 1.4.10 Reflow | Allow wrapping or use short labels such as "Work". | Source (estimate) |

## Details

**BT-01 (High): focus hidden under the bottom bar.**
Evidence: `BottomNav` is `fixed inset-x-0 bottom-0 z-30`, about 54 px tall plus safe area (app/side-nav.tsx:37-40, 49). No `scroll-padding` exists in the project. Live at 720 x 600: the Email link's focus ring sat almost fully under the bar and the page did not scroll. Raised from Medium because it stops keyboard users at zoom and on tablets.
Fix: `html { scroll-padding-bottom: calc(4rem + env(safe-area-inset-bottom)); }` inside a `max-width: 1023.98px` query (not needed in `land:`, where the bar is hidden).

**BT-02 (Medium): sidebar tick targets too small.**
Evidence: tick links are `h-2.5 w-8` (10.6 x 34 px at 17 px per rem) in a `ul` with no spacing (app/side-nav.tsx:220, 234). 7 project and 4 job ticks. No other desktop control jumps to a single project or job. Live at 1440 px: ticks are visibly small.
Fix: `h-6` on each link with the 3 px bar centred, or `gap-y-3.5` between ticks.

**BT-03 (Medium): untagged resume PDF.**
Evidence: public/Brian-Tea-Resume.pdf is PDF 1.3 from macOS Quartz (Word, Print to PDF). StructTreeRoot 0, MarkInfo 0, /Lang 0. Linked at app/page.tsx:356, 375-380, 420-427. Also affects 1.3.2 Meaningful Sequence.
Fix: Word, File > Save As > PDF with "Document structure tags for accessibility" ticked; set language to English.

**BT-04 (Low): heading names include button text.**
Evidence: in app/timeline-item.tsx:47-66 the toggle button (label at line 54) sits inside the `h3`. Live: screen-reader heading list reads "TD Bank Show details: TD Bank". Also weakens 2.4.6 Headings and Labels.
Fix: wrap the `h3` and the button in a flex `div` so the heading holds only the org name.

**BT-05 (Low): tick names not hoverable or dismissible.**
Evidence: `.tick-name` is `pointer-events-none absolute left-full ... z-10 bg-navy` (app/side-nav.tsx:244-252); the code comment (245-246) says it can reach page content at 1024 px. Nav handlers (182-183) have no keydown.
Fix: remove `pointer-events-none` so hovering the name keeps it open, and hide it on Escape.

**BT-06 (Low): endless pulsing dot.**
Evidence: `motion-safe:animate-ping` at app/page.tsx:146-149. Only the OS reduced-motion setting stops it, which does not count as a pause control.
Fix: `animation-iteration-count: 3`, or remove the ping.

**BT-07 (Low): headline hidden at 200% zoom.**
Evidence: headline paragraph is `land:hidden` (app/page.tsx:328); location line hides at height 350 px or less (page.tsx:329); variant in globals.css:4-8. Not seen live because the 720 x 600 window was above the 540 px `land:` cutoff.
Fix: show the headline as a smaller line in the `land:` layout.

**BT-08 (Low): zoomed screenshots not pannable by keyboard.**
Evidence: panning is pointer-only (app/zoom-image.tsx:39-49); Enter or Space always zooms at the centre (60-65); arrow keys change slides (app/gallery.tsx:65-68).
Fix: when zoomed, arrow keys move the zoom origin and stop propagation.

**BT-09 (Low): `land:` header may clip larger text.**
Evidence: `land:h-dvh land:overflow-hidden` on the sticky header (app/page.tsx:317). Estimated content is about 270 px in a 400 px window, so this is a risk, not a confirmed failure. The same links also appear in Contact.
Fix: `land:overflow-y-auto`.

**BT-10 (Low): panel auto-fit shrinks enlarged text.**
Evidence: `fit()` sets CSS `zoom` down to 0.8 at 1024 px and up (app/clickable-card.tsx:39, 83-87). Page zoom at 200% drops below 1024 px, so it is fine; Firefox "Zoom text only" keeps the width and gets shrunk back. Panel keeps `overflow-auto` (line 202).
Fix: skip the zoom step when the root font size is above 17 px, or let the panel scroll.

**BT-11 (Low): bottom bar at 320 px with text spacing.**
Evidence: four uppercase 13 px mono labels, `justify-between`, no wrap (app/side-nav.tsx:41, 49). Estimated 312 of 320 px used; 0.12 em letter spacing adds about 37 px.
Fix: `flex-wrap`, or set the existing `short` field (side-nav.tsx:7), for example "Work".

## What passes

- Text contrast: every text pair is 6.29:1 or better (body 10.53:1, muted 7.46:1, accent 10.11:1). Focus ring is 8.5:1 or better on every background.
- Skip link "Skip to content" works and is visible on focus (confirmed live at 1440 px).
- Amber `:focus-visible` outline on all controls (globals.css:39-43); clear in the live pass.
- Project cards: "View details" button appears on focus (live). Panel is a native modal dialog; focus lands on Close and Escape closes it (live at 500 px); focus returns to the opener.
- Phone scroll rail is a single "Page outline" button (live) that opens a dialog; drag has a tap alternative (2.5.7).
- Timeline toggles have `aria-expanded`, `aria-controls` and a 47 px target.
- `lang="en"`, page title, no zoom lock in the viewport meta.
- All images have useful alt text; decorative icons are hidden from screen readers.
- One `h1`, `h2` per section, labelled nav landmarks, `aria-current` on the active section (not colour alone).
- Other targets pass 2.5.8: header and Contact links about 46 px, bottom bar items about 53 px, panel arrows 47 px, card arrows 38 px.
- Reduced-motion is respected for scrolling, transitions and panel animations.
- Reflow at 320 px (from source): long email breaks, links wrap, panels scroll.
- No auto-advancing carousel, no timeouts, no forms.

## Not required by AA, worth doing

- Focus order: on phones and zoomed windows, Tab goes skip link, then the bottom bar, then the header (confirmed live at 720 x 600). Render the bar and rail after `main` in the DOM (app/page.tsx:311-313).
- New-tab links give no cue to screen readers; add hidden "(opens in new tab)" and "(PDF)" text (app/page.tsx:43, app/glyph.tsx:21).
- Low-contrast borders: phone rail sub-ticks are 1.99:1 (app/scroll-rail.tsx:171) and card/button borders are 1.41:1 (globals.css:14); raise to about 3:1.
- Zoom toggle changes both its label and `aria-pressed`, so it reads "Zoom out ..., pressed"; keep one or the other (app/zoom-image.tsx:31-32).
- Repeated names: every carousel is "Screenshots" with "Previous/Next screenshot"; add the project name (app/gallery.tsx:62, 81-86).
- Smaller items: footer sits inside `main` (page.tsx:447); "See my projects ↓" reads the arrow aloud (page.tsx:382); phone Features arrows have no live counter (gallery.tsx:144-149); some font sizes are in px; phone card text is about 10 px; at 400% zoom the fixed bar and rail take a large share of the screen (side-nav.tsx:37-40, scroll-rail.tsx:160).
