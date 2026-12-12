# Semester overhaul, 2026-12-07: plan and runbook

Branch `claude/semester-repo-overhaul-o2jcxo`. Decisions from D-157. New register rows from DW-218.
This file is the kickoff plus runbook PEDAGOGY 12.6 asks for. `progress.md` beside it is the resume
trail; `findings/` holds one file per page and per research topic.

## 1. Bottom line

The repository is structurally sound and the work is content, currency, evidence and interaction
quality, not repair. Measured today on `ac034d1`:

| Measure | Value | Read with |
|---|---|---|
| Gate checks run | 23 of 23 exit 0 | the in-repo battery, MAINTAINING "Pre-push gate" (`verify-browser` and the skill validators not yet run) |
| FACTS records | 50: 18 H, 31 M, 1 L | `facts/FACTS.json` |
| FACTS not read since 2026-10-11 or earlier | 29 of 50 | `retrieved` field |
| FACTS failing at a late-January date | 15 | `verify-facts --as-of 2027-01-25` |
| Sources never attested by a person | 142 of 148 | `docs/source-verification-queue.md` |
| Readings still tentative | 17 of 17 | `build-readings --check` |
| Tasks on the six lessons | 111 (14, 18, 22, 22, 18, 17) | `data-task` count |
| Tasks with no learner commitment | 33 of 111 (30%) | DW-216, `outline-commits.json` |
| Open register rows | DW-203, 205 to 209, 211 to 217 | `docs/deferred-work.md` |

So the three largest gains, in order: (1) the 33 uncommitted tasks and any section below the
commit-then-reveal floor, (2) the 29 stale FACTS records plus the generation-old charts and
leaderboards, (3) the content that describes a mid-2026 product landscape.

## 2. Instructor decisions taken 2026-12-07 (question tool)

| Id | Decision | Supersedes |
|---|---|---|
| D-157 | Bounded parallel: read-only agents for audits and source research, one per page or source batch. Every file edit stays single-threaded, one session per pass. This run only. | PEDAGOGY 12.6 first bullet and R15, for this run |
| D-158 | Refresh every volatile fact now, as of early December 2026, and restructure so the next release touches fewer lines. A short week-before delta stays. | the 2026-11-14 hold in `docs/deferred-work.md` |
| D-159 | Rebuild sections in place: same six pages, same session topics, Cole v5, core about 60. Sections may be rewritten, replaced or moved between core and appendix, each addition naming its cut. | nothing; applies 3.14 |
| D-160 | Interactivity floor: every section carries at least one commit-then-reveal task at ICAP Constructive. Weak tasks are replaced, not added to; counts stay roughly flat. | DW-216 first reading |
| D-161 | Run to completion without stopping at usage limits; the instructor stops the run by hand. | nothing |

PEDAGOGY 13 is instructor-owned. These five are logged in `docs/next-term/DECISIONS.md` now and
proposed as one 13.1 entry at the handback, not written into PEDAGOGY.md by this run without sign-off.

## 3. The four reviewers, as gates

Each phase output passes all four lenses before it merges into a page. They are review rubrics, not
separate authors.

| Reviewer | Owns | Rejects |
|---|---|---|
| Instructor (hybrid, adult learners) | PEDAGOGY 1 to 5 and 9: core about 60, about 12 new terms, spiral, retrieval bridge, named discussion, objective and closing check, runnable from one tab and readable alone | an addition with no named cut; a walkthrough with no commitment; an undefined term |
| AI currency | what is true as of the read date, from the vendor's own page first, then practitioner sources of record; tier-generic prose where the name is not the point | any model name, price, plan, benchmark or date from recall (1.11); a secondary source where a primary exists |
| Repository | fences, generators, byte-paired console, purge list, baselines, derived thresholds, one commit per logical change, gate green | a hand edit inside a fence; a moved baseline; a retyped case figure |
| Learning-product | completion without an instructor: each task has a visible goal, an answer the learner produces, a reveal that shows the gap, and a reason to take the next one | a click that reveals; a quiz bolted onto prose (PEDAGOGY 6); storage or gating (1.9, 1.10) |

## 4. Order of work

Your order was: error sweep, content sweep, strategy, accuracy, interactivity. One adjustment: the
content sweep is run as research and findings first, the strategy is decided on those findings, and
the content edits follow the strategy. Editing before the change map exists would break the build
between sessions.

