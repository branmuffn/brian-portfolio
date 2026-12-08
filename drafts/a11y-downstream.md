# Accessibility check: downstream-map.vercel.app (WCAG 2.2 AA)

Date: 2026-12-08
Site: https://downstream-map.vercel.app/?demo=1 (Downstream, a map of where students may be affected by events abroad)

## How this was checked

Two passes. First, a source review of the app's repo (index.html, auth.js, config.js, 404.html at commit 0c31292), with file:line evidence and contrast ratios computed from the CSS colour tokens for the light and dark themes. Second, a live pass in a cloud Chromium browser at 1440 x 900, at 500 px wide (the browser cannot go narrower, so it stands in for a 412 px phone) and at 720 x 600 (about a 1440 x 900 screen zoomed to 200%). No Firefox was available, so Firefox-specific items come from source only. No automated scanner (axe) could reach the site. Items marked "Source" were not seen live. Nothing was changed in the repo or on the site.

## Summary

28 findings: 2 High, 14 Medium, 12 Low. 6 more items are advisory (not AA failures).

Fix these three first:

1. DS-01: keyboard focus is dropped or sent to the wrong place after lists, panels and views re-render (for example "Back to list" does not return to the place row).
2. DS-02: on phones and at 200% zoom, fixed bars leave the map about 150 px tall and the page cannot scroll; at 400% the bars take more than the whole screen.
3. DS-10: the tour (which opens first for every demo visitor) and the other dialogs do not keep keyboard focus inside, and tour step text is not announced.

## Findings

