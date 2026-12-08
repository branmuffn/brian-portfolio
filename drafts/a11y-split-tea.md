# Accessibility check: split-tea.vercel.app (WCAG 2.2 AA)

Date: 2026-12-08

## How this was checked

Two passes. First, a source review of the repo (`splitwise-clone`, commit `f7737b9`, Next.js 16, React 19, Tailwind CSS v4), with file:line evidence; all paths below are under `src/`. Second, a live pass in a cloud Chromium browser at 1440 x 900 and at 500 px wide. The browser cannot go narrower than 500 px, so 500 px stands in for a 412 px phone. The live pass used the demo account (the "Try the demo" button was pressed once). No Firefox was available, so Firefox-specific items come from source only. No automated scanner (axe) could reach the site. Contrast ratios are computed from the source colours (standard WCAG 2 formula). Nothing was changed in the repo or on the site. Note: the live site still shows the name "Splitwise clone" in its logo and tab titles.

## Summary

31 findings: **4 High, 10 Medium, 17 Low**. 11 were confirmed in the live browser; the rest come from source.

Fix first:
1. **ST-02**: on Add expense, Exact/Percent/Shares rows squeeze member names to one letter per line at phone width, so people cannot see whose amount they are typing.
2. **ST-01**: every page has the same title, so screen-reader users get no page name and no page-change announcement.
3. **ST-03 and ST-04**: pale grey text (2.60:1) and form field borders (1.47:1) fail contrast on most pages; both are a one-token fix.

## Findings

