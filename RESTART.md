# How to pick this project back up

A plain-language guide to stopping, restarting, and finding everything for your portfolio site.

---

## The places your project lives

| Part | What it is | Link / location | When you'll need it |
|---|---|---|---|
| **This folder** | All the code | `~/Projects/brian-portfolio` on your Mac | Every time. Always start Claude here. |
| **Private source facts** | `resume.pdf` and `about-me.md` (never published) | Your private notes (kept outside this repo) | When a card or the resume changes. |
| **GitHub** | Public copy of the code. Pushing to it publishes the site | https://github.com/branmuffn/brian-portfolio | Rarely. Claude pushes for you. |
| **Vercel** | Hosts the live website | https://briantea.vercel.app (dashboard: https://vercel.com, project `brian-portfolio`) | Only if a deploy fails or you add a custom domain. |

How they connect: **code in this folder → pushed to GitHub → Vercel builds and publishes it automatically.**

The portfolio has no database. **Supabase** is only used by Split Tea (the Splitwise clone)
(`~/Projects/splitwise-clone`, see its own `RESUME.md`).

---

## Your other linked projects

| Project | Live | Code | Keep in mind |
|---|---|---|---|
| Split Tea (Splitwise clone) | https://split-tea.vercel.app | https://github.com/branmuffn/splitwise-clone (local: `~/Projects/splitwise-clone`) | Supabase pauses free projects after ~1 week of no use. Before a demo, open the site; if it errors, go to supabase.com and click **Restore project**. |
| Pledge dashboard | https://klrju2rpjcgffbf5yktsqp.streamlit.app/ | https://github.com/branmuffn/fc-dashboard | Streamlit apps sleep when nobody visits (waking takes ~35 s; the card says "may take ~30 s to wake"). Open it before a demo and click the wake-up button. |
| Downstream | https://downstream-map.vercel.app (`?demo=1` for the demo) | https://github.com/branmuffn/downstream-app | Not connected to GitHub: publish with `npx vercel --prod` from its folder (needs `npx vercel login`). |
| Frontline Squad | https://frontlinesquad.vercel.app | https://github.com/branmuffn/frontline-squad | Push to `main` publishes it. |
| Scribe Bot | demo: GitHub only | https://github.com/branmuffn/scribe-bot-demo | The real app is private and runs on a home server. |
| OnBoard | (no permanent live link) | team repo, private | The card links the hackathon winners page, not the code (decided 2026-11-11). |

---

## Stopping

1. Type `/exit` in Claude Code (or press `Ctrl+C` twice).
2. That's it. The website keeps running on its own, even with your laptop off.

---

## Starting again

1. Open **Terminal**.
2. Run:
   ```
   cd ~/Projects/brian-portfolio
   claude
   ```
   Starting in this folder makes Claude automatically read `CLAUDE.md`, the project's instructions
   and history.
3. A good first message:
   > Read CLAUDE.md and RESTART.md. Then [describe what you want to change].

**Other ways to restart:**
- `claude --continue`: reopens your most recent conversation where it left off.
- `claude --resume`: pick from a list of past conversations.
- A fresh `claude` session is usually best; `CLAUDE.md` has the full context.

---

## Check you're still connected

Run these in your own Terminal (or in Claude Code with `!` in front):

| Check | Command | Good result |
|---|---|---|
| GitHub | `gh auth status` | "Logged in to github.com account branmuffn" |
| Vercel | `npx vercel whoami` | Your Vercel username |

If either isn't logged in, run `gh auth login` or `npx vercel login` **in your own Terminal** and
follow the prompts. You never need to give Claude a password.

---

## Common tasks and what to say

| You want to… | Tell Claude… |
|---|---|
| Add or edit a project | "Update the [project] card: [details]. Facts only, no em dashes. Commit and push." |
| Change your intro or headline | "Rewrite the hero intro to say [idea]. Show me before pushing." |
| Add a new job or degree | "Add [role, org, dates] to the timeline." |
| Check the live site | "Check the live site and tell me if anything is broken." |
| Undo a bad change | "The last change broke [thing]. Roll it back." |

Everything visible on the page is in **`app/content.ts`**. You can also edit that file yourself,
then run `git push` to publish.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| Claude can't push to GitHub | Run `gh auth status` in Terminal. If logged out, run `gh auth login`. |
| Claude can't deploy / Vercel asks you to log in | Run `npx vercel login` in Terminal. |
| The site shows errors after a change | Tell Claude what you saw. Vercel keeps old versions and can roll back. |
| `gh` says "permission denied" on `~/.config` | In your own Terminal: `sudo chown -R $(whoami):staff ~/.config` |

---

## Working on a different computer

1. Install Node.js, the GitHub CLI (`brew install gh`), and Claude Code.
2. In Terminal:
   ```
   gh auth login
   git clone https://github.com/branmuffn/brian-portfolio.git
   cd brian-portfolio
   npm install
   npx vercel login
   npx vercel link        # pick the brian-portfolio project
   ```
3. Copy `resume.pdf` and `about-me.md` over yourself if you want Claude to use them. They are
   **not** on GitHub on purpose.

---

## Never share

- `resume.pdf` and `about-me.md` (phone number and private notes). They're kept off GitHub and Vercel.
- Your passwords or login codes. Claude never needs them.