| ID | Priority | Page / area | What fails | WCAG 2.2 rule | Fix | Checked |
|---|---|---|---|---|---|---|
| DS-01 | High | Map view, Overview, Help, pagers, tour | After a selection the HTML is rebuilt and focus drops to the page or to the wrong spot ("Back to list" goes to the panel top, not the place row). | 2.4.3 Focus Order | Move focus to the matching new element (pressed button, place row, new view heading) after each re-render. | Live |
| DS-02 | High | Map view (phone, 200% zoom) | Fixed bars and `overflow:hidden` leave the map about 150 px tall at 200% and too little room at 400%, with no page scroll. | 1.4.10 Reflow | Let the map view scroll as a whole on short screens instead of fixing every bar. | Live |
| DS-03 | Medium | Map view, US map | State shapes and state totals work only with a mouse hover or click, with no keyboard or text equivalent. | 2.1.1 Keyboard; 1.1.1 Non-text Content | Add a States table or list option with each state's total. | Source |
| DS-04 | Medium | Map view, shading and symbols | Lowest shading step and tier symbols on shaded states fall well below 3:1. | 1.4.11 Non-text Contrast | Darken the start of the ramp and give tier symbols a 2 px dark outline. | Source |
| DS-05 | Medium | Map search, Help, Settings, all selects | Input and select borders and the "off" switch track are about 1.7:1. | 1.4.11 Non-text Contrast | Use a border and switch track colour of at least 3:1. | Source |
| DS-06 | Medium | Map, Overview, Help, Scope, Settings | The selected option in segmented controls and radios differs by about 1.1:1. | 1.4.11 Non-text Contrast | Mark the selected option with a 3:1 accent border or underline. | Source |
| DS-07 | Medium | Map view, country list and chips | Severity meter bars are 1.1:1 to 1.9:1 against empty bars and the card. | 1.4.11 Non-text Contrast | Outline empty bars at 3:1 and use darker filled tones. | Source |
| DS-08 | Medium | Score (How the score works) | Coloured formula words drop to 18 px below about 982 px wide and are 3.35:1 to 3.68:1. | 1.4.3 Contrast (Minimum) | Use the darker warm and teal tokens in light theme. | Source |
| DS-09 | Medium | Map search, Help glossary search | Placeholder (the only visible label) is about 3.0:1 in Firefox and 4.48:1 in Chrome. | 1.4.3 Contrast (Minimum) | Set `::placeholder` to the muted colour at full opacity. | Source |
| DS-10 | Medium | Tour, Settings, Questions, Help, place sheet | Dialogs claim `aria-modal` but Tab leaves them, and tour step text is not announced. | 2.4.3 Focus Order; 4.1.2 Name, Role, Value | Contain Tab (or make the page behind `inert`) and add `aria-describedby` to the tour card. | Live |
| DS-11 | Medium | Map view search | Arrowing through results announces nothing and `aria-expanded` stays true after closing. | 4.1.2 Name, Role, Value | Add `aria-activedescendant`, `aria-selected` and reset `aria-expanded`. | Source |
| DS-12 | Medium | Glossary terms on all pages | Definition pop-ups vanish when the pointer moves onto them and are not linked to the term. | 1.4.13 Content on Hover or Focus | Make the pop-up hoverable and set `aria-describedby` on the term. | Source |
| DS-13 | Medium | Map view and Overview map tooltips | Tooltips are live regions that announce on every mouse move and Escape does not close them. | 1.4.13 Content on Hover or Focus; 4.1.3 Status Messages | Remove `role="status"` and hide tooltips on Escape. | Source |
| DS-14 | Medium | Map and Overview zoom groups, search results | The focus outline is cut off by `overflow:hidden` on the button groups. | 2.4.7 Focus Visible | Use a negative `outline-offset` on these buttons. | Source |
| DS-15 | Medium | Map view, Overview, Score | Filter changes are silent, while the "Top places" card re-announces on every slider step. | 4.1.3 Status Messages | Add one short debounced live summary and remove `aria-live` from the card. | Source |
| DS-16 | Medium | Map view legend (phone, zoom) | Legend items cannot wrap, so the end of the long label is clipped on narrow screens. | 1.4.10 Reflow | Allow legend items to wrap below 520 px or shorten the label. | Source |
| DS-17 | Low | Map view, "About the signal" facts | Stacked "Severity", "Jump", "Sources" buttons are about 19 px tall with 2 px gaps. | 2.5.8 Target Size (Minimum) | Add row gap or padding so each target has 24 px spacing. | Source |
| DS-18 | Low | Settings, event types | Checkbox rows are about 19.5 px tall with 4 px gaps. | 2.5.8 Target Size (Minimum) | Increase the row gap to 8 px. | Source |
| DS-19 | Low | Map view, Overview map | Panning by an arbitrary amount needs a drag. | 2.5.7 Dragging Movements | Add pan buttons to the zoom groups. | Source |
| DS-20 | Low | Help and Scope tabs | Tabs lack `aria-controls`, arrow-key movement and complete tab panels. | 4.1.2 Name, Role, Value | Complete the tabs pattern or use plain pressed buttons. | Source |
| DS-21 | Low | Header brand button (desktop) | Visible "Global Events, Local Students" is not in the accessible name. | 2.5.3 Label in Name | Include the visible words in the name. | Source |
| DS-22 | Low | Map view, list and chips (after Settings change) | Dimmed but clickable country rows drop to 2.07:1 to 3.23:1. | 1.4.3 Contrast (Minimum) | Keep full-opacity text and show the state another way. | Source |
| DS-23 | Low | Map view, Previous / Next cards | On hover the small label is 4.34:1. | 1.4.3 Contrast (Minimum) | Change the hover background or use darker label text. | Source |
| DS-24 | Low | Place detail, Weekly digest, Settings | The toast and the sticky "Reset settings" bar can cover the focused control. | 2.4.11 Focus Not Obscured (Minimum) | Add scroll padding or move the toast to the top on phones. | Source |
| DS-25 | Low | Header, Overview zoom, Score scale bar | Fixed heights in clipped boxes may cut text under text spacing or text-only zoom. | 1.4.12 Text Spacing | Use `min-height` instead of `height`. | Source |
| DS-26 | Low | Tour (short screens) | On very short screens the tour card's top can go off screen with no scroll. | 1.4.10 Reflow | Clamp the card position and let it scroll inside. | Source |
| DS-27 | Low | Map view, country chips (phone) | Chips are named like "Nigeria +62%", leaving out the severity the meter shows and the "New" status shown on desktop. | 1.3.1 Info and Relationships | Add the level word and status to the chip, at least as hidden text. | Live |
| DS-28 | Low | Bottom nav (phone) | The live accessibility tree showed no current-page state on the Map button. | 4.1.2 Name, Role, Value; 1.3.1 Info and Relationships | Confirm `aria-current="page"` reaches screen readers, or add hidden "current page" text. | Live |

## Details

