# Accessibility check: scribe-bot.vercel.app (WCAG 2.2 AA)

Date: 2026-12-08

## How this was checked

Source review of the demo repo (branmuffn/scribe-bot-demo), with file:line evidence for each finding. Colour pairs were worked out from the CSS tokens in light and dark themes. A live pass then ran in a cloud Chromium browser at 1440 x 900 and at 500 px wide (the browser cannot go narrower, so 500 px stands in for a 412 px phone). No Firefox was available, so Firefox-specific items come from source only. No automated scanner (axe) could reach the site. Nothing was changed, apart from one demo task marked done to see the Undo bar (the demo resets on its own). Paths below are relative to `scribe_bot/web/`.

## Summary

- High: 5
- Medium: 15
- Low: 18
- Total: 38 (9 confirmed live, 29 from source)

Fix these three first:

1. SB-04: after Done (and other in-place buttons) focus falls to the page body, so keyboard users restart from the top (confirmed live).
2. SB-02: the Undo bar disappears after about 6 seconds and cannot be reached by keyboard or screen reader in time (confirmed live).
3. SB-05: single-key shortcuts (Space, k, j, e, c, /, g then letter) fire from anywhere and cannot be turned off (confirmed live).

## Findings

| ID | Priority | Page / area | What fails | WCAG 2.2 rule | Fix | Checked |
|---|---|---|---|---|---|---|
| SB-01 | High | /tasks, / (Today), /conversations/[id], /people/[id] | Each task and note row has a hidden 1 px tab stop, so its focus ring cannot be seen. | 2.4.7 Focus Visible | Make the row's actions control a visible "More actions" button. | Source |
| SB-02 | High | All pages (Undo bar after Done, Delete, Trash, Merge) | Undo bar hides after about 6 s, sits last in the DOM, and is not announced on full page loads. | 2.2.1 Timing Adjustable; 4.1.3 Status Messages | Keep it until dismissed (at least 20 s), pause on focus, inject text after load. | Live |
| SB-03 | High | /conversations/[id], /tasks, /people/[id] ("Who is it?" picker) | The picker sheet opens but focus stays behind it and never returns on close. | 2.1.1 Keyboard; 2.4.3 Focus Order; 4.1.2 Name, Role, Value | Focus the sheet's search box, keep Tab inside, return focus to the select. | Source |
| SB-04 | High | /tasks, / (Today), /conversations/[id], /review, /inbox | After Done, Keep, Delete and similar buttons, focus drops to the page body. | 2.4.3 Focus Order | After each swap, move focus to the row's next control or the section heading. | Live |
| SB-05 | High | All pages on a computer | Single-key shortcuts fire from anywhere and cannot be turned off or remapped. | 2.1.4 Character Key Shortcuts | Add a Settings switch to turn shortcuts off, or require a modifier key. | Live |
| SB-06 | Medium | All pages with inputs, task Done circle, Quick settings | Field, select and Done circle borders are 1.4:1 to 2.2:1 against the background. | 1.4.11 Non-text Contrast | Use a darker border token that reaches 3:1 in both themes. | Source |
| SB-07 | Medium | Desktop top search bar, right-click menus, people picker search | Focus is shown only by a faint background change (1.09:1 to 1.40:1). | 2.4.7 Focus Visible | Keep the global 3 px focus outline on these controls. | Source |
| SB-08 | Medium | Task sheet (Due, Who), note sheet, Remind me, Inbox "Process at" | Native date and select inputs are invisible (opacity 0), so their focus ring is too. | 2.4.7 Focus Visible | Draw the focus outline on the visible row when the hidden input has focus. | Source |
| SB-09 | Medium | Phone drawer (all pages under 960 px) | Opening the ☰ drawer does not move focus, trap Tab, or report expanded state. | 2.4.3 Focus Order; 4.1.2 Name, Role, Value | Focus the first link, set aria-expanded, make the page inert, return focus on close. | Source |
| SB-10 | Medium | All pages on first visit (welcome card), / and talk pages (tour) | Welcome dialog does not take focus, sits last in tab order, and closing it drops focus to the body. | 2.4.3 Focus Order; 4.1.3 Status Messages | Use a native dialog with showModal() and focus its first button. | Live |
| SB-11 | Medium | All pages at phone width, talk pages | Fixed tab bar, + button, Undo bar and audio player can cover the focused control. | 2.4.11 Focus Not Obscured (Minimum) | Add scroll-padding-bottom on phone and more scroll-padding-top on talk pages. | Source |
| SB-12 | Medium | /conversations, /people, /tasks, /inbox (select mode) | Row checkboxes are spans that cannot be reached by keyboard and all share one name. | 2.1.1 Keyboard; 4.1.2 Name, Role, Value | Use real checkboxes named "Select: (title)". | Source |
| SB-13 | Medium | /conversations/[id] (Speakers sheet), task, note, Today and Inbox sheets | Panels marked as dialogs open without moving focus into them. | 2.4.3 Focus Order | Focus the sheet's heading or Close button and return focus on close. | Source |
| SB-14 | Medium | Task sheet and note sheet (/tasks, Today, talk, /people/[id]) | Task and note titles can only be edited by tap or double-click. | 2.1.1 Keyboard | Add an Edit button in the sheet head. | Source |
| SB-15 | Medium | /conversations/[id] (speaker bar) | White speaker names on gold, green, orange and cyan are 2.94:1 to 3.68:1. | 1.4.3 Contrast (Minimum) | Darken those four speaker colours or use dark text. | Source |
| SB-16 | Medium | /tasks, Today, Talks, /status (light mode) | Warning and private badges are 4.42:1 at 12 px. | 1.4.3 Contrast (Minimum) | Set light --warn to #92400e. | Source |
| SB-17 | Medium | Sidebar and phone tab bar counts (dark mode) | White numbers on light red are 2.77:1. | 1.4.3 Contrast (Minimum) | Use dark text or a darker red badge in dark mode. | Source |
| SB-18 | Medium | /status tiles, / (Processing card), /conversations/[id] while processing | Content refreshes every 10 to 20 s with no pause and destroys the focused tile. | 2.2.2 Pause, Stop, Hide; 2.4.3 Focus Order | Add a Pause updates switch and give tiles stable ids. | Source |
| SB-19 | Medium | /conversations, /people, /tasks, /inbox (list search and filter) | New result counts after typing are not announced. | 4.1.3 Status Messages | Write "N found" into a hidden status region after each update. | Source |
| SB-20 | Medium | Today, /tasks (Keep button) | Visible text "Keep" is not part of its accessible name "Still need it". | 2.5.3 Label in Name | Name it "Keep: (task title)". | Source |
| SB-21 | Low | /people, /people/[id], Today, task rows | White initials on amber, green and cyan avatars are 3.19:1 to 3.68:1. | 1.4.3 Contrast (Minimum) | Darken those three avatar colours. | Source |
| SB-22 | Low | Dark mode: /tasks, Today checklist, pick mode, picker letter rail | White check marks on light green or light blue are about 1.8:1. | 1.4.11 Non-text Contrast | Use a dark ink colour for the check glyph in dark mode. | Source |
| SB-23 | Low | /tasks (talk link, done task text, pending tag) | Faded secondary text is 3.34:1 to 4.32:1. | 1.4.3 Contrast (Minimum) | Drop the opacity and use the muted colour at full strength. | Source |
| SB-24 | Low | Phone lists while swiping (Talks, Tasks, Inbox) | White swipe labels on amber, green and red are 3.06:1 to 4.38:1. | 1.4.3 Contrast (Minimum) | Darken the swipe colours. | Source |
| SB-25 | Low | /costs (bars), /conversations/[id] (speaker bar and dots) | Some chart and speaker colours are under 3:1 and narrow segments rely on colour alone. | 1.4.11 Non-text Contrast; 1.4.1 Use of Color | Use per-theme colours that reach 3:1 and keep a visible legend. | Source |
| SB-26 | Low | /conversations, /tasks, /people (checkboxes, pick ring) | Checkbox and pick ring borders are 2.52:1 to 2.88:1. | 1.4.11 Non-text Contrast | Use a darker border mix. | Source |
| SB-27 | Low | /conversations/[id], /people/[id], long lists (outline rail) | The right-edge outline rail is 1.74:1 on computers. | 1.4.11 Non-text Contrast | Raise its resting opacity or darken the ticks. | Source |
| SB-28 | Low | Desktop reading pane (/conversations, /people, Today, Inbox, Tasks) | Pane size changes only by dragging the divider. | 2.5.7 Dragging Movements | Make the divider focusable with arrow keys, or add size buttons. | Source |
| SB-29 | Low | /tasks (Open/Closed), phone drawer, sidebar More list | The current item is shown only by colour class, with no aria-current. | 1.3.1 Info and Relationships | Add aria-current to the active link. | Source |
| SB-30 | Low | /costs and /conversations/[id] folds, sidebar, error page, /settings pages | Headings inside fold summaries are lost, sidebar is not a nav, error page has no h1, Settings pages share one title. | 1.3.1 Info and Relationships; 2.4.2 Page Titled | Fix the heading markup, use nav, add an h1, name each Settings page. | Source |
| SB-31 | Low | Desktop folded sidebar, /status and /costs tiles | Hover peek cannot be closed with Escape, and tile details live only in a tooltip. | 1.4.13 Content on Hover or Focus | Close the peek on Escape and show tile details as text. | Source |
| SB-32 | Low | All list pages at 320 px or 200% zoom | Wide content is clipped, titles cut to one line, and the /status ranges table does not scroll. | 1.4.10 Reflow | Let titles wrap and put the ranges table in a scroll wrapper. | Source |
| SB-33 | Low | "Who is it?" picker (letter rail) | Letter buttons are about 15 x 19 px with no gap. | 2.5.8 Target Size (Minimum) | Make each letter at least 24 px tall or hide the rail on short lists. | Source |
| SB-34 | Low | / (Today, "Late promises to you") | Every Nudge button is named only "Nudge", with no task or person. | 2.4.6 Headings and Labels; 2.4.4 Link Purpose (In Context) | Name it "Nudge (person) about (task)". | Live |
| SB-35 | Low | /conversations/[id], /tasks (task and decision rows) | Links read only "line 6" with no talk or item. | 2.4.4 Link Purpose (In Context) | Add context, such as "Line 6 of (talk title)". | Live |
| SB-36 | Low | Header status ring (all pages while processing) | Its accessible name keeps an old percentage while the visible number updates. | 4.1.2 Name, Role, Value | Refresh the label with the ring, or put the number in the name's text. | Live |
| SB-37 | Low | /tasks, Today, /conversations/[id], /people/[id] (task rows and People notes) | Stray "Who?" option elements show in the accessibility tree outside any listbox. | 4.1.2 Name, Role, Value; 1.3.1 Info and Relationships | Keep closed sheets' selects out of the tree (hidden or inert). | Live |
| SB-38 | Low | /conversations/[id] (Summary: Short and Detailed) | The two view buttons show which is on only by style, with no pressed state. | 4.1.2 Name, Role, Value | Add aria-pressed (or tab roles with aria-selected). | Live |