| ID | Priority | Page / area | What fails | WCAG 2.2 rule | Fix (one line) | Checked |
|---|---|---|---|---|---|---|
| ST-01 | High | Every route except /join/[code] | Every tab is titled "Splitwise clone", so route changes are silent. | 2.4.2 Page Titled | Give each route its own title, for example "Beach trip: balances, Split Tea". | Live |
| ST-02 | High | /groups/[id]/expenses/new and /edit (Exact, Percent, Shares) | At 500 px, member names wrap one letter per line beside a wide input. | 1.4.10 Reflow | Let the row wrap under `sm`: name on its own line, input and share below. | Live |
| ST-03 | High | /, /groups/[id], expense form, settings, /friends/[id], /signup | `text-gray-400` text such as "(you)", "settled up", "not involved" is 2.60:1 (2.42:1 on page bg). | 1.4.3 Contrast (Minimum) | Use `text-gray-500` on cards and `text-gray-600` on the page background. | Source |
| ST-04 | High | Every form | Input, select and textarea borders are 1.47:1 (dark 2.09:1). | 1.4.11 Non-text Contrast | Use `border-gray-500` (4.84:1) and a dark border of at least `#7c868b`. | Live |
| ST-05 | Medium | Header, all signed-in pages (phone) | Profile link's name is a single letter ("A"); its badge is 3.31:1. | 2.4.4 Link Purpose (In Context); 4.1.2 Name, Role, Value; 1.4.3 Contrast (Minimum) | Add `aria-label="Your profile"` and use a solid white badge with dark text. | Live |
| ST-06 | Medium | /, /groups/[id], /groups/[id]/stats, expense form, /profile | Selected tab or segment is shown only by a 1.10:1 white fill and a hue change. | 1.4.11 Non-text Contrast; 1.4.1 Use of Color | Add a 3:1 cue to the selected option: border, underline, check icon or solid fill. | Live |
| ST-07 | Medium | /groups/[id] (phone width) | The floating Add expense button covers balance amounts ($168.08, EUR 28.80) and can cover focused row actions. | 1.4.10 Reflow; 2.4.11 Focus Not Obscured (Minimum) | Add bottom padding to the balances card on phones and `scroll-padding-bottom: 6rem`. | Live |
| ST-08 | Medium | All signed-in pages (worst with demo banner) | Sticky header plus banner can fully hide the focused element on Shift+Tab. | 2.4.11 Focus Not Obscured (Minimum) | Set `scroll-padding-top` to the header height, or unstick the header on phones. | Source |
| ST-09 | Medium | /groups/[id], settings, /friends/[id], expense form, redirect notices | "Copied!", Live status, split errors and "Saved" notices are not announced. | 4.1.3 Status Messages | Keep one persistent `aria-live="polite"` region and write messages into it. | Source |
| ST-10 | Medium | Every member list | 5 of 7 avatar colours fail with white initials (2.13 to 4.40:1). | 1.4.3 Contrast (Minimum) | Use 700 shades, and hide avatars from screen readers since the name is beside them. | Source |
| ST-11 | Medium | /groups/[id]/stats | Chart tooltips cannot be hovered and do not close on Escape. | 1.4.13 Content on Hover or Focus | Remove the tooltips, or make them hoverable and close them on Escape. | Source |
| ST-12 | Medium | /groups/[id]/stats | Chart items remove the outline; focus is a 1.05:1 tint. | 2.4.7 Focus Visible | Add a `focus-visible` outline, or drop these tab stops and rely on the table. | Source |
| ST-13 | Medium | Every form (dark mode, Windows High Contrast) | Input focus is a 1.36:1 border change in dark mode and nothing in forced colours. | 2.4.7 Focus Visible | Replace `outline-none` plus ring with a real `focus-visible` outline. | Source |
| ST-14 | Medium | Header, all signed-in pages (Firefox) | No custom focus style; Firefox's blue ring on the teal header is about 1.07:1. | 2.4.7 Focus Visible; 1.4.11 Non-text Contrast | Add a global `:focus-visible` outline, white inside the header. | Source |
| ST-15 | Low | /groups/[id] ledger, expense comments, settings | "Delete" and "Remove" buttons do not say what they delete or remove. | 2.4.6 Headings and Labels; 2.4.4 Link Purpose (In Context) | Add hidden context, for example "Delete payment: Sam paid you $20". | Live |
| ST-16 | Low | /groups/[id] ledger | Expense link name runs together: "Beach house rental1 comments". | 1.3.1 Info and Relationships (also 2.5.3 Label in Name) | Add a space or separator before the badge and fix the plural ("1 comment"). | Live |
| ST-17 | Low | /groups/[id]/stats, "Spending by month" | Month columns are named by month only (for example "Dec"), with no value. | 1.1.1 Non-text Content | Put the value in each column's text with an `sr-only` span. | Live |
| ST-18 | Low | /groups/[id]/stats, "Who paid vs. who owes" | Paid and share amounts are told apart only by bar colour and are unlabelled in names. | 1.4.1 Use of Color; 1.3.1 Info and Relationships | Prefix the amounts with "Paid" and "Share". | Live |
| ST-19 | Low | /groups/[id] balance toggle; /groups/[id]/stats time range | Toggle links expose no current state. | 4.1.2 Name, Role, Value | Add `aria-current="page"` (or "true") to the selected link. | Live |
| ST-20 | Low | Every form with placeholders | Placeholder text is about 3.07:1. | 1.4.3 Contrast (Minimum) | Add `placeholder:text-gray-500` to the shared field class. | Source |
| ST-21 | Low | Group, settings, stats, settle, expense, /profile, /signup | `text-gray-500` is 4.49:1 on page bg and 4.39:1 on chips; orange note 4.46:1. | 1.4.3 Contrast (Minimum) | Use `text-gray-600` for these. | Source |
| ST-22 | Low | Expense form (Itemized), group filter, /login, settle | Grey glyph icons (✕, ▾, ›, →) are 2.60:1. | 1.4.11 Non-text Contrast | Use `text-gray-500` or darker; hide decorative arrows. | Source |
| ST-23 | Low | /groups/[id], /friends/[id], /join/[code], stats, / | Headings and values are cut off with an ellipsis at narrow widths or with zoom. | 1.4.10 Reflow; 1.4.4 Resize Text | Use `break-words` for headings and values. | Source |
| ST-24 | Low | /groups/[id]/stats | 12 month labels overlap at 320 px. | 1.4.10 Reflow; 1.4.12 Text Spacing | Label every other month on small screens. | Source |
| ST-25 | Low | Every confirm dialog | Dialog is named "Please confirm" and its question is not linked. | 1.3.1 Info and Relationships; 4.1.2 Name, Role, Value | Point `aria-labelledby` or `aria-describedby` at the question. | Source |
| ST-26 | Low | /profile | Theme switch uses `role="radio"` without arrow-key behaviour. | 4.1.2 Name, Role, Value | Use hidden native radios, as the split-type control does. | Source |
| ST-27 | Low | /groups/[id] ledger, /groups/[id]/activity, stats | Badge meaning sits in `aria-label` or `title` on plain spans. | 1.1.1 Non-text Content; 4.1.2 Name, Role, Value | Use `role="img"` with a label, or hide the emoji and add `sr-only` words. | Source |
| ST-28 | Low | Expense form (Exact, Percent, Shares) | Split value fields are named by person only; the unit is missing. | 3.3.2 Labels or Instructions | Link the unit span with `aria-describedby`. | Source |
| ST-29 | Low | /profile | Display name field has no `autocomplete`. | 1.3.5 Identify Input Purpose | Add `autoComplete="nickname"`. | Source |
| ST-30 | Low | Header logo; /login, /signup, /start, /join | Logo link name may read "SSplitwiseclone". | 4.1.2 Name, Role, Value; 2.5.3 Label in Name | Hide the "S" badge and add a space before "clone". | Source |
| ST-31 | Low | Header, signed-in pages | Header row may overflow at 320 px (fits at 500 px live). | 1.4.10 Reflow | Allow `flex-wrap` or hide "clone" under 360 px. | Source |

