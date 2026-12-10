---
title: Splitwise Clone: Five Ways to Split a Bill, and the Fewest Payments to Settle It
subtitle: A free, working app for sharing costs with friends, from no-sign-up accounts to a settle-up algorithm, built with Next.js, Supabase and Claude Code.
project: Splitwise clone
date: 2026-12-10
readMinutes: 10
hero: /projects/splitwise-group.jpg | Splitwise clone group page with an invite link, balances in dollars and euros, and four suggested payments (demo data) | The demo's Beach trip: balances in two currencies and the suggested payments that settle them.
links: Try the demo=https://split-tea.vercel.app ; GitHub=https://github.com/branmuffn/splitwise-clone
stack: Next.js 16, TypeScript, Tailwind, Supabase, Vercel, Claude Code
---
I built a working clone of Splitwise, the app friends use to share costs on trips and in shared homes. Add an expense, split it one of five ways, and the app works out who owes whom and the fewest payments that settle everyone up. No money moves through it: it only keeps track. **[Try the demo](https://split-tea.vercel.app)**, no sign-up needed.

## Where the idea came from

It started as a weekly sprint in week 3 of the Frontier Commons build bootcamp: clone a real tool, with a 3-feature brief. I kept going because I had my own reason to. Splitting costs after a group trip is always a pain, and I didn't want to keep paying for an app or wrangling a spreadsheet every time. At the end of the day it's just math and accounting, so I figured I could build the version I actually wanted and fix the parts that bug me.

The hard part wasn't the math. It was making it look and feel good, setting up real accounts and a proper back end, and making it easy to start, with or without an account.

[NEEDS BRIAN: confirm this line] I built it with Claude Code as my pair programmer: I chose the features, tested every screen and made the calls on look and feel, and Claude wrote most of the code.

## How it works for the user

### 1. Start with just your name

Tap **Start now**, type what friends should call you, and you're in. No email, no password, no phone number. The account lives in that browser. If you later want it on another phone, add an email and password on your profile and you keep the same account, with every group and expense.

![The start page on a phone asking What should friends call you, with the name Alex typed in](/blog/splitwise-clone/start.jpg "Start asks for one thing: your name.")

### 2. Invite friends with a link

Every group gets a 6-character join code and an invite link. On a phone, **Copy invite link** opens the share sheet; on a computer it copies the link. The invite page shows the group's name and how many people are in it, then asks for a name. That's the whole sign-up.

![The demo Beach trip group on a phone: balances by currency, an invite code card and the Settle up button](/blog/splitwise-clone/group.jpg "A group page: what you are owed in each currency, the invite code to share, and Settle up (demo data).")

### 3. Add people before they join

Real groups are messy: someone always joins late, or never. So you can add a friend by name and log their share of everything right away. When they finally open the invite link, the app asks **"Which one are you?"**, they pick their name, and they take over everything logged for them: shares, expenses, payments and comments.

### 4. Split it five ways, with a live preview

Each expense can be split **Equally** (among anyone you pick), by **Exact** amounts, by **Percent**, by **Shares** (Sam took the double kayak, so Sam has 2 shares), or **Itemized**. As you type, a per-person preview updates, and it tells you plainly when something's off: "$12.00 left to assign" or "Percentages add up to 90%, not 100%." You can't save a split that doesn't add up.

![Adding a $90 Boat tour: Equally gives $30 each, then Exact, Percent with a warning that the percentages add up to 90%, Percent fixed to 50, 30 and 20, and Shares of 1, 2 and 1](/blog/splitwise-clone/split-types.mp4 "One $90 expense, four ways to split it. The preview keeps up, and a percent split that adds up to 90% says so (demo data).")

### 5. Itemize a receipt, with tax shared fairly

For a restaurant bill or a grocery run, list the items and tick who had each one. Each item is split among the people who had it, and tax and tip are shared in proportion to what each person ordered. In the demo's grocery run, sunscreen was only for Alex, wine was for Alex and Riley, and snacks were for everyone:

| Person | Items | With $5.76 tax |
|---|---|---|
| Alex | $38.00 | $41.04 |
| Sam | $8.00 | $8.64 |
| Riley | $26.00 | $28.08 |

![Itemized grocery expense in the Splitwise clone: Sam paid $77.76, with each person's share and the item list (demo data)](/projects/splitwise-itemized.jpg "The itemized expense: Sam paid $77.76, and each share includes its part of the tax.")

### 6. Balances in every currency, and settling up

Expenses can be in any of 26 currencies, and balances are kept per currency, so a euro dinner in Lisbon stays in euros. For one number, switch to **All in USD** (or the group's currency) at today's rate. **Settle up** prefills the suggested payments, and each group can choose the fewest payments or a plain "who owes whom" list.

![The demo Beach trip on a phone: balances by currency, then all in USD with live rates, then recording a $230.88 payment from Sam, then the updated balance](/blog/splitwise-clone/settle-up.mp4 "By currency, then all in USD, then a recorded payment. No real money moves (demo data).")

### 7. Charts, history and the small stuff

Each group has charts for spending by category, by month, and who paid versus who owes. There's also an activity feed, search, CSV export, receipt photos, recurring bills, comments, a Friends tab, a **Remind** button and dark mode.

![Spending charts by category and by month in the Splitwise clone (demo data)](/projects/splitwise-charts.jpg "Spending by category and by month, converted to one currency.")

**Try the demo** builds a fresh, private sandbox on every click (your account, sample friends Sam and Riley, a beach trip and an apartment) in about 3 seconds, so nobody can break the demo for anyone else.

## Under the hood

![Diagram: the browser talks to Next.js on Vercel, which queries Supabase as the signed-in user; Realtime streams changes back](/blog/splitwise-clone/architecture.svg "How the pieces fit: every query runs as you, and the database enforces the rules.")

### 1. Next.js on Vercel, next to the database

The app is Next.js 16 (App Router) with TypeScript and Tailwind, deployed on Vercel, with Supabase for the database, sign-in, file storage and live updates. Pages are drawn on the server, and every form posts to a Server Action that checks the input and saves through Supabase. No extra libraries beyond the two Supabase packages.

One cheap, big win: each page makes several trips to the database, and the server started across the country from it. Moving it to Portland, next to the database in Oregon, took signed-in pages from 0.9 to 1.7 seconds down to 0.25 to 0.43 seconds.

### 2. Money is always a whole number

Floating-point math and money don't mix, so every amount is stored as an integer in the currency's smallest unit: cents for dollars, whole yen for yen. The built-in `Intl` API says how many decimals each currency has.

Splitting then becomes a fair-rounding problem. $10.00 three ways is 333.33 cents each, which isn't a real amount. The app uses largest-remainder rounding: everyone gets the rounded-down amount, and the leftover cents go to whoever was closest to the next cent, with ties broken by member order so the answer is always the same. $10.00 becomes $3.34, $3.33 and $3.33.

```ts
// Split `amount` in proportion to integer weights. Leftover units go to the largest
// fractional remainders, ties broken by member order, so results are deterministic.
export function allocate(amount: number, weights: number[]): number[] {
  const total = weights.reduce((a, b) => a + b, 0);
  const exact = weights.map((w) => (amount * w) / total);
  const base = exact.map(Math.floor);
  let leftover = amount - base.reduce((a, b) => a + b, 0);
  const order = exact
    .map((x, i) => ({ i, frac: x - Math.floor(x) }))
    .sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (const { i } of order) {
    if (leftover <= 0) break;
    if (weights[i] > 0) { base[i]++; leftover--; }
  }
  return base;
}
```

The same function powers every split type: Equally uses weights of 1, Shares and Percent use what you typed, and Itemized calls it per item and once more to spread tax and tip by subtotal. The browser preview and the server run the same code, and the database's `save_expense` function refuses any split that doesn't add up to the total.

### 3. The fewest-payments settle-up

First the app works out each person's net in each currency: what they paid minus their share, adjusted for payments already made. Everyone's nets add up to zero. Then, for groups with "Simplify group debts" on, it finds payments that bring everyone back to zero in two steps:

1. **Exact matches first.** If someone owes exactly what someone else is owed, pair them. One payment, two people done.
2. **Biggest owes biggest.** Sort what's left, and have the person who owes the most pay the person owed the most, as much as possible. Whoever reaches zero drops out. Repeat.

![Diagram: five made-up people, an exact match pays first, then the biggest debt pays the biggest credit, three payments in all](/blog/splitwise-clone/settle-up.svg "Five people, three payments. Each payment settles at least one person.")

Each payment settles at least one person, so a group with N people who owe or are owed never needs more than N minus 1 payments. A randomized test builds 300 groups of five with random expenses, payments and currencies, and checks that both modes settle everyone exactly and that simplified mode never goes over that bound. In the demo's beach trip, the plain "who owes whom" list has 5 payments, including a $1.92 payment from Sam to Riley; simplified mode needs 4.

To be honest about "fewest": this is a greedy method. It's fast, repeatable and has a tested upper bound, but it doesn't prove no smaller set exists for every group.

### 4. Multi-currency and exchange rates

Balances stay exact per currency; conversion is only for display. Rates come from open.er-api.com (free, no key), cached for an hour, and if it's down pages still load per currency. Rounding can leave a converted total a cent off zero, so that cent goes to the largest balance. Converted amounts are marked approximate and credit the source.

### 5. Accounts that live on the device

"Start now" uses Supabase's anonymous sign-in: a real account and user id, but no email, with the session in a browser cookie. Adding an email later updates that same user, so nothing is lost. A nightly job removes name-only accounts still in no group after 30 days. Friends added before they join are anonymous accounts too, marked as stand-ins, and claiming one moves everything in a single database function.

### 6. Security lives in the database

The app never uses Supabase's all-powerful service key. Every query runs as the signed-in person, and **row level security** (rules inside Postgres that decide which rows each person can see or change) is on for all 8 tables. Mostly they say one thing: you can only touch groups you're in. The activity log is written only by database triggers, so nobody can forge history.

A security review turned up a real hole: any member could use the database's web API directly to make themselves a group's creator, then delete the group for everyone. The fix was to stop granting "update any column" and grant only the columns the app actually edits. To prove it, I added SQL permission tests that run in an in-memory Postgres (PGlite, Postgres compiled to WebAssembly): 39 of 39 pass now, and 12 of them failed on the old schema.

### 7. Live updates

Open the same group on two phones, add an expense on one, and the other updates by itself. The group page subscribes to Supabase Realtime for 6 tables, filtered to that group, and row level security still decides who receives each change. A single save touches several rows (the expense plus each person's share), so the page waits 300 ms and refreshes once. A small dot shows Live, Connecting or Offline, and screen readers hear a message only if live updates stop.

### 8. Hand-built charts, colors and accessibility

The charts are plain HTML and CSS, no chart library. The brand teal and orange were darkened so text passes the 4.5:1 contrast standard, and a unit test computes those ratios from the code, so a later color change can't quietly break them. An accessibility pass added page titles, named buttons ("Remove Sam", not "Remove"), announced errors and keyboard fixes, with 9 pages left pixel-identical in Chromium and Firefox.

### 9. Tests

:::stats
50 | unit tests for money, splits, balances, conversion and more
193 | end-to-end checks against the live database
39 | SQL permission tests in an in-memory Postgres
:::

The unit tests use Node's built-in runner. The end-to-end checks act as several fake users, submitting real forms against the real database. There's no CI yet, so the suites are run by hand before a change ships.

## A few lessons

- **Store money as integers.** Whole cents plus one fair-rounding function make every split add up, and the database checks the sum again.
- **Put the rules where the data is.** Checks in the browser are for convenience. Row level security, column grants and a sum check in the database are what actually keep a group's numbers safe.
- **Let people start with just a name.** Anonymous accounts that upgrade later mean nobody has to sign up before seeing what they owe.
- **Give every demo visitor their own sandbox.** One shared demo login can be broken by one visitor. A fresh account per click can't.
- **Check where your server runs.** One line of config moved the server next to the database and cut page loads from 0.9 to 1.7 seconds to under half a second.

## Try it

**[Try the demo](https://split-tea.vercel.app)** (no sign-up), or start a real group with just your name. The code is open on **[GitHub](https://github.com/branmuffn/splitwise-clone)**. If you split a trip with it, I'd love to hear what worked and what didn't.
