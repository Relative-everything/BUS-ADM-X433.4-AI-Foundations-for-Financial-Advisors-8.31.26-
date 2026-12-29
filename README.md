# BUS ADM X433.4, AI Foundations for Financial Advisors

UC Berkeley Extension. Instructor: Jared Winkers.

**Open the course here:** https://relative-everything.github.io/BUS-ADM-X433.4-AI-Foundations-for-Financial-Advisors-8.31.26-/

That link is the page to bookmark. Everything else in this repository is the
source the site is built from.

## What these lessons are

Each session is one interactive HTML page. The pages themselves need nothing
installed and no login. The course does need one thing of yours: a paid Claude
account, which the setup page walks you through. Open a session in any current
desktop browser and work down the page.

The lessons are not slides. Each one is built to be worked by hand. In Session 1
every idea is a familiar thing you move yourself, such as a river, a hotel or a
desk lamp, with the explanation underneath for you to uncover. The other sessions
ask you to answer and lock before the answer is shown: rank, sort, estimate, flag,
write a line.
Reading a session without working it will take a third of the time and teach a
fraction of the material.

## Your work is not saved

These pages store nothing and save nothing. There is no database behind them,
no analytics in them, and no login. Everything you type lives in the browser tab
and disappears when you reload or close it.

That is deliberate: no client information you paste into an exercise can leak
from a page that is not sending it anywhere. It also means **anything you want
to keep, you copy into your own notes before you leave the page.** Nothing on
this site is graded and nothing on it ever will be. The baseline you record and
the prompts you rewrite are yours to keep, and they are the inputs you bring to
the final project, so the page not remembering them is the reason to copy them
out.

### The one exception, and it is off unless you switch it on

Session 1 has an optional box in section 03 marked **Live model**, and Session 4
has one marked **Live API**. The setup page and Sessions 2, 3 and 5 have neither:
they run in your own account or on your own work. Leave the box alone and those pages behave like every other: they transmit nothing. An example on a page is either a real run, labelled
with its model and date, or labelled as illustrative and written for the page.

Paste your own API key into it, a free Gemini key or a Claude key, and the
exercises call a live model instead, so you watch it happen rather than read a
recording. Then, and only then, those two pages send something: whatever is in
the box you pressed the button on, to the one vendor your key belongs to, over
the connection your key authorises. Your key is held in one JavaScript variable,
is never stored, never appears in a link, and is gone the moment you reload.

Three things worth knowing before you use it:

- **Nothing depends on it.** Every exercise works with no key. Nothing is graded on it.
- **Do not send client information through it.** Google's terms for the free
  tier let it use what you submit to improve its products, and let human
  reviewers read it. A Claude API key runs under Anthropic's Commercial Terms,
  which exclude training, and a key your instructor issues from the course
  workspace draws on a class balance that stops when it is spent; the rule is
  the same either way. Every prompt on those two pages is a public fact or
  part of an invented client file that is already published on this site; Session
  4's box starts from the clean Prompt D, the pseudonymized prompt that page
  builds, and exists to show what one API request contains. That is why the
  box is on those pages and not on the ones built around your own practice.
- **Check before you trust it.** The pages are static and their source is
  readable. View Source, or open the Network tab in your browser's developer
  tools, and confirm for yourself that they send to one of two addresses and
  never both: `generativelanguage.googleapis.com` for a Gemini key,
  `api.anthropic.com` for a Claude key. Doing that, rather than taking this
  paragraph's word for it, is the habit Session 4 is about.

## How to use a lesson

- Work top to bottom. Later sections assume the earlier ones.
- Answer panels stay shut until you lock an answer. Commit to an answer first;
  the sequencing is the point, and a wrong answer you committed to beats a
  right one you read. A second button on each task that has a key shows the
  key without an answer; using it skips the part that does the teaching.
- Each session splits into a **core** of about an hour (about 45 minutes in
  Session 5) that always runs, and an **appendix** of optional depth; the
  setup page has no appendix. Gold links in the core point down to the
  appendix material that belongs at that moment, and every appendix section
  links back to where it came from.