## Details

Each item names the matching ID in the source review (`src-splittea.md`) where there is one.

**ST-01** (source ST-01). The root layout sets one title for every route: `app/layout.tsx:14`. Only `app/join/[code]/page.tsx:9-16` sets its own. Live: /login, the group page, /expenses/new and /stats all read "Splitwise clone". Next's route announcer only speaks when the title changes, so navigation is likely silent. Fix: `generateMetadata` per route with a title template.

**ST-02** (source ST-09, made worse live). Live at 500 px, Exact split: "Alex (demo)", "Riley" and "Sam" each wrap one letter per line (screenshot `/mnt/project-files/screenshots/page-2026-12-08T15-37-01-222Z.png`). The row is `app/groups/expense-form.tsx:274-311`. The input looks wider than its `w-24`, which suggests the shared `w-full` in `components/ui.tsx:24` wins, and the name label (`min-w-0 flex-1 break-words`, line 291) collapses. Fix: wrap the row on small screens and make the input width override reliable.

**ST-03** (source ST-02). `#99a1af` on white is 2.60:1, on page bg `#f5f7f6` 2.42:1, dark 4.41:1. Evidence: `app/page.tsx:66, 109, 153`; `components/owed-lines.tsx:6`; `app/groups/[id]/page.tsx:199, 204, 389, 456`; `app/groups/expense-form.tsx:294, 310`; `app/groups/[id]/settings/page.tsx:74`; `app/auth/auth-form.tsx:57`. Fix: `text-gray-500` on cards, `text-gray-600` on page bg, lift dark gray-400 to about `#8a9499`.

**ST-04** (source ST-03). Shared field class `components/ui.tsx:24-25` uses `border-gray-300` (`#d1d5dc` on white, 1.47:1); dark token `app/globals.css:41` gives 2.09:1. Live: borders are very faint. Fix: `border-gray-500` in light mode and at least `#7c868b` in dark.

**ST-05** (source ST-04). Under 640 px the name span is hidden, so the link's name is one initial: `components/app-header.tsx:52-57`. `title="Your profile"` is not used as the name when there is content. Live: the phone name is "A"; desktop shows "Alex (demo)". The badge (`bg-white/25` on teal) is 3.31:1. Fix: `aria-label="Your profile"`, solid white badge with `text-brand-700` (6.44:1).

**ST-06** (source ST-05). Selected option is white on a `gray-100` track (1.10:1; dark 1.24:1) plus brand text. Evidence: `app/page.tsx:128`; `app/groups/[id]/page.tsx:134, 137`; `app/groups/[id]/stats/page.tsx:87`; `app/groups/expense-form.tsx:195-197`; `app/profile/theme-switch.tsx:45`. Live: the selected segment is barely visible. For split type, this decides how money is divided. Fix: a 2 px `brand-500` border, underline or check icon.

**ST-07** (source ST-31, raised live). The 68 x 68 px fixed + link is `app/groups/[id]/page.tsx:154-161`; a spacer at line 162 only protects the last row. Live at phone width it covered the amounts ($168.08, EUR 28.80) on Riley's balance row. Fix: reserve space beside the balance amounts on phones, and add `scroll-padding-bottom: 6rem` so focused rows clear the button.

**ST-08** (source ST-06). Header is `sticky top-0`, 56 px plus about 32 to 40 px of demo banner: `components/app-header.tsx:10, 31-44`. No `scroll-padding` in `app/globals.css`. Not yet tried live with Shift+Tab. Fix: `html { scroll-padding-top: 7rem }`.

