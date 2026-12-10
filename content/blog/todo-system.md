---
title: My To-do System: One Google Sheet That Tells Me What to Start Today
subtitle: A free spreadsheet with self-filling statuses, repeating tasks, a Gmail panel and a nightly tidy, built so important work starts before the deadline pressure.
project: To-do system
date: 2026-12-10
readMinutes: 8
hero: /projects/todo-today.jpg | To-do system Today tab with three focus items, counts, and the tasks that need attention now, in sample data | The Today tab: my top 3 focus items, then only what needs attention now (sample data).
links: See it on my portfolio=https://briantea.vercel.app
stack: Google Sheets, Google Apps Script, Gmail add-on
---
My to-do system is one free Google Sheet. Every task has two dates, one for when it should show up and one for when it's really due, and formulas build a short Today list from them. A Gmail panel turns an email into a task in a few seconds, and a script tidies the sheet every night. **[See it on my portfolio](https://briantea.vercel.app)**. Every screenshot here uses sample data.

## Where the idea came from

My tasks used to live in four places: a weekly Excel workbook, notes I sent myself, snoozed emails and calendar reminders. Unfinished items kept getting copied from one week to the next, and the important ones usually started only when the deadline was close enough to hurt.

So I pulled everything into one Google Sheet. The key idea is that a task shouldn't appear when it's due. It should appear when I should *start* it, early enough to do it calmly. Google Sheets is free, and Apps Script adds the few parts that formulas can't do. [NEEDS BRIAN: who wrote the Apps Script for the panel and the nightly tidy: you, Claude Code, or both?]

## How it works for me

### 1. Today: three focus items, then only what's due now

The Today tab (the picture at the top) is the only place I look most of the day. At the top sit my three focus items for the day, and the sheet reminds me what counts: "Focus = the hard work, not admin."

Below that, three counts: how many things need attention now (and how many of those are repeating tasks), how many are coming up in the next two weeks, and how many are still unsorted. Then the list itself: overdue first, then the nearest deadline. Late dates turn red and "Days to due" goes negative. Ticking the Done box finishes a task, and one more box, **Undo last tick**, takes back the last tick if I hit the wrong row.

### 2. The Master Backlog: every task, one row

Everything lives in one list. A new item only needs a task name; I fill in the rest at the next sort. Each row has a category, the next action, a time estimate, a Start By date, an optional deadline, notes, and links back to the email, doc or folder it came from.

![To-do system Master Backlog with status, next action, start-by dates, time estimates and deadlines, in sample data](/projects/todo-backlog.jpg "Master Backlog: one row per task. I never type the Status; it fills itself (sample data).")

### 3. Recurring: tasks that come back

Repeating tasks (in the sample: bills, chores, a weekly status update) live on their own tab. When I do one, I type the date in Last Done or tick its box, and Next Due rolls forward by itself. There are two kinds: "every so often from the last time" (weekly, monthly, every 2 weeks, yearly) and "a set number of times per week or month" (in the sample, a run twice a week), where the sheet counts ticks against the target. A repeat can also have an end date.

![To-do system Recurring tab with repeat rules, last done dates and next due dates, in sample data](/projects/todo-recurring.jpg "Recurring: type Last Done or tick, and Next Due moves on its own (sample data).")

### 4. Add a task straight from Gmail

Emails used to double as reminders. Now a panel sits beside any open email. It shows the email's subject and sender, and I type the task, an optional category, a start day in plain words like "Thu 5pm", and an optional deadline like "2/2". A "What can I type?" section lists the words it understands, and "Pick dates" opens date pickers instead.

![Add to To-Do panel beside a sample email in Gmail, with Task, Category, Start by and Deadline filled in](/projects/todo-gmail.jpg "The Add to To-Do panel beside a sample email (sample data).")

After I press Add, the panel shows exactly what was saved: "Thu 5pm" became Thursday 5:00 pm and "2/2" became Tuesday, February 2. It links to the new row and offers Undo, and the row in the sheet links back to the email.

![The Add to To-Do panel before and after pressing Add, showing the saved task, category, start time and deadline, with Open in sheet and Undo](/projects/todo-gmail-added.jpg "Before and after Add: what I typed, and what the sheet saved (sample data).")

### 5. How a day works

