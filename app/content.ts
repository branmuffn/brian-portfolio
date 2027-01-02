// All site copy lives here. Edit this file to update the page.

// Pictures are imported, not typed as paths: the browser may then keep each one for good (its name changes when the picture
// does), so a second visit asks the server for none of them (2026-12-24).
import onboardPoster from "../public/projects/clips/onboard.jpg";
import onboard from "../public/projects/onboard.jpg";
import onboardLetter from "../public/projects/onboard-letter.jpg";
import onboardPrivacy from "../public/projects/onboard-privacy.jpg";
import onboardNotebook from "../public/projects/onboard-notebook.jpg";
import onboardJourney from "../public/projects/onboard-journey.jpg";
import onboardPrayer from "../public/projects/onboard-prayer.jpg";
import onboardPartner from "../public/projects/onboard-partner.jpg";
import frontlinePoster from "../public/projects/clips/frontline.jpg";
import frontline from "../public/projects/frontline.jpg";
import frontlineEditor from "../public/projects/frontline-editor.jpg";
import frontlineVehicles from "../public/projects/frontline-vehicles.jpg";
import frontlineMenu from "../public/projects/frontline-menu.jpg";
import scribeBotPoster from "../public/projects/clips/scribe-bot.jpg";
import scribeBotToday from "../public/projects/scribe-bot-today-2026-12.jpg";
import scribeBotConversation from "../public/projects/scribe-bot-conversation-2026-12.jpg";
import scribeBotHowItWorks from "../public/projects/scribe-bot-how-it-works.jpg";
import scribeBotTasks from "../public/projects/scribe-bot-tasks-2026-12.jpg";
import todoToday from "../public/projects/todo-today.jpg";
import todoBacklog from "../public/projects/todo-backlog.jpg";
import todoRecurring from "../public/projects/todo-recurring.jpg";
import todoGmail from "../public/projects/todo-gmail.jpg";
import todoGmailAdded from "../public/projects/todo-gmail-added.jpg";
import todoDay from "../public/projects/todo-day.jpg";
import downstreamPoster from "../public/projects/clips/downstream.jpg";
import downstream from "../public/projects/downstream.jpg";
import downstreamDigest from "../public/projects/downstream-digest.jpg";
import downstreamScore from "../public/projects/downstream-score.jpg";
import splitTeaPoster from "../public/projects/clips/split-tea.jpg";
import splitTeaGroup from "../public/projects/split-tea-group.jpg";
import splitTeaItemized from "../public/projects/split-tea-itemized.jpg";
import splitTeaCharts from "../public/projects/split-tea-charts.jpg";
import pledgePoster from "../public/projects/clips/pledge.jpg";
import pledgeDashboard from "../public/projects/pledge-dashboard.jpg";
import pledgeBreakdown from "../public/projects/pledge-breakdown.jpg";
import pledgeLapsed from "../public/projects/pledge-lapsed.jpg";

export const profile = {
  name: "Brian Tea, P.E.",
  tagline: "Engineer. Learner. Builder.",
  headline: "Tinkering with AI to make games, tools, and things that (mostly) work.",
  intro: [
    "I spent six years at Dow Chemical leading engineering programs up to $55M, then spent summer 2026 at TD Bank digging into synthetic identity fraud with Python, SQL, and SAS.",
    "Now I'm finishing a Master's in Analytics at Georgia Tech and building with data, automation, and AI. Recent projects include an award-winning app for missionaries, a private transcription app, and a browser game.",
  ],
  location: "Boston, MA",
  site: "https://briantea.vercel.app", // canonical URL for metadata, robots.txt and sitemap.xml
  description: "Technical program manager and analyst. Data, automation, and AI.", // meta and link-preview text
  email: "briantea716@gmail.com",
  linkedin: "https://www.linkedin.com/in/brian-tea",
  linkedinLabel: "linkedin.com/in/brian-tea",
  github: "https://github.com/branmuffn",
  githubLabel: "github.com/branmuffn",
  resume: "/Brian-Tea-Resume.pdf",
};