**ST-09** (source ST-10). Copy feedback swaps button text only: `app/groups/copy-code.tsx:19, 41`; `components/remind-button.tsx:36`. Live indicator has no role: `components/live-refresh.tsx:42-46`. Split errors appear while typing: `app/groups/expense-form.tsx:317, 350`. Redirect notices are new `role="status"` nodes (`components/ui.tsx:70-78`), often not read. Fix: one persistent polite live region in the layout.

**ST-10** (source ST-11). Avatar colours `components/ui.tsx:89-99`: white on sky-500 2.71, amber-500 2.13, rose-500 3.75, teal-600 3.67, violet-500 4.40. Riley (amber) and Sam (rose) show in the live screenshot. Fix: 700 shades; `aria-hidden` on the avatar.

**ST-11** (source ST-07). Tooltips are `pointer-events-none` and open on hover or focus with no Escape handler: `app/groups/[id]/stats/page.tsx:169-178`, used at `:191, 225, 254`. Fix: drop them (values are printed and "Show as table" exists) or make them hoverable and dismissible.

**ST-12** (source ST-08). Bar rows and month columns are `tabIndex={0}` with `outline-none`; focus only tints to `gray-50` (1.05:1): `app/groups/[id]/stats/page.tsx:185, 219, 244`. Fix: `focus-visible:outline-2 focus-visible:outline-brand-500`, or remove the tab stops.

**ST-13** (source ST-13). Fields use `outline-none` with a border and ring change (`components/ui.tsx:25`). Dark mode: border changes 1.36:1 between states, ring 1.49:1 (`app/globals.css:50`). Forced colours drop the ring. Light mode passes (5.27:1), and live Chromium showed a clear ring on the split control. Fix: a real `focus-visible` outline (dark `#34d3b1`, 8.69:1).

**ST-14** (source ST-12). No custom focus style anywhere (`components/app-header.tsx:10`, `app/globals.css`). Live in Chromium: the black and white double ring is visible on the teal header and buttons (pass). Firefox's default blue ring on `#0e7a63` is an estimated 1.07:1; not tested (no Firefox). Fix: global `:focus-visible` outline, white in the header and on brand buttons.

**ST-15** (source ST-22, confirmed live). Payment "Delete" in the ledger is a bare "Delete": `app/groups/[id]/page.tsx:402-410`. Comment "Delete": `app/groups/[id]/expenses/[expenseId]/page.tsx:184`. Settings "Remove" and "That's me": `app/groups/[id]/settings/page.tsx:85-104`. Live: the ledger has a "Delete" button with no item in its name. Fix: `sr-only` context naming the payment, comment or person.

**ST-16** (new, live). The expense link holds the description and the badge spans with no space between them: `app/groups/[id]/page.tsx:446-448`. The comment badge's `aria-label` is "1 comments", so the name reads "Beach house rental1 comments". Fix: add a space (or comma) before each badge and use "1 comment".

**ST-17** (new, live). Each month column holds only the month label; the value is printed only on the highest bar, and the tooltip is `display: none` until hover: `app/groups/[id]/stats/page.tsx:219-225`. Live: the "Dec" bar has no value in its name. Fix: add an `sr-only` value to each column, or rely on the table and remove the tab stops.

**ST-18** (source ST-28, confirmed live). Two bars per person, blue Paid and orange Their share, each followed by an unlabelled amount: `app/groups/[id]/stats/page.tsx:238-252`. Live: the values are not tied to Paid or Their share in the names. "Show as table" helps. Fix: prefix each amount with "Paid" or "Share".

**ST-19** (new, live). Live: the time range and balance toggles are links with no current state. Source confirms it for the balance toggle (`app/groups/[id]/page.tsx:134-137`). The time range sets `aria-current="page"` in source (`app/groups/[id]/stats/page.tsx:86`), so recheck that one with a screen reader. Fix: `aria-current` on the selected link in both.

**ST-20** (source ST-14). No placeholder colour set, so Tailwind's default (50% text) applies: about 3.07:1. Examples at `app/groups/group-forms.tsx:16, 44` and `app/groups/expense-form.tsx:121, 136`. Each field has a real label. Fix: `placeholder:text-gray-500` in `fieldClass`.

**ST-21** (source ST-15). `#6a7282` on page bg is 4.49:1; on `gray-100` chips 4.39:1; orange note 4.46:1. Evidence: `components/ui.tsx:83` (every section heading); `app/groups/[id]/page.tsx:132, 143`; `app/groups/[id]/settings/page.tsx:75, 76, 113`. Fix: `text-gray-600`.