## Details

**SB-01 (High): hidden tab stop on every row.**
Each row has `<summary class="sr-only">Actions: (title)</summary>` (templates/macros.html:222, :284). `.sr-only` clips it to 1 px (static/app.css:82), so the focus ring is invisible on a real tab stop.
Fix: show it as a visible icon button, or unclip it on `:focus-visible` with the normal outline.

**SB-02 (High): Undo bar too short.**
static/app.js:411-416 hides the bar with `setTimeout(..., 6000)`. Live: after Done on a Today task, "Marked done" with Undo was gone within about 6 to 7 s. The bar is `role="status"` rendered server side at the end of the page (templates/base.html:109-117), so it is not announced on full page posts. A code comment says Undo still works after a reload for 10 minutes, but nothing on screen says so.
Fix: keep it until dismissed or at least 20 s, never hide while focused or hovered, insert its text after load.

**SB-03 (High): "Who is it?" picker focus.**
The sheet is built and appended to `<body>` (static/app.js:2512-2519); open has no focus call (:2552-2563); close does not return focus (:2551). The search box is named only by its placeholder.
Fix: focus `.pp-q` on open, keep Tab inside, return focus to the select, add an aria-label to the search box.

**SB-04 (High): focus lost after in-place updates.**
The `hx()` macro swaps the whole section with `hx-swap="outerHTML"` (templates/macros.html:149-152); the buttons have no id (:201-202), and no script restores focus. Live: after Done on Today, focus went to the page body.
Fix: give buttons stable ids and, on `htmx:afterSettle`, focus the row's next control or the section heading.