// title: the screen's name; caption: what it shows and why it matters (one sentence)
export type Shot = { src: string; alt: string; width: number; height: number; title?: string; caption?: string };
// A narrated video tour with captions (public/projects/clips/, 1280x896 .mp4 with sound; Brian OK'd v5 on 2026-12-19).
// The panel's "Screenshots | Video tour" switch opens it.
export type Clip = { src: string; poster: string; seconds: number; caption: string };

export type Project = {
  title: string;
  /** A shorter title for the card on a phone, where it stands beside the picture. */
  cardTitle?: string;
  titleBreaks?: string; // the title with soft hyphens (\u00ad) where a long name may break on phones under 375px (browsers never hyphenate capitalized words)
  context: string;
  /** The longer line inside the project window. */
  windowContext?: string;
  oneLine: string; // the card on the main page: one short sentence
  summary?: string; // the panel: about two lines
  details?: string[]; // panel bullets, max 3; projects with screenshots use captions instead
  metric?: { value: string; label: string; short?: string }; // short: for the small picture on a phone
  tools?: string[]; // "Built with": the 3-4 main pieces, not a skills claim
  status?: string; // badge on the card (not repeated in the panel)
  cardBadge?: string; // replaces `status` on the card when there is something better to show
  award?: string;
  role?: string;
  team?: string;
  links?: { href: string; label: string; note?: string }[]; // note: short hint shown next to the link
  cardLink?: string; // the card's own line for the first link (defaults to "Try the demo"); use it when the first link is not a demo
  shots?: Shot[]; // screenshots in public/projects/ (2x), each with a caption shown under it in the panel
  clip?: Clip;
  next?: string[]; // what's in progress now, shown as its own "In progress" note
  navLabel?: string; // short name for the phone scroll rail's outline (defaults to the title)
};

const desk = (src: string, alt: string, title: string, caption: string, height = 1500): Shot => ({ src, alt, width: 2400, height, title, caption });