The system only works if checking it is cheap, so the routine is four short check-ins. A 2-minute morning look at Today and my focus list. Focus blocks for hard work only. Two short sorts, at midday and at the end of the day, to file new items into the Master Backlog. A 2-minute evening check-in on the Tracker tab with two yes-or-no questions. Once a week, on Sunday, a longer review moves Start By dates and plans the week.

![Diagram of a day with the to-do system: morning check, focus blocks, two sorts, evening check-in, a Sunday review and the nightly tidy](/projects/todo-day.jpg "Four short check-ins a day. The sheet keeps the lists sorted.")

## Under the hood

![Diagram of the to-do system: tasks come in from the Gmail panel or a sort into the Master Backlog, Status fills itself, and Today pulls in due tasks and repeats; a nightly script tidies the backlog](/blog/todo-system/flow.svg "Three ways in, one list, one Today view, and a script that tidies overnight.")

### 1. Two dates: Start By and Deadline

Most to-do apps have one date, the due date, so everything shows up at the last minute. Here every task has two:

| Date | What it means |
|---|---|
| Start By | When the task should show up on Today |
| Deadline | A real due date only, or empty |

Keeping them apart means a report due Friday can show up on Monday, and a task with no real deadline still gets a day to appear instead of floating forever. Deadlines stay meaningful because I only fill them in for real due dates.

### 2. A Status that fills itself

The Status column is one formula, and its order is the whole trick. It asks a few questions, top to bottom, and stops at the first yes:

![Flowchart of the Status formula: Done if ticked, Overdue if the deadline has passed, Backlog if there is no show-up date, Now if the show-up date is today or earlier, Soon if it is within 14 days, otherwise Later](/blog/todo-system/status.svg "How a row gets its Status. Overdue and Now rows are the ones Today lists.")

Overdue beats everything except Done, so a late task can never hide as "Soon". A task with no show-up date sits quietly in Backlog until a sort gives it one. The show-up date the formula reads comes from Start By. [NEEDS BRIAN: in the sample, "Return the library books" shows Now although its Start By is three days away and its deadline is close. Does a near deadline pull the show-up date earlier, and by how many days?]

### 3. The Today tab is just formulas

Today copies nothing by hand. It pulls the rows whose Status is Overdue or Now, plus repeating tasks due today or earlier, and sorts them overdue first, then by nearest deadline. In the sample, that's 7 backlog rows plus 3 repeats, which is exactly the "10 need attention (3 recurring)" count at the top. The "coming up" count is the Soon rows: tasks that will show up within two weeks. "Days to due" is the deadline minus today, so overdue rows go negative.

The three focus rows are the one part of Today that I fill in myself, not a formula. That's on purpose: formulas decide what's *possible* today, and I decide what's *important*.

### 4. Repeating tasks without a calendar

Each repeating task stores its rule and its Last Done date, and Next Due is worked out from them, so there's nothing to re-create when I finish one. "Each week" rows work differently: they count ticks in Done against Times, which fits habits like "twice a week, any two days" better than a fixed weekday. An optional Ends date stops a repeat after a term or a project.

### 5. The Gmail panel

The panel is a Gmail add-on written in Apps Script. From the outside it does four things: it reads which email is open, turns plain-words dates like "Thu 5pm" into real dates and times, adds one row to the Master Backlog with a link back to the email, and shows what it saved with an Undo. Because it shows the saved result, a misread date is visible right away and one tap on Undo removes the row. I keep the panel's code private.

### 6. The nightly tidy

Every night a script hides done tasks and sorts the backlog by show-up date, so each morning starts with a clean list and nothing I finished yesterday is in the way. It's the only scheduled part of the system.

## A few lessons

- **Two dates beat one.** Separating "when to start" from "when it's due" is the whole point: big tasks show up early enough to start calmly.
- **Let formulas sort, let me choose.** The sheet decides what's possible today; the top 3 focus items are my call.
- **Capture has to be quick.** The Gmail panel exists so emails stop doubling as reminders.
- **Always show what was saved, and offer Undo.** Both the panel and Today's "Undo last tick" make mistakes cheap.
- **Small check-ins, often.** Four short ones a day keep the list true; a long weekly review handles the rest.

## Say hi

There's no public code for this one, but the ideas copy over to any spreadsheet: two dates per task, a Status formula, and a Today tab built from them. If you build your own or have a better trick for repeating tasks, [say hi](mailto:briantea716@gmail.com). More of what I build is on **[my portfolio](https://briantea.vercel.app)**.