**ST-22** (source ST-16). `#99a1af` glyphs at 2.60:1: `app/groups/expense-form.tsx:223` (remove-item ✕), `app/groups/[id]/page.tsx:283`, `app/auth/login-landing.tsx:28`, `app/groups/settle-form.tsx:41`. Fix: darker grey; `aria-hidden` on arrows.

**ST-23** (source ST-17). `truncate` clips with no way to read the rest: `app/groups/[id]/page.tsx:101`; `app/friends/[id]/page.tsx:48`; `app/join/[code]/page.tsx:63`; `app/groups/[id]/stats/page.tsx:100, 163, 186, 245`. Demo names are short, so it did not show live. Fix: `break-words`.

**ST-24** (source ST-18). 12 columns share about 190 px at 320 px, with 11 px labels in a fixed `h-4` box: `app/groups/[id]/stats/page.tsx:210-224`. Fix: label every other month under `sm`.

**ST-25** (source ST-19). `<dialog aria-label="Please confirm">` and the question `<p>` is not linked: `components/action-button.tsx:46-55`. Focus trap, Escape and focus return pass. Fix: `aria-labelledby` or `aria-describedby` on the question.

**ST-26** (source ST-20). Three `<button role="radio">`, each a Tab stop, no arrow keys: `app/profile/theme-switch.tsx:37-50`. Works with Tab and Enter. Fix: native radios or roving `tabindex`.

**ST-27** (source ST-21). `aria-label` on a role-less `<span>`: `app/groups/[id]/page.tsx:444, 448`; activity icons `app/groups/[id]/activity/page.tsx:84`; legend `app/groups/[id]/stats/page.tsx:238`. Fix: `role="img"` with a label, or `aria-hidden` emoji plus `sr-only` text.

**ST-28** (source ST-23). Value field labelled only by the member's name; the unit span sits outside: `app/groups/expense-form.tsx:291, 297-308`. Fix: `aria-describedby` to the unit.

**ST-29** (source ST-26). `app/profile/profile-forms.tsx:14` has no `autocomplete`. Fix: `autoComplete="nickname"`.

**ST-30** (source ST-29). Logo is "S", "Splitwise", "clone" with no spaces in the markup: `components/ui.tsx:4-12`, `components/app-header.tsx:12-14`. Fix: `aria-hidden` on the badge, a space before "clone", or `aria-label="Home"` on the link.

**ST-31** (source ST-30). Estimated 290 px needed against 288 px at 320 px: `components/app-header.tsx:11-18, 50-70`. At 500 px live it fits. Fix: `flex-wrap`, or hide "clone" on very narrow screens.

## What passes

- Chromium focus ring is visible on the teal header and buttons; the split-type control shows a green ring on keyboard focus (live).
- `lang="en"` set; zoom is not blocked in the viewport (`app/layout.tsx:20-28, 37`).
- Money is never colour-only: amounts carry words ("you owe", "you lent") or a sign. Teal text 5.27:1 and orange 4.80:1 on white.
- Primary buttons, Settle up, error alert, notice and demo banner text all pass contrast.
- Every visible field has a label; the stand-in picker uses `fieldset` and `legend`; optional fields say so.
- Native controls throughout; confirm dialog uses `showModal()` with focus trap, Escape and focus return.
- One `h1` per page with `h2` sections; `header` and `main` landmarks; dashboard tabs are a labelled `nav` with `aria-current`.
- Target size (2.5.8): controls are 24 px or more, and `tap-pad` enlarges small links on touch screens (source).
- Sign-in: `autocomplete` on email and password, paste allowed, no puzzle (3.3.8).
- Charts have a "Show as table" alternative; the receipt image has alt text; the floating + has the name "Add expense".
- No session timeout and no auto-playing motion.

## Not required by AA, worth doing

- Tie errors to their fields with `aria-invalid` and `aria-describedby`, and move focus to the first one (`components/ui.tsx:70-73`). 3.3.1 passes as is.
- Keep form entries after a server error; React 19 may reset uncontrolled fields (`app/groups/expense-form.tsx:117-175`, `app/groups/settle-form.tsx:32-68`). Not yet confirmed live.
- Make linked activity rows look different from plain rows, for example an underline or chevron (`app/groups/[id]/activity/page.tsx:87`).
- Offer "Pause live updates" or "New changes, tap to refresh" for Supabase live refresh (`components/live-refresh.tsx:16-40`).
- Measure the smallest desktop buttons ("Delete", "Remove", "Record"): they are exactly 24 px tall, the AA minimum.