**SB-05 (High): shortcuts cannot be turned off.**
One document keydown handler runs Space, j, k, e, c, /, ? and "g then letter" whenever focus is not in a text field (static/app.js:226-260). Live: "?" lists them and offers no way to turn them off or remap them; templates/settings.html has no switch.
Fix: a Settings switch to turn single-key shortcuts off, or require Alt.

**SB-06 (Medium): faint field borders.**
`--line-strong` is the only boundary for inputs, selects, the Done circle and radios (static/app.css:182-183, :903, :1787, :1771-1772). Light #d6d3d1 on #ffffff is 1.49:1; dark #57504b on #262220 is 1.99:1.
Fix: a border token such as light #8a8480 (3.5:1) and dark #7a726c.

**SB-07 (Medium): weak focus on search, menus, picker.**
`outline: none` at static/app.css:1753, :1756 (desktop search), :1977 (`.ctx-item`), :1584 (`.pp-q`). Only a background shift remains (1.09:1 to 1.40:1).
Fix: keep the global 3 px `var(--focus)` outline.

**SB-08 (Medium): invisible native pickers.**
`.qp-native` has `opacity: 0` (static/app.css:1246) and covers the row (templates/macros.html:234, :236, :39, :290, :293), so its outline is drawn invisibly.
Fix: `.ts-pick:has(.qp-native:focus-visible), .qp-row:has(.qp-native:focus-visible) { outline: 3px solid var(--focus) }`.