**DS-01 Focus lost or misplaced after re-render (High, Live)**
Live at 1440 px: after selecting Houston, the next Tab reached "Back to list" in the detail panel, which works. Pressing "Back to list" sent focus to the top of the panel (the "Only IFI locations" switch came next), not back to the Houston row. Source shows other paths rebuild the focused control with `innerHTML`: country list and chips (index.html:1375, 1381, via `selectCountry` 1606), place pane (1432, 1605), explorer countries (1541), glossary filter (1693). Pagers and "See them on the map" hide the current view (`route`, 1818-1825) without moving focus, and `endTour` hides the tour with focus inside it (1780-1784). The "Only IFI locations" switch already restores its own focus (1872).
Fix: after each re-render focus the matching new element: the pressed country button, the place row the user came from, or the new view's `<h1>` (with `tabindex="-1"`).

**DS-02 Map view does not reflow (High, Live)**
Live at 720 x 600 (200% zoom): the map got about 150 px of height and its labels rendered at about 7 px; in List mode the list was a scroll box of about 300 px. At 500 px wide, about 240 px of fixed bars sit above the content and the bottom nav takes 55 px. Source: `body{overflow:hidden}` (index.html:32), `main.is-map{overflow:hidden}` (68), `#view-map.on{height:100%}` (71), fixed mobile bars (521-566). At 320 x 256 (400% zoom) the fixed bars add up to about 284 px, more than the screen.
Fix: on short viewports let the map view scroll, for example `@media (max-height:500px){ main.is-map{overflow:auto} #view-map.on{height:auto} .mapgrid .center{min-height:60vh} }`.

**DS-03 State data is mouse only (Medium, Source)**
State paths have click and mousemove handlers but no focus, role or name (index.html:1442-1443); state totals appear only in a hover tooltip, which is skipped on touch (1521). d3-zoom has no keyboard handling. The map's text alternative points to the ranked list, which covers metros but not state totals.
Fix: add a States table or list option with each state's estimated total.

**DS-04 Map shading and symbols below 3:1 (Medium, Source)**
Light q0 `#e1f0ee` vs "no estimate" `#e3e8ea` is 1.05:1 and q1 vs the sea is 1.31:1; the legend's first swatch is 1.14:1. The "Check in" symbol on q2/q3 is 1.43:1 to 1.96:1, "Respond" on q4 is 1.75:1 (tokens index.html:24-26, classes 245-255, legend 1530). Tier shapes differ, so 1.4.1 passes for tiers.
Fix: start the ramp darker (q0 at least 3:1 against the sea) and add a 2 px `--ink` outline to every tier symbol.

**DS-05 Field borders and switch off state (Medium, Source)**
`--line-strong` `#b9c5cb` on `#fbfcfc` is 1.72:1 (dark 1.77:1) and is the only boundary of the search inputs, selects and the switch track (index.html:90, 96-99, 228, 607).
Fix: use about `#7d8b94` (light) and `#6b7d88` (dark) for borders and the off track.

**DS-06 Selected state of segmented controls and radios (Medium, Source)**
Selected chip `#fbfcfc` on track `#e8edef` is 1.15:1 (dark 1.11:1); text colour change alone is 2.97:1 (`.seg` index.html:86-88, `.radios` 448-452). Screen readers get the state; sighted low-vision users may not.
Fix: add a 2 px accent underline or border, as `.tab[aria-current]` already has (index.html:54).

**DS-07 Severity meter contrast (Medium, Source)**
Filled level-1 bar `#f0cf72` vs empty `#d5dde1` is 1.10:1, level 2 vs the surface 1.89:1, empty bars vs the card 1.34:1 (`.meter` index.html:221-223). On desktop the level word sits beside the meter; on phones it does not (see DS-27).
Fix: outline empty bars at 3:1 and use darker warm tones for low levels.

**DS-08 Score formula words (Medium, Source)**
`--warm-4 #d2623a` is 3.68:1 and `--teal-3 #3d9890` 3.35:1 on `#fbfcfc`; size `clamp(18px,1.9vw,24px)` bold falls under the large-text size below about 982 px (index.html:372-374, markup 805). Dark theme passes.
Fix: use `--warm-5 #b73f3c` and `--teal-4 #1c6a64` in light theme.