### Phase 1. Defect sweep (read-only, parallel, 12 agents)

One agent per served page: hub, six lessons, five case pages. Each writes
`findings/P1-<page>.md` and changes nothing else. Fixed rubric:

1. Rendered arithmetic: recompute every on-page number, minute table, chart datum and case figure.
2. Interaction logic in headless Chromium: every control operated, every reveal read, console errors, dead handlers, answers that are wrong or keyed to text that no longer exists (PEDAGOGY 8, derived thresholds).
3. Internal consistency: lesson against its case page, its instructor note, its polls file and its teaching aid.
4. Links and anchors: every gold link, back-link, footnote key and chip target.
5. Legal, tax and regulatory characterisations: listed for verification, never corrected from recall (1.3).
6. Prose: undefined terms at first use, term count against the cap of about 12, stale tense (for example "retires on 30 November 2026").
7. Phone width and dark-on-light contrast spot checks (DW-217 stays a human item).

Severity: S1 wrong fact or broken interaction reaching a student; S2 misleading or stale; S3 polish.

### Phase 2. Currency research (read-only, parallel, 6 agents)

Each writes `findings/P2-<topic>.md` with URL, date read, the quoted figure, and H/M/L by PEDAGOGY 1.2.

| Topic | Feeds |
|---|---|
| Anthropic: lineup, ids, retirements, API and plan prices, context, skills, connectors, agent products, privacy and retention | 11 `claude-*` records; Sessions 0.1, 1, 2, 5 |
| OpenAI, Google, Microsoft, others: lineup, plans, API rates, data-use defaults, provenance | `openai-*`, `gemini-*`, `google-synthid`; Session 1, Session 4 D2 |
| Benchmarks and cost: Artificial Analysis index and cost data, Arena, LiveBench, METR | both `MODELS` arrays, three leaderboard records (DW-205) |
| Regulation: SEC exam priorities, FINRA 24-09 and the 2027 oversight report, Reg S-P, EU AI Act Article 50 and 2026/1744, Colorado SB 26-189, Utah, CFP Board | Sessions 3, 4 (DW-207) |
| Adviser practice: adoption surveys, notetakers, Kitces AdvisorTech, T3, vendor tooling for advisers | Sessions 2, 3, 5; readings |
| What changed in practice since August 2026: agents, skills, connectors, memory, computer use, prompt guidance for current models, evaluation habits | the strategy in Phase 3 |

Source rule: the publisher's own page first. Named secondary sources are admitted at M only and
listed with why they are trusted. Nothing enters FACTS or a page from an agent's summary without the
quoted line and URL.

### Phase 3. Strategy and change map (single-threaded; one instructor checkpoint)

Output `strategy.md`: one row per section of every page with verdict keep, correct, rewrite, replace
or move; for every replace or add, the named cut (3.14); the term budget; the spiral sentence per
session (3.6); the retrieval-bridge items each session draws from earlier ones (3.4); and the case
chain check (5.4). Cohesion test: a learner who does only core, Sessions 0.1 to 5, meets every idea
before it is used.

Checkpoint, by question tool: the proposed replacements and moves, since each changes what is taught.
Corrections, defect fixes, the facts refresh and the source work do not wait on it.

### Phase 4. Content edits (single-threaded, one session per pass, 0.1 then 1 to 5, then cases and hub)

Per session, in this order, one commit each:

1. FACTS and SOURCES records the session uses, then regenerate (`build-facts-md`, `build-sources`, `inject-sources`).
2. Phase 1 S1 and S2 defects.
3. Strategy rows for that session: prose, exhibits, data arrays, captures relabelled with model and date.
4. Derived thresholds re-derived for anything whose text changed.
5. Instructor note, polls file and teaching aid brought into line.
6. Gate for that session; `progress.md` updated.

Console fences are edited once and byte-paired across Sessions 1 and 4. The case is changed only in
`CASE.md` and regenerated.

### Phase 5. Accuracy sweep (parallel reads, single-threaded writes)