**SB-09 (Medium): phone drawer.**
Button at templates/base.html:76 has no aria-expanded; drawer at :86-98 is not a dialog; static/ui.js:195-199 opens and closes with no focus calls.
Fix: focus the first link, set aria-expanded, make the page inert, return focus to ☰.

**SB-10 (Medium): welcome card and tour.**
Both are `role="dialog"` divs after `<main>` (templates/base.html:119-141), shown without focus (static/app.js:328-345, :363-371). Live: on first visit focus stayed on the body, the first Tab went to the Skip link, the dialog was last in tab order, and "Look around" closed it with focus dropped to the body. Escape and ✕ do close both.
Fix: native `<dialog>` with `showModal()`, focus its first button, return focus to where the user was.

**SB-11 (Medium): fixed bars cover focus.**
Only `scroll-padding-top` is set (static/app.css:66). Fixed tab bar (:114-116), + button (:813), Undo bar (:455) and sticky player (:283) can hide the focused item. Live at 500 px the tab bar is fixed; covering of a focused item was not tested.
Fix: `html { scroll-padding-bottom: 96px }` on phone, larger top padding on talk pages.

**SB-12 (Medium): select checkboxes.**
`<span role="checkbox">` with no tabindex and click handlers only (templates/macros.html:342, :200; templates/people.html:92; static/app.js:1530-1541). All are named "Select" or "Pick". In /inbox the checkbox is inside a `<summary>` (templates/inbox.html:68).
Fix: real `<input type="checkbox">` named per row; move the Inbox one out of the summary.

**SB-13 (Medium): sheets without focus.**
Speakers sheet (templates/conversation.html:73-82; static/ui.js:280-292) and task, note, Today and Inbox sheets (templates/macros.html:224, :285; templates/today.html:45; templates/inbox.html:82) carry `role="dialog"` but never take focus.
Fix: focus the heading or Close on open and return focus on close, or drop the dialog role.

**SB-14 (Medium): pointer-only title edit.**
`<b class="ts-title" data-edit-tap>` is not focusable (templates/macros.html:228, :287); edit starts on dblclick only (static/app.js:499-509).
Fix: add an Edit (✎) button that calls the same edit function.