**DS-09 Placeholder contrast (Medium, Source, Firefox not tested)**
No `::placeholder` rule; inputs inherit colour (index.html:33). Firefox draws it at 54% opacity, about 3.04:1; Chrome's default is 4.48:1. The real labels are visually hidden (751, 1044), so the placeholder is the only visible label.
Fix: `::placeholder{color:var(--muted);opacity:1}` (5.43:1).

**DS-10 Dialog focus and tour announcement (Medium, Live)**
Live: the tour ("Start with a country", Step 1 of 7) opens with focus on Next, and Tab leaves the dialog to the brand button behind it. Source: no Tab handling or `inert` anywhere (index.html:1927-1931, auth.js:190-194); the tour card is `aria-modal` (1070) but has no `aria-describedby`, and each step rewrites the card (1796), so only "Next, button" is read. Settings, Questions and Help do move focus in and restore it on close.
Fix: trap Tab in open dialogs or set `inert` on `.app`, and point `aria-describedby` at the step text.

**DS-11 Search combobox (Medium, Source)**
Arrow keys only toggle a CSS class (index.html:1919-1923); no `aria-activedescendant` or `aria-selected`; `aria-expanded` stays "true" after Escape, a pick or an outside click (1910, 1922, 1926); options stay in the Tab order; result count is not announced.
Fix: add option ids, `aria-activedescendant`, `aria-selected`, reset `aria-expanded`, `tabindex="-1"` on options and a polite result count.

**DS-12 Glossary pop-ups (Medium, Source)**
`.pop{pointer-events:none}` (index.html:84) and hide on mouseout (1863-1865) make it impossible to hover the pop-up; the term button has no `aria-describedby` (1307). Escape does close it.
Fix: drop `pointer-events:none`, hide after a short delay, and set `aria-describedby="pop"` while shown.

**DS-13 Map tooltips (Medium, Source)**
`#tip` and `#extip` are `role="status"` and rewritten on every mousemove (index.html:685, 764, 1443, 1476, 1867); Escape (1928) does not hide them; hiding uses `opacity:0` only.
Fix: remove `role="status"`, add `aria-hidden="true"`, hide on Escape and use `hidden` when off.

**DS-14 Clipped focus outline (Medium, Source)**
The global ring is good (2 px accent, offset 2 px, index.html:37), but `.zoomctl`, `.exzoom` and `.results` have `overflow:hidden` (236, 138, 230), which cuts the outline.
Fix: `outline-offset:-3px` on those buttons.

**DS-15 Status messages (Medium, Source)**
Count and explorer summary change silently (index.html:1405, 1548). The whole "Top places right now" card is `aria-live="polite"` (839) and re-renders on every slider step (1641-1643).
Fix: one hidden polite live region with a short debounced summary; remove `aria-live` from the card.

**DS-16 Legend clipping (Medium, Source)**
`.legendbar .li{white-space:nowrap}` (index.html:261); the "all rising countries" label is about 400 px wide (1527-1530) inside a clipped map view (68). Widths are estimated.
Fix: let items wrap below 520 px or shorten to "Students per state".

**DS-17 Signal facts targets (Low, Source)**
`.sigfacts{gap:2px 10px;font-size:12.5px}` (index.html:214, markup 1361) gives rows about 18.75 px tall.
Fix: row gap 6 px or `padding:3px 0` on `.sigfacts .term`.

**DS-18 Settings checkboxes (Low, Source)**
`.checks{gap:4px 12px}` and 13 px labels (index.html:454-456) put row centres about 23.5 px apart.
Fix: `.checks{row-gap:8px}`.

**DS-19 Drag-only panning (Low, Source)**
d3-zoom pan is drag only (index.html:1446-1450, 1577-1582). Zoom buttons, tap-to-zoom on a state and search cover most needs.
Fix: add four pan buttons to each zoom group.

**DS-20 Tabs (Low, Source)**
Help and Scope tabs use `role="tab"` with no `aria-controls`, no arrow keys or roving `tabindex`; Help panels lack `role="tabpanel"` (index.html:878-885, 1038, 1042-1050).
Fix: complete the pattern, or switch to `aria-pressed` buttons as used elsewhere.

**DS-21 Brand button name (Low, Source)**
Visible "Downstream Global Events, Local Students", name "Downstream, go to overview" (index.html:638-641).
Fix: drop the `aria-label` and add hidden "go to overview" text.