1. Every one of 50 FACTS records re-read at its source; `retrieved` moved only on a real read; old values into `retired_values`.
2. Every one of 148 SOURCES records re-opened in batches of about 20: does the page still say what `used_for` claims, quoted. Confidence corrected down where it does not.
3. Every chip on every page resolved to its record and the sentence compared with the record.
4. Unsourced-claim register rebuilt; any new claim gets a source or `[UNVERIFIED: needs source]`.
5. `BIBLIOGRAPHY.md`, the per-lesson Sources tabs and the reading cards regenerated; the 17 readings each given a recommendation of assign or drop for you to set.

Not done by this run, by rule: `last_verified` is written only by a person at a terminal
(`attest-verified.mjs`). The sweep reorders `docs/source-verification-queue.md` so that sitting is as
short as it can be, and marks which records it read in full.

### Phase 6. Interactivity sweep (parallel design review, single-threaded build)

1. Inventory every section of every lesson and case page: its tasks, ICAP level, whether a commit precedes the reveal, whether the reveal draws the gap (3.3).
2. The 33 null-commit tasks first: each becomes a commit-then-reveal task or is demoted to an unnumbered exhibit.
3. Any section below the floor gets a replacement drawn from the component bank, chosen for the concept: prediction with drawn discrepancy for quantities, sort or rank for classifications, hotspot or flag for defects in a document, build-and-compare for prompts, branching choice for judgment calls.
4. Constraints held: at least six component types per session and no repeat in consecutive sections; at least six tasks in core; keyboard reachable; no storage; no gating; works offline; no multiple choice bolted on to reach a count.
5. `outline-commits.json` and the outline regenerated; every new task exercised in `verify-browser`.

### Phase 7. Cohesion, gate and handback

Whole-course read in order for spiral, callbacks and term load; full gate including `verify-browser`
and the skill validators (red-by-design lines per MAINTAINING); `CHANGELOG.md` and
`changelog/index.html`; DECISIONS; register rows; `handback.md` with what was done, what was found,
what could not be verified, and the human-only list. No pull request unless asked.

## 5. Three-day shape

| Day | Work |
|---|---|
| 1 | Phases 1 and 2 in parallel; Phase 3 change map and checkpoint; Phase 4 for Session 0.1 and Session 1 |
| 2 | Phase 4 for Sessions 2 to 5, cases and hub; Phase 5 reads running in parallel behind it |
| 3 | Phase 5 writes; Phase 6; Phase 7 |

If the run is stopped early, every completed session is gate-green on its own and `progress.md` names
the next step.

## 6. What this run cannot do

| Item | Why | Where it goes |
|---|---|---|
| Attest sources (`last_verified`) | human at a terminal, by rule | checklist item 11, queue reordered |
| Re-run model captures | `recapture.mjs` needs an API key this environment does not hold | asked for through the credential form when Phase 4 reaches the first capture; else checklist item 13 |
| Class key probes, tags, Canvas, Zoom polls | off-site | term-start checklist |
| Phone, tablet, screen-share and print check | needs a device | DW-217 |
| Sites that refuse automated reads | listed in the pre-term document table | marked GAP with what would verify it |
| Skill-side validator fixes | the skill is not edited from here | DW-029, 030, 051, 112, 116 |

## 7. Assumptions, each one line

- First session is in or after late January 2027; the term date is in Canvas and not in this repository.
- My own knowledge stops in mid-2026, so nothing about the December 2026 landscape is written from recall; every such line traces to a page read in this run.
- The environment allows 28 source hosts plus search and fetch tools; the Nimble connector failed to connect (proxy 403) and is not relied on.
- `CLAUDE.md` describes the Meridian restyle as prepared and not applied while the register records it applied on 2026-11-16; Phase 1 confirms which and corrects the pointer.
- Section numbers in PEDAGOGY.md are not renumbered; PEDAGOGY.md itself changes only on your sign-off.

## 8. Red team

Strongest case against this plan: thirty percent of tasks need rebuilding and every volatile fact
moves at once, on pages of 190 to 840 KB with byte-paired fences, in three days. A narrower run
(facts and defects only) would be certain to finish green. The mitigation is the per-session commit
order in Phase 4, which leaves a usable repository at every stop.

Assumption most likely to be wrong: that refreshing now saves work in January. If a major release
lands before the term, the vendor records and both charts are read twice. The tier-generic rewrite
in Phase 4 is what makes the second read cheap.