**SB-15 (Medium): speaker bar names.**
`.sp-lab` is 11.5 px bold white (static/app.css:1895) on #ca8a04 (2.94:1), #16a34a (3.30:1), #ea580c (3.56:1), #0891b2 (3.68:1). Seen live at 500 px (white on orange and blue); ratios from code.
Fix: #a16207, #15803d, #c2410c, #0e7490, or dark text.

**SB-16 (Medium): warning badges.**
`.badge-warn` and `.badge-private`: #a16207 on #fef3c7 is 4.42:1 at 12 px (static/app.css:20-21, :203, :206). Dark mode passes.
Fix: light `--warn` #92400e (about 6.4:1).

**SB-17 (Medium): dark red counts.**
White on dark `--bad` #f87171 is 2.77:1 (static/app.css:39, :123, :131).
Fix: #450a0a text (6.1:1) or a darker badge red such as #b91c1c.

**SB-18 (Medium): auto-refresh.**
`hx-trigger="every 10s"` with outerHTML (templates/_machine.html:5-6); 15 s and 20 s polls in _progress.html:3, _talks_now.html:3, conversation.html:181, _ring.html:3. Tiles have no id (macros.html:377), so focus is lost on each swap.
Fix: a Pause updates switch, stable ids, or swap only the values.

**SB-19 (Medium): silent filtering.**
Search and filter swap `#content` (templates/macros.html:461, :476) with no live region for the result count.
Fix: a hidden `role="status"` outside `#content` that says "N talks found".

**SB-20 (Medium): Keep label.**
Visible "Keep", `aria-label="Still need it: (title)"` (templates/macros.html:219).
Fix: `aria-label="Keep: {{ t.title }}"`.

**SB-21 (Low): avatars.**
12 px white initials on #d97706, #16a34a, #0891b2 (templates/macros.html:21-22; static/app.css:896). Avatars are aria-hidden with the name beside them.
Fix: #b45309, #15803d, #0e7490.

**SB-22 (Low): dark-mode check marks.**
#fff on #4ade80 is 1.74:1 and on #93c5fd is 1.80:1 (static/app.css:905, :1374-1375, :836-838, :1199-1202, :1604). The filled circle still shows state.
Fix: dark ink for the glyph in dark mode.

**SB-23 (Low): faded text.**
Opacity on muted text: 4.13:1, 4.32:1 and 3.34:1 (static/app.css:1034, :1641-1642, :2567).
Fix: remove the opacity.

**SB-24 (Low): swipe labels.**
static/app.css:1400-1409: amber 3.06:1, green 3.49:1, red 4.23:1 (light); amber 3.96:1, green 4.38:1 (dark).
Fix: darker swipe colours such as #b45309, #15803d, #c81e1e.

**SB-25 (Low): chart and speaker colours.**
Gold #ca8a04 on #fff 2.94:1; dark-mode speaker and cost colours 2.60:1 to 2.93:1 (static/app.css:273, :2488-2489; templates/costs.html:24-28). Labels hide under 30 px (app.css:1897). The bar's aria-label and the "Every call" table help.
Fix: per-theme colours at 3:1 or more and a visible legend.

**SB-26 (Low): checkbox borders.**
`.row-cb` #999897 on #fff is 2.88:1; pick ring 2.52:1 (static/app.css:1944, :834-836, :1060-1062).
Fix: mix 60% ink instead of 45% and 40%.

**SB-27 (Low): outline rail.**
Opacity .45 on fine pointers gives 1.74:1 (dark 2.28:1) (static/app.css:789, :2067).
Fix: resting opacity about .8.

**SB-28 (Low): drag-only pane resize.**
`role="separator"` with no tabindex (templates/base.html:165); pointer handlers only (static/ui.js:143-154, :897-906).
Fix: focusable separator with arrow keys, or wider and narrower buttons.

**SB-29 (Low): current item.**
Only class "on" (templates/tasks.html:9-11; base.html:89, :61). Tab bar, main sidebar list and Settings nav already set aria-current.
Fix: add `aria-current="page"`.