export const projects: Project[] = [
  {
    title: "OnBoard",
    titleBreaks: "On\u00adBoard",
    context: "Gloo AI Hackathon 2026 · Team project",
    windowContext: "Frontier Commons · Gloo AI Hackathon 2026 · Team project", // only inside the window (Brian, 2026-12-31)
    award: "Winner, Best of the Ministry Track · $20,000 team prize",
    status: "In progress",
    cardBadge: "Winner",
    oneLine: "Turns moments from the field into prayer requests and newsletters, without exposing the people missionaries serve.",
    summary:
      "A mobile app that helps missionaries and small or understaffed ministries turn moments from the field into prayer requests and newsletters.",
    clip: { src: "/projects/clips/onboard.mp4", poster: onboardPoster.src, seconds: 70, caption: "One note through the app: AI tags, a privacy check that swaps a full name for an initial, then a supporter taps I prayed (sample data)." },
    shots: [
      { src: onboard.src, alt: "OnBoard worker home screen with recent moments and prayer requests (sample data)", width: 2400, height: 1500, title: "Home", caption: "Capture a moment in seconds, see today's prayers, and get AI suggestions for who to check in on." },
      { src: onboardLetter.src, alt: "OnBoard letter editor with related notes from the notebook alongside (sample data)", width: 2400, height: 1500, title: "Letter editor", caption: "AI drafts prayer requests and newsletters only from your own notes, shown alongside. No added facts or verses." },
      { src: onboardPrivacy.src, alt: "OnBoard privacy check flagging a student's full name before a letter is sent (sample data)", width: 2400, height: 1500, title: "Privacy check", caption: "Flags a student's full name and suggests \"A.\" instead. Nothing is sent until you approve each flag." },
      { src: onboardNotebook.src, alt: "OnBoard notebook of captured moments with tags and search (sample data)", width: 2400, height: 1500, title: "Notebook", caption: "Every moment you captured, tagged and searchable by words, tags, or a student's name." },
      { src: onboardJourney.src, alt: "OnBoard student journey timeline with updates and praises (sample data)", width: 2400, height: 1500, title: "Student journey", caption: "Each student's story as a timeline of updates and praises, which supporters can follow." },
      { src: onboardPrayer.src, alt: "OnBoard prayer board with a request, its prayer thread, and Update and Answered buttons (sample data)", width: 2400, height: 1500, title: "Prayer board", caption: "Prayer requests on one board. Post updates and mark them answered." },
      { src: onboardPartner.src, alt: "OnBoard partner home with the latest update and today's prayer requests (sample data)", width: 2400, height: 1500, title: "Supporter app", caption: "Supporters see the latest update and today's prayer requests, pray along, and reply." },
    ],
    metric: { value: "5 of 7", label: "testers said sending an update felt faster than what they do now" },
    role: "Led the team, contributed ideas, built the prototype, and helped with the initial pitch.",
    team: "Christopher Lee, Thanh Tran, Rita Dong, Javier Soto, Jedidiah Gabrielle Santos, and me",
    tools: ["React", "Gloo AI Studio", "Gemini", "Whisper"],
    links: [{ href: "https://gloo.com/ai/hackathon/2026-winners", label: "Hackathon winners" }],
    cardLink: "See the winners", // the first link is the hackathon's winners page, not a demo
    next: ["Working on upgrades internally before releasing more broadly."],
  },
  {
    title: "Frontline Squad",
    context: "Browser game · Personal project",
    status: "Live",
    cardLink: "Play it", // the game is fully live, not a demo (Brian, 2026-12-16)
    oneLine: "A browser shooter with 12 modes, 7 maps, a map editor, and 12-player multiplayer. No install, no account, no game server.",
    summary:
      "A first-person shooter that runs in the browser with no install, no account, and no game server. Inspired by Combat Arms, with some Halo and Call of Duty mixed in. Plays on phones too, with touch controls, and installs to the home screen so solo matches work offline.",
    clip: { src: "/projects/clips/frontline.mp4", poster: frontlinePoster.src, seconds: 36, caption: "Pick a mode, a map and the bots, choose a loadout, then a team match on Steel Yard." },
    shots: [
      { src: frontline.src, alt: "Frontline Squad gameplay: a team deathmatch on the Gorge map", width: 2400, height: 1350, title: "Team deathmatch", caption: "One of 12 modes on 7 maps, with bots, vehicles, and up to 12 players peer to peer." },
      desk(frontlineEditor.src, "Frontline Squad map editor with blocks, walls and team spawns placed on an empty map", "Map editor", "Build a map from blocks, walls, ramps, and spawns, then test-play it with bots.", 1350),
      desk(frontlineVehicles.src, "Frontline Squad vehicles on Cascade Gorge: a jeep with a gunner turret, an ATV and a helicopter", "Vehicles", "Optional vehicles: a jeep with a gunner turret, an ATV, a helicopter, and an attack flyer.", 1350),
      desk(frontlineMenu.src, "Frontline Squad main menu with game modes, maps, bot skill and the map editor", "Main menu", "Pick a mode, map, and bot skill. The whole game is one HTML file, with art and sound generated in code.", 1350),
    ],
    metric: { value: "80+", label: "automated test scripts, most of them playing the game in a real browser" },
    role: "Set the vision, play-tested every build, and decided what to keep, cut, and fix. Claude wrote most of the code.",
    tools: ["three.js", "WebRTC", "Playwright", "Claude Code"],
    links: [
      { href: "https://frontlinesquad.vercel.app", label: "Play it" },
      { href: "https://github.com/branmuffn/frontline-squad", label: "GitHub" },
    ],
  },
  {
    title: "Synthetic identity fraud analysis",
    navLabel: "Fraud analysis",
    context: "TD Bank · Summer 2026",
    oneLine: "Found the small slice of card accounts behind an outsized share of fraud losses.",
    summary: "Investigated synthetic identity fraud in the Target Circle Card portfolio using portfolio and credit bureau data.",
    metric: { value: "~7%", label: "of loss dollars came from ~0.25% of accounts", short: "of losses from ~0.25% of accounts" },
    tools: ["Python", "SQL", "SAS"],
  },
  {
    title: "Scribe Bot",
    context: "Self-hosted app · Personal project",
    status: "Live",
    oneLine: "A private app that turns recorded conversations into searchable transcripts, tasks, and decisions.",
    summary: "A private, self-hosted app that turns recorded conversations into searchable transcripts, tasks, decisions, and people notes. On a phone it installs to the home screen, and your talks with their transcripts, your people and your open tasks stay readable offline.",
    clip: { src: "/projects/clips/scribe-bot.mp4", poster: scribeBotPoster.src, seconds: 54, caption: "Today, a made-up 1:1 with its summary and promises, then Tasks: mark one done and see what others owe you." },
    shots: [
      desk(scribeBotToday.src, "Scribe Bot's Today page in Demo mode: counts of what is waiting, the day's tasks in time order, and folds for late promises and recent talks, from made-up meetings", "Today (demo data)", "Only what needs you: counts on top, your day in time order, and the promises others made to you, pulled from recorded conversations.", 1612),
      desk(scribeBotConversation.src, "A made-up Scribe Bot conversation with its summary, tasks and transcript", "A conversation", "Each conversation gets a summary, tasks both ways, decisions, and a transcript you can correct. Speech recognition runs on a home server.", 1612),
      desk(scribeBotHowItWorks.src, "Diagram of how Scribe Bot works: phone recording, speech to text on the home server, a privacy check, and the web app", "How it works", "Speech to text runs on the home server. Private conversations never reach a cloud AI; for the rest, Claude sees text only, within cost caps.", 1612),
      desk(scribeBotTasks.src, "Scribe Bot's task list across all conversations (demo data)", "Tasks", "Every task from every conversation in one list, with due dates and who is waiting on whom.", 1612),
    ],
    tools: ["Python", "FastAPI", "sherpa-onnx", "Claude"],
    links: [
      { href: "https://scribe-bot.vercel.app", label: "Try the demo" },
      { href: "https://github.com/branmuffn/scribe-bot-demo", label: "GitHub" },
    ],
  },
  {
    title: "To-do system",
    context: "Google Sheets + Apps Script · Personal project",
    status: "In progress",
    oneLine: "One Google Sheet that shows what to start today, so important work begins before the deadline pressure.",
    summary:
      "My tasks were spread across a weekly Excel workbook, notes I sent myself, snoozed emails and calendar reminders, and unfinished items kept getting moved from week to week. I pulled them into one free Google Sheet: every task has a show-up date, so important work reaches the Today list early enough to start calmly.",
    shots: [
      desk(todoToday.src, "To-do system Today tab: top 3 focus items, then tasks that need attention now, repeating ones included (sample data)", "Today (sample data)", "My top 3 focus items sit at the top. Below them, formulas list what needs attention now (repeating tasks included) and count what is coming up in the next 2 weeks. Tick a box to finish a task; one more box undoes the last tick."),
      desk(todoBacklog.src, "To-do system Master Backlog with status, start-by dates and deadlines (sample data)", "Master Backlog", "Every task in one list. Start By decides when a task shows up; Deadline is for real due dates only. Status fills itself."),
      desk(todoRecurring.src, "To-do system Recurring tab with repeat rules and next due dates (sample data)", "Recurring", "Repeating tasks, either every so often from the last time or a set number of times per week or month."),
      desk(todoGmail.src, "Add to To-Do panel beside an email in Gmail, with Task, Category, Start by and Deadline filled in (sample data)", "Add from Gmail (sample data)", "Open an email, type the task and a start day in plain words like \"Thu 5pm\", and it lands in the sheet with a link back to the email, so emails stop doubling as reminders."),
      desk(todoGmailAdded.src, "The Add to To-Do panel before and after pressing Add: the saved task, category, start time and deadline, with Undo (sample data)", "Added, with Undo", "After Add, the panel shows exactly what was saved, with a link to the sheet and an Undo."),
      desk(todoDay.src, "Diagram of a day with the to-do system: morning check, focus blocks, two short sorts, evening check-in", "How a day works", "A 2-minute morning check, focus blocks for hard work, two short sorts for new items, and a 2-minute evening check-in. A script tidies the sheet every night."),
    ],
    tools: ["Google Sheets", "Apps Script", "Gmail add-on"],
  },
  {
    title: "Downstream",
    titleBreaks: "Down\u00adstream",
    context: "Proposed OMSA capstone",
    windowContext: "Proposed OMSA capstone with Frontier Commons and IFI",
    status: "In progress",
    oneLine: "Shows IFI which U.S. cities to check on when a crisis hits international students' home countries.",
    summary:
      "A tool I'm building for IFI, which serves international students. When a crisis hits a country, it shows which U.S. cities have the most students from there, so staff know where to check in first.",
    clip: { src: "/projects/clips/downstream.mp4", poster: downstreamPoster.src, seconds: 56, caption: "A rising country signal, the places with its students ranked by priority, and why Houston ranks first (mock data)." },
    shots: [
      desk(downstream.src, "Downstream map of U.S. metros ranked by priority score for a rising country signal (mock data)", "Map", "Pick a country with rising instability to see which U.S. metros have the most of its students, ranked."),
      desk(downstreamDigest.src, "Downstream weekly digest preview: a short Monday email listing places to check in on (mock data)", "Weekly digest", "A short Monday email lists the top places to check in on, and staff mark each flag useful or not."),
      desk(downstreamScore.src, "How the Downstream priority score works, with adjustable assumptions and a worked example (mock data)", "How the score works", "Every ranking is explained: how unstable the country is this week, times how many of its students are there."),
    ],
    tools: ["JavaScript", "D3", "Supabase"],
    links: [{ href: "https://downstream-map.vercel.app/?demo=1", label: "Try the demo" }],
    next: ["Building the real dataset of students by country for every U.S. metro, from public government and university data. The prototype runs on mock data."],
  },
  {
    title: "Split Tea",
    context: "Frontier Commons Build Bootcamp",
    status: "Live",
    oneLine: "Share costs in a group, split them five ways, and settle up in just a few payments.",
    summary:
      "Split Tea is a working clone of Splitwise, the app for sharing costs. Free to use, and no money moves through it: it only keeps track of who owes whom. Start with just your name, add friends before they join, and invite them with a link. Works offline too: expenses added with no signal are sent when you're back online. Or try the demo.",
    clip: { src: "/projects/clips/split-tea.mp4", poster: splitTeaPoster.src, seconds: 54, caption: "Add a $60 pizza night split three ways, settle a two-currency balance in USD, and mark the payment." },
    shots: [
      desk(splitTeaGroup.src, "Split Tea group page with an Invite button, balances in two currencies and suggested payments (demo data)", "Group page", "Invite friends with a link, see balances in two currencies, and settle up in just a few payments."),
      desk(splitTeaItemized.src, "Split Tea itemized grocery expense with each person's share (demo data)", "Itemized expense", "Split a bill item by item, with tax shared in proportion. Equal, exact, percent, and shares work too."),
      desk(splitTeaCharts.src, "Split Tea spending charts by category and month (demo data)", "Spending charts", "Spending by category and by month, converted to one currency at today's rates."),
    ],
    metric: { value: "5 ways", label: "to split a cost, with a live per-person preview" },
    tools: ["Next.js", "TypeScript", "Supabase"],
    links: [
      { href: "https://split-tea.vercel.app", label: "Try the demo", note: "no sign-up" },
      { href: "https://github.com/branmuffn/split-tea", label: "GitHub" },
    ],
  },
  {
    title: "Pledge reconciliation dashboard",
    cardTitle: "Pledge dashboard", // beside the small picture on a phone (Brian, 2027-01-01: the long one left a gap under the picture)
    navLabel: "Pledge dashboard",
    context: "Technical Challenge", // one line beside the picture on a phone
    windowContext: "Frontier Commons Technical Challenge · Aug 2026",
    oneLine: "Checks donors' pledges against their actual gifts to show how much support is really committed.",
    summary:
      "A Streamlit dashboard that checks donors' stated pledges against their actual gift history, from a deliberately messy ledger with four currencies and mixed formats.",
    clip: { src: "/projects/clips/pledge.mp4", poster: pledgePoster.src, seconds: 59, caption: "From the messy ledger to clean US dollars, why 22 \"active\" pledges don't count, and where all 50 went." },
    shots: [
      desk(pledgeDashboard.src, "Pledge reconciliation dashboard showing valid monthly support, goal progress and excluded pledges", "Summary", "Monthly support and goal progress, judged from actual gifts rather than the ledger's status column."),
      desk(pledgeBreakdown.src, "Pledge dashboard: every pledge by result, with the monthly value it represents", "Where the pledges went", "Every pledge gets one result, with the monthly value it represents."),
      desk(pledgeLapsed.src, "Pledge dashboard: the lapsed pledges table, with days since each donor's last gift (sample data)", "Lapsed pledges", "Every excluded pledge is listed with its last gift, so no row disappears. Covered by 40+ tests."),
    ],
    metric: { value: "71.8%", label: "of the $7,500 monthly goal is actually backed by recent gifts" },
    tools: ["Python", "pandas", "Streamlit"],
    links: [
      { href: "https://klrju2rpjcgffbf5yktsqp.streamlit.app/", label: "Try the demo", note: "~30 s to wake" },
      { href: "https://github.com/branmuffn/fc-dashboard", label: "GitHub" },
    ],
  },
];

