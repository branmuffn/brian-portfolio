---
title: Scribe Bot: My Conversations, Transcribed on a 2014 MacBook at Home
subtitle: A self-hosted app that turns recordings into transcripts, tasks, decisions and people notes, while the audio never leaves my home server.
project: Scribe Bot
date: 2026-12-10
readMinutes: 10
hero: /projects/scribe-bot-today-2026-12.jpg | Scribe Bot's Today page in Demo mode, with counts of what is waiting and the day's tasks in time order | The Today page in Demo mode: only what needs me, pulled from made-up meetings.
links: Try the demo=https://scribe-bot.vercel.app ; GitHub=https://github.com/branmuffn/scribe-bot-demo
stack: Python 3.12, FastAPI, HTMX, SQLite FTS5, sherpa-onnx, Claude, Claude Code
---
Scribe Bot is a private app that turns my recorded conversations into searchable transcripts, tasks with owners and due dates, decisions and notes about people. Speech recognition runs on an old 2014 MacBook Pro at home, so the audio never leaves the house. **[Try the demo](https://scribe-bot.vercel.app)** (made-up meetings, nothing is recorded or sent).

## Where the idea came from

I record a lot of conversations for future reference: work meetings, school meetings, catch-ups with friends. What I really wanted was a second brain. Remember what people told me (what they're doing next week, a birthday, what's going on in their life), remember the tasks that came out of a meeting, and slowly build toward one master to-do list. I also wanted to judge my own speaking: filler words, "umm", pace.

Recording is the easy part. Turning a 45-minute recording into "who owes what by when" is the hard part, and most tools that do it send your audio to someone else's cloud. So I built my own and ran it on hardware I already had.

[NEEDS BRIAN: confirm this line] I built it by directing Claude Code: a written spec first, then a decision log, then small steps, each with tests. Claude Code wrote the code; I made the calls and tested every round. The MVP came quickly. The hard part was everything after: making it smooth, fast, good-looking and something I actually want to open every day.

## How it works for me

### 1. Record on my phone

I record with Google Recorder on my phone. The file syncs to the home server on its own, and new recordings arrive in about 10 seconds on Wi-Fi or cellular. For a single file from another app, Share > Scribe Bot works too.

### 2. The Inbox asks first

Nothing runs until I say so. Each new recording waits in the Inbox with its length, an estimated processing time and an estimated AI cost. I pick **Summarize** (AI notes), **Transcribe** (text only, free), **Process at** a set time, **Remind me**, or **Delete**.

![The Scribe Bot Inbox with a made-up recording open, showing Summarize at 34 minutes and $0.04, Transcribe at 34 minutes and free, and buttons for Process at, Remind me and Delete](/blog/scribe-bot/inbox.jpg "Before anything runs, each choice shows its time and cost. Here Summarize is about 34 minutes and $0.04, and Transcribe is free (demo data).")

Anything still waiting at night gets handled anyway. From 1 to 7 AM the server works through the Inbox oldest first, transcribing only: speech to text and who spoke, no AI and no cost. The first night it cleared 30 recordings with zero failures and was done by 6:52 AM.

### 3. A conversation page

Each conversation gets a title, a short or detailed summary, "you owe" and "they owe you" lists, decisions, notes about people, and the full transcript. A bar shows who talked how much. Every item links back to the transcript line it came from, so I can check any claim in one tap.

![A made-up Scribe Bot conversation with its summary, tasks both ways and the transcript beside it](/projects/scribe-bot-conversation-2026-12.jpg "One conversation: summary, tasks both ways, and the transcript it came from (demo data).")

### 4. Play any line, fix any speaker

Tap a line and the audio plays from that word. Tap a coloured name to change who said it, split a line where someone else starts, or fix a misheard word. When I name "Speaker 2", every mention of "Speaker 2" in the notes becomes the real name, with no new AI call.

![Phone-width walk through a made-up talk: the summary and tasks, a task sheet, a highlighted transcript line, and the Who said this line picker](/blog/scribe-bot/transcript.mp4 "One talk on a phone: the summary, a task, a highlighted line, and the picker that changes who said it (demo data).")

### 5. Today, Tasks and Search

**Today** shows only what needs me: counts on top, my day in time order around a "Now" line, and late promises from other people with a bell to nudge them. **Tasks** collects every task from every conversation. A short swipe shows buttons and a long swipe does the first action, but a long swipe never spends money. **Search** covers transcripts, notes and tasks, with the match highlighted.

![Search for the word launch across made-up talks: 68 hits in 4 talks, with tabs for lines, tasks and decisions and the word highlighted in each snippet](/blog/scribe-bot/search.jpg "Search for 'launch': 68 hits in 4 talks, split into lines, tasks and decisions, with filters for who, who said it, date and sort (demo data).")

There's also a speaking page that counts my words per minute, my longest stretch, how many questions I asked and my filler words ("um", "uh", "you know"). That one is just for me.

### 6. Costs and the Data Ledger

The Costs page shows spend against the monthly cap and a ledger of every call that left the server.

![The Costs page: $0.00 today, $0.19 this month (2% of the $10 cap), $2.34 all time, a 30-day bar chart and a per-talk cost list](/blog/scribe-bot/costs.jpg "Every AI call comes from the Data Ledger. This month is 2% of the $10 cap, and each talk shows what it cost (demo data).")

## Under the hood

![Diagram of the Scribe Bot pipeline from phone recording to the web app, with the Inbox choice splitting into Transcribe only or Summarize with Claude](/blog/scribe-bot/arch.svg "The whole path. Audio stays on the home server; only text I choose to summarize goes to Claude.")

### 1. Phone to home server, no open ports

Syncthing moves the files (BasicSync on the phone). The phone folder is send-only and the server folder is receive-only, so deleting a file on the phone never deletes the server's copy. Discovery and relays are off, and everything travels over Tailscale, a private network between my own devices. The router has no open ports.

### 2. Speech to text on a 2014 laptop

Before writing the app, I spent a whole milestone measuring the hard parts on the real server. Speech runs on **sherpa-onnx** with **Parakeet TDT 0.6B**, an English speech model, in a compressed int8 version. macOS's built-in `afconvert` turns the audio into 16 kHz mono first, so there's no ffmpeg.

One surprise: the voice activity detector (VAD, the part that finds speech in silence) was the main cause of missing words. It dropped short replies. Cutting the audio at quiet points into ~28-second chunks instead brought them back and was faster (5.6 vs 7.8 minutes per audio hour). On a call I hand-corrected word by word:

:::stats
8.7% | word error rate (Google Recorder: 13.8%)
95% | of words given to the right speaker (Recorder: 85%)
~15 min | end to end per hour of audio
:::

### 3. Who said what

Speaker separation uses pyannote segmentation plus **TitaNet small** voice embeddings. The clustering threshold matters a lot: on a two-person call, 0.7 found 39 speakers, 1.2 found exactly 2, and 1.3 merged everyone into 1. I kept 1.1 and fold any voice with less than 8 seconds of talk into the nearest speaker. Bigger models did worse: TitaNet large got only 51.5% of words to the right person.

A **voiceprint** is an averaged voice embedding (numbers, not audio). A match above 0.5 names the speaker, and anything under 0.85 asks me to confirm. One rule I like: if my voice plus one other cover 95% of the talk time, it's a 1:1, and the call is re-separated as exactly two speakers. A "This was a 1:1" button forces it.

### 4. Why I dropped local AI

The plan was to run the summaries locally too. I tested four local models with llama.cpp on the server against an answer key of 18 key items from a 23-minute call:

| Model | Key items caught | Time |
|---|---|---|
| Claude Sonnet (cloud) | 16 of 18 (89%) | ~12 s |
| Gemma 4 12B (local) | 7 of 18 (39%) | 32.5 min |
| Qwen 3.5 9B (local) | 7 of 18 (39%) | 16.1 min |

Gemma used 13.2 of the 16 GB of RAM, and the heat pushed the CPU down to 35 to 50% of its speed. So the AI step moved to Claude, the local models were deleted (12 GB freed), and speech stayed local.

### 5. Patch, don't rewrite

The AI never retypes the transcript. It reads numbered lines and returns structured notes, and every task, decision and fact must cite its line number. Due dates are copied as said ("later next week"), never invented. Items with confidence under 0.6 wait in the Inbox for me. Corrections are applied by code: known mishearings are fixed with a glossary find-and-replace, and naming a speaker patches the notes. The first output design scored 28 of 28 items right on a 42-minute 1:1 I rated by hand.

### 6. Privacy and cost as rules, not promises

- **Transcribe** (text only) means nothing from that talk goes to any AI. (It started as a "Private" switch, became the Inbox choice "Transcript only" in November 2026, and the button now simply says Transcribe.)
- **The Data Ledger** gets one row for every outbound call, blocked and failed ones included: time, account, model, tokens, cost, the provider's training policy, and a description of what was sent, never the content itself.
- **Hard caps.** Before every call the app estimates the cost (about one token per 4 characters) and blocks the call if it would pass the $10 monthly cap. Alerts fire at 50%, 80% and 100%. A meeting hour costs about 12 to 13 cents.
- **Keys** live only in the macOS Keychain and are scrubbed from logs. LiteLLM, the AI router, is pinned to one exact version because the package had malicious releases on PyPI in 2026.
- It never sends a message or posts for me. Discord gets health alerts only, never meeting content.

### 7. One SQLite file for data, search and jobs

No database server and no Redis. Search is SQLite **FTS5** full-text search with stemming, so "launched" finds "launch". The job queue lives in the same file, and every pipeline step saves its output before it's marked done:

![Diagram of a seven-step job surviving a power cut: steps 1 to 3 saved, the job resumes at step 4 after a restart](/blog/scribe-bot/queue.svg "A crash or power cut costs at most one step. The job picks up where it stopped.")

```python
# scribe_bot/core/queue.py (public repo, simplified): pick the next job
row = conn.execute(
    "SELECT * FROM job WHERE status IN ('running', 'pending') "
    "ORDER BY status = 'pending', id LIMIT 1").fetchone()
# A job still marked 'running' means the worker died mid-job,
# so it goes first, and its finished stages are skipped.
```

A failing step retries up to 3 times, then waits for a "Try again" button that resumes at that step. Pause puts the job back in line without using up a try. On heat, the server drops to half its cores at 90 °C and pauses at 95 °C.

### 8. A web app that feels like an app

FastAPI renders the pages and HTMX swaps parts of them, with hand-written CSS and no build step. It installs on a phone or desktop as a PWA. A test fills a database with 300 hour-long synthetic conversations and 400 people and fails if any main page takes over 1 second on the old server. In real use, the server answers most pages in 15 to 30 ms, phone loads take 0.3 to 0.4 seconds, and in the week of December 7 not one load took over a second. It also works with a keyboard and screen readers, and gets checked at 320 px wide in Chromium and Firefox.

### 9. Deploys that undo themselves

One command pulls the code, syncs packages, runs migrations, restarts both services and checks health (database, disk, the web app, the worker). If the check fails, it rolls back to the previous version by itself. The first real deploy included a deliberate failed deploy to prove it. Every night an encrypted backup goes to Google Drive, and once a month it test-restores one.

### 10. The public demo

The code is public in [scribe-bot-demo](https://github.com/branmuffn/scribe-bot-demo), with fresh history and made-up meetings. On Vercel, the app builds a demo folder on start-up, with no keys, no speech models and no worker, so nothing is transcribed or charged and changes reset. Moving the speech and AI libraries out of the default install shrank the server bundle from about 395 MB to 57 MB. The public repo has 875 tests, all on synthetic data, and GitHub Actions runs them plus a secret scan on every push.

## A few lessons

- **Measure before you build.** Two days of benchmarks killed the local AI plan before I wrote any app code for it.
- **The UI is the real work.** The pipeline worked early. Making it fast, calm and pleasant took most of the time.
- **Write decisions down.** A locked decision log kept the AI from quietly re-arguing settled choices.
- **Boring is a feature on old hardware.** One SQLite file and one worker means fewer things to break at 3 AM.
- **Privacy is easier to trust as code.** Caps, a ledger and a tested text-only path beat a promise to myself.

## Try it

Click through the **[demo](https://scribe-bot.vercel.app)** on a phone or a computer, or read the **[code on GitHub](https://github.com/branmuffn/scribe-bot-demo)** and run Demo mode with one command. One note if you run it for real: recording people has rules, and some states, including Massachusetts, need everyone's consent first. Questions or ideas? [Say hi](mailto:briantea716@gmail.com).
