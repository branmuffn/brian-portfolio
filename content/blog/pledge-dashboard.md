---
title: Pledge Reconciliation: How Much Support Is Really Committed?
subtitle: A Streamlit dashboard that checks donors' promises against the gifts they actually sent, from a deliberately messy ledger.
project: Pledge reconciliation dashboard
date: 2026-12-10
readMinutes: 8
hero: /projects/pledge-dashboard.jpg | The dashboard's top row: valid monthly support of $5,382.33, goal progress of 71.8%, 26 excluded pledges and 1 orphaned gift | Four numbers up top, then every row that explains them.
links: Live app=https://klrju2rpjcgffbf5yktsqp.streamlit.app/ ; GitHub=https://github.com/branmuffn/fc-dashboard
stack: Python, pandas, Streamlit, pytest
---
Donors often promise more than they end up giving. This dashboard reads a messy sample ledger of pledges and gifts, checks every promise against the gifts that actually arrived, and reports how much monthly support is really committed. The answer for the sample data: **$5,382.33 a month, 71.8% of a $7,500 goal**, with every excluded pledge listed and explained. **[Open the live app](https://klrju2rpjcgffbf5yktsqp.streamlit.app/)** (it may take about 30 seconds to wake up).

## Where the idea came from

I built this in August 2026 as part of my application to the Frontier Commons fellowship, to show I could work with real-world data and turn it into a dashboard people can use. The technical challenge offered three options, and I picked Option C, a pledge ledger, because reconciling records is exactly the kind of analytics work I enjoy. (I got the fellowship.)

The challenge came with a workbook on purpose full of traps: four currencies, amounts written several ways, five date formats, frequencies in mixed case, and a status column that says "active" for donors who stopped giving months ago. It also came with a rules sheet. My job was to turn those rules into code that gives one trustworthy number and shows its work.

:::stats
50 | pledges checked against 333 gifts
71.8% | of the $7,500 monthly goal backed by recent gifts
26 | pledges excluded, each with a reason
31 | automated tests on the parsing and rules
:::

## What it looks like

The dashboard is built for progressive disclosure: the answer first, then the reasons, then the raw rows for anyone who wants to check.

### 1. The answer, in four numbers

The top row shows **valid monthly support** ($5,382.33), **goal progress** (71.8% of $7.5k), **excluded pledges** (26) and **orphaned gifts** (1, a gift whose pledge isn't on file). Every figure is in US dollars, as of the challenge's reference date, September 1, 2026. Under it, an audit section lists the file totals (50 pledge rows, 333 gift rows) and how many pledges landed in each status.

### 2. Why the goal isn't met

![The Unrealized Support Breakdown table: lapsed, paused, past end date and unparseable pledges with their monthly value](/projects/pledge-breakdown.jpg "The breakdown: 16 lapsed pledges alone represent $2,946.88 a month that isn't arriving.")

The next section answers the question a director would ask first: why aren't we hitting the goal? A small table groups the excluded pledges by reason with the monthly money each group represents. Lapsed pledges (no recent gift) are the big one: 16 pledges worth $2,946.88 a month.

### 3. Every row, one click away

![The lapsed pledges list expanded, showing pledge id, donor, frequency, status, latest gift date and days since that gift (sample data)](/projects/pledge-lapsed.jpg "Every excluded pledge is listed with its last gift and how long ago it was. All names are sample data.")

Expandable sections show the exact rows behind each number: included, lapsed, past end date, paused, unparseable, and the bad or orphaned gifts. The lapsed list is the most telling: every row says "active" in the status column, yet the last gift came 246 to 817 days before the reference date, and two have no valid gift on record at all.

The bad gifts get their own small tables. These are the rows the app lists, taken from its own output on the challenge workbook:

| Gift | Pledge | Amount | Date | Why it is listed |
|---|---|---|---|---|
| G-9998 | P-1001 | $50.00 | "not recorded" | Unparseable: no usable date |
| G-9999 | P-1002 | (blank) | 2026-08-15 | Unparseable: no amount |
| G-9997 | P-9999 | $75.00 | 2026-07-01 | Orphaned: pledge P-9999 is not on file |

> Nothing is dropped quietly. A gift that can't be read, or that points at a pledge nobody made, is shown, not skipped.

### 4. The rules, written by the code

This is the text the app prints in that section, word for word:

> - **Reference date:** 2026-09-01. All figures are as of this date, in USD.
> - **Monthly goal:** $7,500.
> - **Exchange rates to USD:** EUR (1.08), GBP (1.27), CAD (0.73). Any other or missing currency makes the pledge unparseable.
> - **Frequency logic:** Quarterly (÷3), Semiannual (÷6), Annual/One-time (÷12).
> - **Lapse decay (days since last valid gift):** Monthly (>90 days), Quarterly (>150 days), Semiannual (>240 days), Annual (>400 days), One-time (>365 days). A pledge with no valid gift is lapsed.
> - **Waterfall:** Unparseable → Past end date → Paused → Lapsed → Included. Each pledge gets the first status that applies, so nothing is excluded twice.

At the bottom, an appendix shows both raw sheets exactly as imported and the business rules: reference date, goal, exchange rates, how each frequency becomes a monthly amount, the lapse windows, and the waterfall order. That text is generated from the constants in the code, so the explanation can't drift out of sync with the math.

## Under the hood

### 1. Reading a messy ledger

**What it does for the user:** a number they can trust, even when the spreadsheet is inconsistent.

Each cell goes through a small parser:

- **Amounts.** `$1,200.00`, `1200.00`, `1,200` and the European `1.200,00` all read as 1200. The parser strips symbols, then treats the number as European when it ends in a comma and one or two digits (or a dot-thousands pattern like `1.200,00`). Accounting negatives like `(200.00)`, blanks and text are unparseable.
- **Dates.** Five formats are accepted. Dates with dashes are read day first (`10-06-2026` is June 10) and dates with slashes month first (`09/01/26` is September 1), exactly as the rules sheet lists them. Impossible dates like `31/02/2025` are unparseable.
- **Currencies.** USD, EUR (1.08), GBP (1.27) and CAD (0.73) convert to dollars. Any other or missing currency makes the pledge unparseable, so it can never sneak in as a $0 pledge that still counts.
- **Frequencies.** The sample writes them 13 different ways (`monthly`, `Monthly`, `MONTHLY`...). They are lower-cased, then turned into a monthly amount: quarterly ÷3, semiannual ÷6, annual and one-time ÷12.

![Diagram: the workbook's 50 pledges and 333 gifts are parsed, each pledge's latest valid gift is found, each pledge gets one status, and the result is $5,382.33 a month with every bad row listed](/blog/pledge-dashboard/pipeline.svg "The pipeline in ledger.py, from messy cells to one number, with nothing dropped.")

### 2. Judging pledges by gifts, not by the status column

**What it does for the user:** support that is counted only when money is actually arriving.

The status column is unreliable on purpose: 46 of the 50 pledges say "active", but 22 of those 46 don't count once the gifts are checked. So for every pledge, the code finds its latest valid gift (a gift with a readable amount and date) and counts the days from it to the reference date. Then it compares that gap with a window that depends on how often the donor promised to give:

| Frequency | Lapsed after |
|---|---|
| Monthly | 90 days |
| Quarterly | 150 days |
| Semiannual | 240 days |
| Annual | 400 days |
| One-time | 365 days |

A pledge with no valid gift at all is lapsed. For context: trusting the status column alone would have suggested roughly $8,912 a month, about 119% of the goal. The gifts tell a very different story.

### 3. One status per pledge: the waterfall

**What it does for the user:** totals that add up, with no pledge excluded twice.

The hardest decision was what to do with a pledge that fails several checks at once, say an unreadable row that is also paused and past its end date. Counting it under every reason would inflate the "lost support" figures. So the checks run in a fixed order, and each pledge leaves at the first one it fails: **unparseable, past end date, paused, lapsed**, and whatever survives is **included**.

```python
df["is_past_end"] = (
    ~df["is_unparseable"]
    & df["clean_end_date"].notna()
    & (df["clean_end_date"] < reference_date)
)
df["is_paused"] = ~df["is_unparseable"] & ~df["is_past_end"] & is_paused_status
df["is_lapsed"] = (
    ~df["is_unparseable"] & ~df["is_past_end"] & ~df["is_paused"] & df["is_lapsed_raw"]
)
df["is_included"] = ~(df["is_unparseable"] | df["is_past_end"] | df["is_paused"] | df["is_lapsed"])
```

![Diagram: 50 pledges pass four checks in order; 3 unparseable, 3 past end date, 4 paused and 16 lapsed leave, and 24 remain worth $5,382.33 a month](/blog/pledge-dashboard/waterfall.svg "The waterfall on the sample data: 50 pledges in, 24 counted.")

On the sample data that gives 3 unparseable, 3 past their end date ($432.33 a month), 4 paused ($222.50), 16 lapsed ($2,946.88) and **24 included, worth $5,382.33 a month, or 71.8% of the $7,500 goal**.

### 4. No row disappears

**What it does for the user:** an auditor can tie every number back to the source.

The rules sheet says every row in both sheets must be counted or listed. So besides the pledge statuses, the code reports 2 unparseable gifts (one dated "not recorded", one with no amount) and 1 orphaned gift whose pledge id isn't in the pledge list. A test checks that the five pledge statuses add up to exactly the number of rows in the file.

### 5. Logic you can test, UI you can change

**What it does for the user:** the dashboard and the math can change independently without breaking each other.

All parsing and reconciliation lives in `ledger.py`, plain pandas with no Streamlit inside. `app.py` only loads the data (cached with `@st.cache_data`), calls the ledger functions and draws the page. That split is what made testing possible: **31 pytest cases** run in about half a second and cover every listed amount and date format, day-first versus month-first dates, impossible dates, currency conversion, unknown currencies, case-insensitive frequencies, each lapse window on its exact boundary day (90 days is fine, 91 is lapsed), and the "no row disappears" rule. Versions are pinned (Streamlit 1.67.0, pandas 3.1.1), and the app runs on Streamlit Community Cloud.

## A few lessons

- **The status column is a claim, not a fact.** Checking behavior (gifts) instead of labels ("active") changed the answer from "goal met" to 71.8%.
- **Order matters when rules overlap.** A fixed waterfall turned a messy judgment call into totals that always add up.
- **Dates hide bugs.** An early version read `10-06-2026` as October 6, which made two gifts look like they came from the future (-35 and -67 days ago). Now a test fails if any gift is dated after the reference date.
- **Move fast, then make it solid.** The first version took about an hour, with Gemini helping on boilerplate pandas and Streamlit while I designed the flow and kept the AI from coding before the logic was settled. Later, with Claude Code, I moved the logic into its own module, added tests, pinned versions and flagged unknown currencies instead of counting them as $0.

## Try it

**[Open the live dashboard](https://klrju2rpjcgffbf5yktsqp.streamlit.app/)** (give it about 30 seconds to wake), or read the code and tests on **[GitHub](https://github.com/branmuffn/fc-dashboard)**. All donor names and amounts in it are sample data from Frontier Commons' challenge workbook.