// Work and school, newest first (the timeline under "Experience & education")
export type TimelineItem = {
  dates: string;
  title: string;
  org: string;
  place?: string;
  points?: string[];
  kind: "work" | "education";
  navLabel?: string; // short name for the phone scroll rail's outline (defaults to org)
};

export const timeline: TimelineItem[] = [
  {
    dates: "Sep – Oct 2026",
    title: "Innovation Fellow",
    org: "Frontier Commons",
    points: [
      "Led a six-person team to Best of the Ministry Track ($20K prize) at the 2026 Gloo AI Hackathon (1,000+ participants) with OnBoard, a privacy-first app for missionaries' prayer updates and newsletters, refined through user and mentor feedback.",
      "Shipped full-stack web apps with Claude Code, Next.js, Supabase, and Vercel, including user accounts and real-time updates.",
    ],
    kind: "work",
  },
  {
    dates: "Jun – Aug 2026",
    title: "Graduate Leadership Program Intern, Consumer Products & Credit Management",
    org: "TD Bank",
    place: "Boston, MA",
    points: [
      "Investigated synthetic identity fraud in the Target Circle Card portfolio, analyzing portfolio and credit bureau data with Python, SQL, and SAS to find a high-risk segment: ~0.25% of accounts but ~7% of loss dollars.",
      "Segmented accounts and evaluated anomalous behaviors and loss patterns to surface potential fraud indicators for further investigation.",
      "Partnered with a fraud SME and consumer credit stakeholders to turn the findings into insights for fraud detection and portfolio strategy.",
    ],
    kind: "work",
  },
  {
    dates: "Aug 2019 – Oct 2025",
    title: "Technical Program Manager · Senior Mechanical Design Engineer",
    org: "The Dow Chemical Company",
    navLabel: "Dow Chemical",
    place: "Houston, TX",
    points: [
      "Led end-to-end delivery of 10+ programs, up to $55M.",
      "Delivered a project with 90% CO₂ reduction, recapturing 20,000 metric tons of flare gas CO₂.",
      "Technical SME for robotics and automation deployments.",
      "Developed an AI model on Azure that classifies unstructured vendor inspection reports, with SMEs defining the categories and evaluation criteria.",
      "Aligned 20+ engineers and global stakeholders. Mentored 5+ interns and junior engineers.",
    ],
    kind: "work",
  },
  {
    dates: "Expected May 2027",
    title: "M.S. Analytics · GPA 4.00",
    org: "Georgia Institute of Technology",
    place: "Online",
    kind: "education",
  },
  {
    dates: "May 2019",
    title: "B.S. Mechanical Engineering with Honors · GPA 3.83",
    org: "The University of Texas at Austin",
    place: "Austin, TX",
    kind: "education",
  },
];

export const skills = {
  Data: ["Python", "SQL", "R", "SAS", "pandas", "Predictive modeling", "Regression", "Simulation"],
  "Building with AI": ["Claude Code", "Local LLMs (Ollama, MLX, llama.cpp)"],
  "Web & automation": ["Next.js", "TypeScript", "Supabase", "three.js", "Playwright", "Docker", "n8n", "Streamlit", "Azure"],
  Leadership: ["Technical program management", "Cross-functional teams"],
};
