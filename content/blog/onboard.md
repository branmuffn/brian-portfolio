---
title: OnBoard: From a Moment in the Field to a Prayer Letter, Privacy First
subtitle: How our six-person team built an app for missionaries at the 2026 Gloo AI Hackathon and won the Ministry Track.
project: OnBoard
date: 2026-12-10
readMinutes: 9
hero: /projects/onboard.jpg | OnBoard worker home screen with a capture button, today's prayers and an AI check-in suggestion (sample data) | The worker home screen. Every name and note in these screenshots is sample data.
links: Hackathon winners=https://gloo.com/ai/hackathon/2026-winners
stack: React, Gloo AI Studio, Gemini, Whisper
---
OnBoard is a mobile app that helps missionaries and small or understaffed ministries turn moments from the field into prayer requests and newsletters, without exposing the people they serve. I led a six-person team that built it at the 2026 Gloo AI Hackathon, where it won Best of the Ministry Track and a $20,000 team prize. The code is the team's and stays private, so this post walks through the front end: what it looks like, how it works, and what we learned.

**[See the hackathon winners](https://gloo.com/ai/hackathon/2026-winners)**

:::stats
$20K | team prize, Best of the Ministry Track
5 of 7 | testers said sending an update felt faster than what they do now
1,000+ | people took part in the hackathon
2 | installable apps: one for workers, one for supporters
:::

## Where the idea came from

In September and October 2026 I was an Innovation Fellow at Frontier Commons, and that is where I led our team into the Gloo AI Hackathon.

Missionaries and small ministries keep their supporters close with prayer requests and newsletters. The best material for those letters is the small stuff: a student who stayed after a study night, a hard week of exams. Two things get in the way. Writing takes time that a small or understaffed ministry rarely has. And the stories are about real people, who may not want their full name in someone else's inbox.

[NEEDS BRIAN: one or two sentences, in your words, on why this problem mattered to you or the team, for example a missionary or campus minister you talked to.]

OnBoard's answer has three parts: capturing a moment takes seconds, the AI only writes from what you actually wrote down, and nothing leaves the app until a person has checked it for names.

## How it works for the user

OnBoard is really two apps. The **worker app** is for the missionary or ministry worker. The **supporter app** is for the people who pray for and support them. Here is the path a single moment takes.

### 1. Capture a moment in seconds

The home screen opens with two big choices: "Write this month's letter" and "Capture something", which takes a note, a photo or a voice memo. A coral Capture button also stays in the corner of every screen, so a moment can be saved from anywhere.

The same screen shows today's prayer requests, with "I prayed" and "Reply" buttons, and an Insights panel. Its "Reach out" tab suggests who to check in on. In the hero image above it noticed there had been no note about one student for 3 days, recalled the last thing written about them, and suggested a short check-in. The card is labeled "Suggestion from your notes".

Everything you capture lands in the **Notebook**: moments grouped by week, a count of moments in the last 30 days, tag chips with counts, and one search box for words, tags or a student's name. There are also Gallery and Students views.

### 2. Write the letter, with AI that only uses your notes

![OnBoard letter editor with related notes from the notebook alongside (sample data)](/projects/onboard-letter.jpg "The letter editor. Notes related to the section you are writing sit in a panel on the right (sample data).")

The monthly newsletter starts by picking notes and themes for the month, then moves to the editor. Each section of a letter (a "Story", for example) has its own text box and word count. A panel on the right, "Related to this letter", shows the notes that belong to that section, with search by notes and tags and an "Add from notebook" button.

Two buttons sit at the top: "Let AI draft" and "Check grammar". The important rule is what the AI is not allowed to do. It drafts prayer requests and newsletters **only from your own notes**, which stay on screen next to the draft. No added facts, and no added Bible verses. When the text is right, "Preview" and "Next: design" take it to layout.

### 3. A privacy check before anything is sent

![OnBoard privacy check flagging a student's full name before a letter is sent (sample data)](/projects/onboard-privacy.jpg "The privacy check flags a student's full name and suggests the letter name \"A.\" instead (sample data).")

This is where the "without exposing anyone" promise lives. Before a letter goes out, OnBoard runs a privacy check and shows what it found **one flag at a time**. The screen says it plainly: "Nothing is sent until you have looked at each one."

Each student in OnBoard has a **letter name**, a short form like "A.". When a draft uses a student's full name, the check highlights it, explains why ("A full name. Partners see the letter name unless the student said yes in person."), and offers three ways out: use the suggestion, keep the full name, or edit the text yourself. In this sample letter there are two flags, and a counter at the top shows how many are left.

![Diagram of the privacy check: a rule-based check turns findings into flags, you handle one flag at a time, and sending unlocks when none are left](/blog/onboard/privacy-check.svg "How the privacy check works. You can't skip a flag, but you always have the final say.")

### 4. Every student's story, as a journey

![OnBoard student journey timeline with updates and praises (sample data)](/projects/onboard-journey.jpg "A student journey: each chapter is a point on the line, marked as an update, a praise or a prayer need (sample data).")

Moments about the same student can be strung together into a **journey**. Each chapter is a dot on a curving timeline, tagged as Praise, Update or Prayer need, and marked "Shared" once supporters can see it. A journey can stay on "Still praying" or be marked answered, and new chapters are added at the bottom.

Prayer requests also get their own **Prayer board**: one card per request, a prayer thread showing how many people have prayed, and buttons to post an update or mark it answered. Filters switch between "Still praying" and "Answered".

### 5. The supporter app

![OnBoard partner home with the latest update and today's prayer requests (sample data)](/projects/onboard-partner.jpg "The supporter app: the latest update, a note when you are caught up, and today's prayer requests (sample data).")

Supporters get their own installable app with four tabs: Home, Letters, Quick updates and Prayer. Home shows the newest update with "Read it" and "Play story" buttons, a "Haven't caught up" note that says when there is nothing else new, and a "Pray today" list of requests. Supporters can pray along and reply, and those prayers and replies show up back on the worker's home screen.

## Under the hood

![Diagram of OnBoard's flow: capture, notebook, letter editor, privacy check, supporter app, and back to the worker's home screen](/blog/onboard/flow.svg "One moment's path through both apps. The two amber steps are where the guardrails live.")

### 1. Two installable web apps

What it does for the user: both apps can be installed to a phone's home screen and opened like a normal app.

The specifics: the worker and supporter apps are separate progressive web apps (PWAs: websites that can be installed and opened like apps). Both are built with React 18 and Vite 5, with TanStack Query for loading data and React Router for screens. They share packages for the user interface and data shapes, and both talk to OnBoard's server through one versioned API.

### 2. AI on a short leash

What it does for the user: drafts built only from what you wrote down.

The specifics: OnBoard's AI features use Gloo AI Studio and Gemini. [NEEDS BRIAN: which one does which job (drafting, grammar, insights, themes), and in one line how the "only your own notes, no added facts or verses" rule is kept, without describing backend code.] The editor keeps the source notes on screen next to the draft, so the writer can check every sentence against what they wrote.

### 3. Voice memos with Whisper

What it does for the user: talk instead of type when your hands are full.

The specifics: a capture can be a voice memo, and Whisper (an open speech-to-text model) turns it into text, so it can be used like any other note.

### 4. Privacy rules that live on the server

What it does for the user: the same rules apply no matter which device a letter is written on.

The specifics: the privacy rules are enforced by OnBoard's server, which is the single source of truth for them. The apps show the flags and the worker's choices. OnBoard has **three privacy levels**; the badge at the top of the worker app shows the current one ("Open" in these screenshots). [NEEDS BRIAN: the names of the other two levels and what each one changes.] The check in the screenshot is labeled "Rule-based check".

### 5. Tested on phones and computers

What it does for the user: fewer surprises on the device they actually use.

The specifics: the team's repository has 31 end-to-end test files written with Playwright (a tool that drives a real browser), set up to run at phone and desktop sizes.

> How I made these screenshots without showing any team code: I had Claude Code run only the two front ends on my machine, with every request to the server answered inside the browser by a small fake API full of made-up people ("Sam (sample)", "Avery Sample"). No backend code ran, and every screen rendered with zero console errors.

## The hackathon

The 2026 Gloo AI Hackathon drew more than 1,000 participants. Our team of six was Christopher Lee, Thanh Tran, Rita Dong, Javier Soto, Jedidiah Gabrielle Santos, and me. My part: I led the team, contributed ideas, built the prototype, and helped with the initial pitch. We refined the app through feedback from users and mentors.

[NEEDS BRIAN: how long the hackathon ran, and one moment from it you'd like to share (a pivot, a piece of mentor feedback, the pitch).]

We also asked testers how OnBoard compared with what they do now. Of 7 survey responses, 5 said sending an update with OnBoard felt faster than what they do now. OnBoard won **Best of the Ministry Track** and a **$20,000 team prize**.

## What's next

We're working on upgrades internally before releasing more broadly.

## A few lessons

- **Make privacy part of the path, not a setting.** The check sits between "draft" and "send", so nobody has to remember to turn it on.
- **Give the AI less room, not more.** Drafting only from your own notes, with those notes on screen, keeps a letter true to what happened.
- **Ask real users early.** Seven survey responses is a small number, but it was a real signal on the core promise: faster updates.
- **You can show your work without showing the code.** A fake API in the browser let me share every screen while the team's code stays private.

## Say hi

The code is private, but I'm happy to talk through how OnBoard works. Find me on [LinkedIn](https://www.linkedin.com/in/brian-tea) or [email me](mailto:briantea716@gmail.com), and see the other winners on the [Gloo AI Hackathon page](https://gloo.com/ai/hackathon/2026-winners).