**SB-30 (Low): structure.**
`<h2>` inside `<summary>` (costs.html:46, :84; conversation.html:261, :273, :282, :308); sidebar is `<aside aria-label="Main">` (base.html:50); error.html:7 has no h1; every Settings page is titled "Settings · Scribe Bot" (settings.html:3). Also aria-label on plain spans (base.html:159) and aria-checked on buttons (tasks.html:67, people.html:83).
Fix: heading text in the summary without h2, `<nav>`, an h1, page-specific titles, role="switch" where needed.

**SB-31 (Low): hover content.**
Folded sidebar peek opens on mouseover and ignores Escape (static/ui.js:22-32). Stat tiles are `div tabindex="0"` with details only in `title` (templates/macros.html:377).
Fix: Escape closes the peek; show tile details as visible text.

**SB-32 (Low): reflow.**
`overflow-x: clip` on html and body (static/app.css:1470); one-line ellipsis titles (:860-862, :1345-1346); `table.ranges` not in `.table-wrap` (templates/status.html:26). Not tested live below 500 px or at 200% zoom.
Fix: let titles wrap to two lines and wrap the table.

**SB-33 (Low): letter rail.**
About 15 x 19 px with no gap (static/app.css:1600-1601). The search box above may count as the equivalent control.
Fix: at least 24 px per letter, or hide the rail on short lists.

**SB-34 (Low): Nudge buttons.**
Live: each button is named just "Nudge". Source: templates/today.html:108-109 (visible text only, the context is in a `title`).
Fix: `aria-label="Nudge (person) about (task)"`, keeping "Nudge" first for Label in Name.

**SB-35 (Low): "line 6" links.**
Live: transcript links read "line 6" alone. Source: `line_link` macro (templates/macros.html:159-162), used on task rows (:215) and decision rows (:311).
Fix: add hidden context, such as "Line 6 of (talk title), (task)".

**SB-36 (Low): stale status ring name.**
Live: name "Status: 17% processed" while the ring showed 19. The label is on the `<summary>` (templates/macros.html:68), but only the inner ring (templates/_ring.html) is swapped every 20 s, so the name never updates.
Fix: include the summary in the swap, or build its name from the ring's own text.

**SB-37 (Low): stray "Who?" options.**
Live: `option "Who?" [selected]` shows outside any listbox on every task row and People note. Source: hidden selects with `<option value="">Who?</option>` (templates/macros.html:236, :290). Not tested with a screen reader; raise to Medium if one reads them in browse mode.
Fix: keep closed sheets' contents out of the tree (`hidden` or `inert`) until opened.

**SB-38 (Low): Short and Detailed state.**
Live: two buttons in a nav with no pressed state. Source: templates/conversation.html:198-200 sets only class "on"; static/app.js:1890-1892 toggles the class.
Fix: toggle `aria-pressed` with the class.

## What passes

- `lang="en"` on the page and a skip link that shows on focus (templates/base.html:11, :38).
- Zoom is allowed (no maximum-scale); text sizes in rem.
- Global focus ring is 3 px with good contrast (4.74:1 and up light, 7.75:1 and up dark).
- Body text, muted text and links pass 4.5:1 in both themes.
- All other badges pass.
- Every icon-only button and every form field has a name.
- Charts and meters have text summaries and roles; status lights pair colour with words.
- Confirm questions and the shortcut list use native dialogs with correct focus.
- Escape closes menus, sheets, drawer, tour and welcome card.
- Most controls are 44 px; the smallest common ones are 24 px or more.
- Swipe and long-press actions all have button alternatives.
- Each route has its own page title; live check confirmed talk pages are titled with the talk's name.
- Animations respect prefers-reduced-motion.
- Audio uses native controls, no autoplay, and the transcript is the text alternative.

## Not required by AA, worth doing

- Shortcut list: "k / j: Next / previous transcript line" matches the code (k is next, static/app.js:219), but most apps use j for next, so the order may read as reversed to many users. Consider swapping, or listing each key on its own line.
- A few smooth `scrollIntoView` calls ignore prefers-reduced-motion (static/app.js:345, static/ui.js:547).
- The copy-note live region is created on first use, so the very first "Copied" message may not be read.
- The docs say Undo lasts "about 15 seconds" but the code uses 6 s; align the docs once SB-02 is fixed.
- Tell users on the Undo bar that Undo also works after a reload for 10 minutes.