- A control at the top of each lesson filters the appendix by depth
  (foundational, standard and, where a lesson has it, advanced) or hides it
  entirely for the short version.
- **Session 1 is rebuilt, and the others follow.** There each idea is a scene you work by hand; an answer that can be wrong is marked right or wrong, with the reason behind a small *i*; a circular arrow puts any scene or task back to how it started; each core section ends in a **Try it out** that you send to your own Claude; and **Class view** in the top bar enlarges the page for a shared screen. In Session 1 the depth control is three buttons in the top bar (Core, Standard, Advanced) with an Appendix panel.
- **Shift+U** is the reveal-all override, named by a label in the top bar of
  each lesson (hidden on a narrow screen): it shows every key at
  once and cannot be undone until you reload.
- Each session has **one invented client** with one question, in ten lines, inside the
  lesson after the opening scene. There is nothing to read before class. The button
  at the top right opens the same ten lines beside the page, with the session's
  terms and its sources.
- Printing works. Print preview gives you a clean copy without the navigation.

## The sessions

| # | Title | Link | Client and question |
|---|---|---|---|
| 0.1 | Start here: setup and click-along (self-paced, about 80 minutes) | [session-0.1](session-0.1/index.html) | none |
| 1 | Prediction, Confident Errors, and What Never Enters a Tool | [session-1](session-1/index.html) | Frances Doyle: what will the tax bill be, and can we shrink it? |
| 2 | Practical AI Usage in Daily Advisory Workflows | [session-2](session-2/index.html) | Anita Rao: should I move some to Roth this year? |
| 3 | Gathering and Documenting Client Information | [session-3](session-3/index.html) | Dana Ruiz: which one do I pay off first? |
| 4 | Compliance, Security and Responsible Use | [session-4](session-4/index.html) | Luis Ortega: what would you do? |
| 5 | Final Project and Advisor Use Case Deep Dive | [session-5](session-5/index.html) | Ellen and James Park: do we have enough? |

Session dates, deadlines, submission and grading are set by the instructor
outside this site. Lessons are updated in place across cohorts, so a date
printed on a page goes stale the day the next cohort starts.

## The clients

Each of the five sessions has its own client: an estate, a tax choice, a debt
problem, a business exit and a retirement. Every one is **entirely synthetic**.
They were made up for this course, they are labelled as synthetic where they
appear, and none is derived from, based on, or de-identified from a real person.
[CLIENTS.md](CLIENTS.md) holds all five with the answers worked out.

They are also **not your final-project dataset**. Part 1 is built on a real
recurring task from your own practice, using synthetic data you construct
yourself. A workflow built around a class client fails the handoff test, because
your reviewer already knows every input.

## How claims are evidenced

The course argues that fluent and correct look identical, so the lessons hold
themselves to the standard they teach.

- Every substantive factual claim carries a confidence chip: **H** the primary
  source itself was opened and the claim read from it; **M** the claim rests on
  secondary reports, or on a primary source that could only be confirmed
  through excerpts rather than opened in full; **L** illustrative or contested.
  Each of those chips resolves to an entry in the Sources tab of that page's
  side panel, and opens it there when you click it.
- Where published sources disagree, both figures are shown rather than averaged
  or quietly resolved.
- **Some exhibits are deliberately wrong.** Fabricated citations are planted as
  exercise material, and every one is labeled as such on the page where it
  appears and again in the page's source list. If you find something that
  looks fabricated, check whether it is labelled before you report it.
- Model prices and capability benchmarks carry an as-of date and move fast.
  Verify any figure before relying on it outside the classroom.

## Disclaimer

This is course material for a continuing-education class. Nothing in this
repository or on the live site is legal, tax, investment, or compliance advice.
Legal and regulatory characterizations in the lessons are questions to verify,
not holdings: each one needs checking against primary authority before anyone
teaches or acts on it.

## Revision history

Every substantive change is recorded in [the changelog](changelog/index.html),
newest first. Lessons are updated in place, so the page you open is always
current and there are no version numbers to track.

Maintainers and contributors: see [MAINTAINING.md](MAINTAINING.md), and
[EDITORIAL.md](EDITORIAL.md) for the rules the prose in these lessons is
held to.