**DS-22 Dimmed country rows (Low, Source)**
`.crow.off{opacity:.5}` and `.chip.off{opacity:.55}` (index.html:208, 555) give 2.07:1 for muted text and 3.23:1 for the name, on controls that still work.
Fix: keep full-opacity text and use the "hidden by settings" text plus a dashed border.

**DS-23 Pager hover (Low, Source)**
`.panepager button:hover` on `#dde4e7` with `#5b6a75` 11 px text is 4.34:1 (index.html:287-288).
Fix: hover with `--surface-2` and an accent border.

**DS-24 Focus covered (Low, Source)**
Fixed `.toast` (index.html:482) can sit over rating buttons near the bottom for 3.4 s; sticky `.sreset` (444) can cover the last Settings checkboxes. Needs a live check.
Fix: bottom `scroll-padding` while the toast shows, or top placement on phones; `scroll-padding-bottom` on `.mbody`.

**DS-25 Text spacing (Low, Source)**
Fixed heights inside clipped boxes: `.top{height:52px}` (index.html:47), `.exzoom button{height:28px}` (138-139), `.scale .bar2{height:22px}` (330-331). Not confirmed live.
Fix: `min-height` instead of `height`.

**DS-26 Tour off screen (Low, Source)**
`cy=vh-ch-12` goes negative when the screen is shorter than the card (index.html:1799). Escape still closes the tour.
Fix: clamp `cy` to at least 12 and add `max-height:calc(100vh - 24px);overflow:auto`.

**DS-27 Country chip names (Low, Live)**
Live at 500 px: chips are named like "Nigeria +62%". Source: the chip holds only the name, an `aria-hidden` meter and the change (index.html:1380, meter 1317), while desktop rows also print the level word and the "New" tag (1373, 1320).
Fix: add the level word and status to the chip, visible or as `.sr` text ("Severe, new").

**DS-28 Bottom nav current page (Low, Live)**
Live at 500 px: the Map button showed no current-page state. Source does set `aria-current="page"` on bottom-nav buttons in `route()` (index.html:1822), so this may be a limit of the browser's snapshot; confirm with a screen reader. The visual cue is a colour change only (525).
Fix: confirm the state is exposed; if not, add hidden "current page" text to the active button.

## What passes

- Map image has a good text alternative that points to the ranked list (live).
- Place list buttons have clear names (live).
- Zoom buttons and other icon-only buttons are labelled (live and source).
- Skipping the tour announces "Tour finished..." through a status region (live).
- Selecting a place moves keyboard progress into the detail panel (live).
- `lang="en"`, a page title, and a viewport that allows zoom (index.html:5).
- Focus ring colour is 7.6:1 to 10.1:1 in both themes; outlines are only hidden for mouse focus (index.html:36-37).
- Body and muted text pass 4.5:1 on their normal backgrounds in both themes.
- Selects, sliders, both searches and Settings groups have programmatic labels; tables use `th scope="col"`.
- Landmarks, labelled navs and labelled view sections are present; pressed and selected states are exposed.
- Settings, Questions and Help dialogs have names, move focus in, restore it on close and close with Escape.
- Tier symbols differ by shape, and every list row prints the tier name.
- Every place on the maps is also in a keyboard list, so tiny map targets meet 2.5.8 through the equivalent-control exception; main buttons are 24 px or more.
- Reduced motion is respected, by system setting and in-app setting (index.html:584-589, 1306).

## Not required by AA, worth doing

- Set `document.title` per view in `route()` (index.html:6, 1818-1825) so history and tab lists say which view is open.
- Add a visually hidden `<h1>` to the Map view, which starts at h2 (index.html:735-769).
- Leave Ctrl+scroll and pinch to the browser over the maps (`touch-action:none` at index.html:241; d3-zoom filter 1446-1447, 1578).
- Add `aria-valuetext` to the score sliders, and show the mock-data pill and disabled "Campuses" explanations as visible text rather than `title` only (index.html:650, 755, 828-831).
- Add `role="group"` to `#legendbar` and remove or fix the `aria-label` on the `.formula` div, which most screen readers ignore (index.html:766, 805).
- Raise the Overview flow-map land, US fill and arc contrast toward 3:1 (index.html:142-148); the list beside it already carries the same data.
