# Semester overhaul: changelog draft (Passes B to H, and the hub pass S)

A draft entry for `CHANGELOG.md`, written by the records pass from this folder's `progress.md`
and `pass-handbacks.md` and checked against each page as its pass left it (Pass B `ee92526`,
Pass C `a34a2c3`, Pass D `aa10f33`, Pass E `2bac507`, Pass F `64dd94b`, Pass G `cee49d9`). It
gives one paragraph for each page the editing passes B to G rebuilt, in the changelog's register,
for a reader of the course pages. On 2026-12-11 the records pass RD brought the Session 0.1,
Session 1 and Case 1 paragraphs to the fix pass for those pages (Pass H, `dbcbbe3`) and added
the hub and case-map paragraphs from the hub pass (Pass S, `f160635` and
`passes/pass-S-handback.md`), each checked against the pages at `4476b2e`, where both had
merged. It is not in `CHANGELOG.md`, and `changelog/` is not rebuilt. Once every pass has
merged, whoever writes the entry sets the date, pastes it above the newest one and rebuilds the
page with `scripts/build-changelog.py`.

Reconcile it first with the passes that were still running when it was last brought up to date
(the fix passes I to L, and the passes that take up the verifiers' residuals on Passes H and S):

- The fix passes I to L rework Sessions 2 to 5 and Cases 2 to 5 again. Every bridge becomes four
  multiple-choice items (D-283), every task takes the one control standard (D-261), and each
  lesson's core is cut to fit its minutes with nothing deleted (D-260). For that reason the
  paragraphs state no minutes. Bring each of those paragraphs to its fix pass's hand-back before
  pasting.
- The verifiers of Passes H and S left residuals that other passes were taking up
  (`findings/P9-verify-H.md`, `findings/P9-verify-S.md`). The paragraphs for those pages state
  nothing a verifier refuted: no short path through the setup page (H-V01), no claim about tap
  targets on a phone (H-V03), no minute figure for the setup page or the hub (H-V02, S-03), and
  none of the case-map claims the verifier corrected (S-07). Check them against those passes'
  hand-backs before pasting.
- Case 5's task "find the instruction the draft breaks", which Pass G built, is removed by
  Pass L under the instructor's answer 4 (D-285), so the Case 5 paragraph leaves it out and does
  not say that every section opens with a task.
- Case 4's printed title says "De-Identified". Standing rule 8 of `agent-brief-P8.md` has the fix
  pass rename it to "Pseudonymized" unless the case's teaching point rests on the firm's own
  label; Pass F did not rename it, so no paragraph names the title, the hub's included (DW-283).
- The hub and case-map paragraphs follow Pass S's draft (spec F2) with the verifier's
  corrections (S-07): the map's bar had no seams to close, so the draft's "the bar's seams
  close" is left out; only the rollover IRA label and the Illinois note had run past their boxes,
  not two account labels; and the draft's Tooling part is left out, because it is not for a
  reader of the course pages and its "now match the site" did not hold at Pass S's head (S-02,
  S-04, S-08).
- The records line names the decisions and register rows written so far; extend it to the last
  ones the fix passes add.

---

## YYYY-MM-DD · Every lesson and case page rebuilt: you commit to an answer, then see the key

Records in `docs/changes/2026-12-07-semester-overhaul/`; decisions D-157 to D-319; register rows
DW-218 and DW-224 to DW-287.

### All sessions, the hub and the case pages

- **The household map in the Case facts panel is drawn at full size.** On a phone each sheet
  scrolls sideways, with a line above it that says so, and its labels read at 10.5 to 14 px;
  they were 4.3 to 5.7. The legend said arrows showed who each account passes to, though the
  sheet draws plain lines; it now says the lines do not show who inherits, and the box of each
  retirement account names who it passes to. The 401(k) box no longer calls the whole account
  pre-tax, and the rollover IRA label and the Illinois note now fit inside their boxes. No case
  figure changed. "Open in a new tab" fits a phone, and a printed page no longer carries the
  Case facts button.

### Hub

- **The hub works opened from a folder**: every session link, the changelog link and this page's
  link back to the hub name a file. Each session card now says what that session's core asks you
  to do; the "Published" tags and Session 4's "Date to be confirmed" are gone, and the setup card
  carries its page's title. The introduction says to do the setup page first and that it has no
  appendix, that in every section you commit to an answer before the page shows its own, and that
  nothing you type is saved. The course rule on client data now ends "including the record of how
  you built your project". The Case facts button sits at the top right, hides while its panel is
  open and does not print.

### Session 0.1

- **Every section of the setup page now opens with a task you answer before the key shows**, and
  the reveal shows how far your answer landed from the key: a two-stage guess at the model
  picker, a retention ladder, two sorters, two predictions, a step estimate, a table of what each
  connector can reach, a hunt for the faults in a skill file, a memory grid, a baseline in two
  locks, a twelve-term matcher and a four-item recall to close. Every lock says what is missing
  if you press it early, every task with a key has "Show the key without answering", and Shift+U
  shows every key for good and the top bar says so on a wide screen. On a phone the three tables
  that set your answer beside the key stack instead of running off the screen. The teaching text
  sits inside the reveals; the safety boxes stay in view. The plan table gives Max at $100 a
  month with five times the usage of Pro, and Ultra at $200 a month with ten times the weekly
  usage of Pro. Section 00 now says, each part with the source that supports it, that Free, Pro,
  Max and Ultra accounts carry a model training setting that is on unless you turn it off, that
  the setting is called Help improve Claude, and that on Team and Enterprise the plan table lists
  no model training on your content by default. A deleted conversation is removed from storage
  within 30 days whatever the training setting, as the vendor's page says; the page had tied the
  30 days to Help improve Claude being off. The first click-along section is now called New chat,
  and its first card states its condition: the last chat's messages, with Search and reference
  chats switched off. The projects section has you turn off Project coordinator, so the steps run
  on a classic project, and says what to do if a project opens as one conversation. The
  custom-instructions key gives a reason for every line. The memory section gives the Team and
  Enterprise default by when the organization was created, says that a project's memory works
  alongside your account memory, and names the path in Settings; its reveal now says what the
  vendor still holds: the two ordinary chats were never deleted, an incognito chat is kept for 30
  days by default, and a deleted chat is removed from storage within 30 days. The baseline
  section says that Session 2 asks for your number when you start your final project, and the
  page no longer sets Homework 1. Five claims about how common something is, which no source
  supported, are cut or softened. Where no source says what a usage credit is, the page says so
  and sends you to your plan page. Arrow keys and Shift+U leave a menu alone while it has focus.

### Session 1

- **Each core section asks for your answer first.** The session opens on four multiple-choice
  questions from the setup page: your first pick locks each one and opens the key beside it, and
  a wrong pick names the setup section that covers it. In the case opener you rank three of eight
  intake facts and place each spouse's risk score on a slider, and the letter then opens with
  your marks on its score tracks. You lock two predictions before you build a sentence one word
  at a time, and that section now says that temperature cannot be set on the current Claude
  models and that the setting you do hold is effort. Before one question is asked three times you
  predict how many different dates come back and how many are right, then pick when "I don't
  know" beats a guess before the expected-score chart draws. The sort of what may never enter a
  tool has one lock, and its key shows your bucket beside each card. The account set-up adds an
  effort step and one custom-instruction element that is wrong on purpose, taken out and
  explained when you lock, then compares your set-up with the Case 1 readme. In the discussion
  your first vote is sealed until the second, and the vendor's usage policy in force from
  12 November 2026 is quoted, with three Cole documents to mark inside or outside its
  definition. The page says this is a term of the vendor's contract, not a regulation, and gives
  no key. Every lock says what is missing, every task has "Show the key without answering", and
  Shift+U shows every key for good and the top bar says so on a wide screen; a sentence that gave
  a key away before its lock now sits in that task's reveal. The glossary card lists the six
  terms this session adds, nonpublic personal information among them, and the seven setup-page
  terms it uses again. The course rule on client data now ends "including the record of how you
  built your project", and the footer links to What changed and the course hub. Appendix A1 to A6
  and A8 open on an estimate, a sort, a placement, a prediction or a pick. A7 opens on flagging
  every model that another beats on both score and cost, compares three leaderboards from the
  recorded boards, and notes that Google lists Gemini 4 Argon as deprecated, with requests routed
  to Gemini 4 Carbon from 15 December 2026. In A9, tasks 5 and 6 accept any tier, because there
  the check or the method protects you, not the tier. A10 is a two-step diagnosis that quotes
  FINRA's 2027 oversight report. On a narrow screen the four older charts in the appendix sit in
  boxes marked to scroll sideways.

### Case File 1

- **The case file asks before it tells.** You estimate what share of the Coles' savings sits in
  pre-tax accounts before it shows, rank three of eight intake facts and place both risk scores
  before the letter opens, flag the twelve statements the advisor checked before the advisor's
  flags and log appear, and match five first-run failures to the lines of the standing
  instruction before the account of those runs opens. That matching task, the list of checks,
  the readme and the question in section 5 now wait until your flags are locked or their key is
  shown, and section 5 is now called "The Check You Would Rely On", so its heading no longer names
  the failure. Every lock says what is missing, every task has "Show the key without answering",
  and Shift+U, new on this page, shows every key for good and the top bar says so on a wide
  screen. The standing instruction is explained where it first appears: the text that goes in a
  Project's instructions, so it applies to every chat in that Project. The tier table adds
  Fable 5.2 at $8 / $40 a million tokens, about $0.10 for the two drafts. The account of the
  first runs now says that the draft's "about 2.5%" for the Dunmore holding was the more precise
  figure, and that the slip was working out again a figure the file already states. The readme
  sits in a closed row, and the page ends on one line to carry into Session 1. The readme's note
  on deleted conversations now follows the vendor's privacy article: removed from back-end
  storage within 30 days, whatever the training setting. The footer links to What changed.

### Session 2

- **The core now runs bridge, case opener, prompt template, task sort, delegation brief, citation
  check, discussion and close, and each opens with a commitment.** The bridge's third item asks
  for the three things the Coles told the firm in confidence. You cut or rewrite the lines of an
  eight-line 2024 prompt template before the key gives the vendor guides' reasons, and the
  builder gains a fifth element, Done. You sort seven Cole task cards into three buckets.
  Delegation moves into the core, with a five-slot brief, five approval points and a six-line
  report to read, and the interview rewrite moves to Appendix B7. The citation check starts from
  your estimate of how often cited claims hold, then a four-item triage. The age-73 cohort for
  required minimum distributions is corrected on this page and in Case 2 to the final
  regulations, T.D. 10001: born 1951 through 1958, the paragraph for 1959 reserved, and 75 for
  people born on or after 1 January 1960. Statement B is no longer marked as checked against
  Form 8606; it is shown as open. The page states its objective, the glossary card holds twelve
  terms, and the closing check locks and then compares. In the appendix, B1 to B5, B7 and B10
  open on a pick, a sort, a diagnosis, a count or an estimate, and B8 is a ranking task on the
  December Artificial Analysis record, with the August charts gone.

### Case File 2

- **Six tasks, one per section.** You sort six sources in the brief; pick the citation you think
  is wrong and the move you would make first to check it; flag twelve points in the email before
  the advisor's flags and log appear; predict seven items of a capture; choose what to do with the
  model's rewrite of statement B; and close on one line, each locked before the key or the
  comparison opens. The pack and the key carry the corrected age-73 cohort. The email captured on
  12 October 2026 is kept word for word, so its "1951 to 1959" is a second point for you to flag,
  and the captures are labelled as not re-run. Required minimum distribution is glossed in the
  brief, and row B of the log is shown as open.

### Session 3

- **The bridge and the core tasks now ask before they show.** The bridge locks four answers at
  once. The case opener adds a count from 0 to 6 and a three-way mark on each row. In the
  retrieval section you pick the passage that should answer and the one you expect the ranker to
  put first, then rewrite the question until the right passage wins. You type a number out of
  100 and see it on a chart beside the Stanford finding that legal research tools sold as
  hallucination-free, on 17% to 33% of questions, gave an answer that was incorrect or cited a
  source that did not support it. Three rules are tested against seven captured failures. Before
  any Copy button carries the client summary, you flag ten statements and prepare the copy; the
  captured examples are kept word for word, each labelled with what today's paste would not
  contain. Every rebuilt task has a show-without-answering control, the closing check locks, the
  glossary card is new, and all ten appendix sections link back. In the appendix, C1 to C7 open
  on a pick, a sort, a prediction, a quiz, a flag hunt or an estimate. C8 quotes the federal
  wiretap statute and California's Penal Code 632 on consent. C9 quotes FINRA's two notices and
  calls the record status of a note-taker's output an open question, gives Regulation S-P's
  customer notice and its 72 hours in the rule's own words, and marks the SEC side as not yet
  sourced.

### Case File 3

- **Six tasks, one per section.** You order the work, count and mark the rows, mark the draft
  email, estimate the three self-check runs, answer the quiz or show its key without answering,
  and lock one line of your own to compare. The flagged draft and the email as sent stay hidden
  until you lock or choose to see them, and a word count the page could not reproduce is gone.

### Session 4

- **The opener, the regulation texts and the close now ask first.** The bridge is re-cut. The
  case opener's third question takes a typed number and unit, keyed to 72 hours with both of the
  rule's sentences quoted. Two sections become one: you lock a guess at how many of the six texts
  an adviser hears cited about AI are the SEC or FINRA setting a new requirement, then place each
  text, in its own words, in one of three lanes. The 30-day clock for telling clients shows the
  notice date each event would give and marks none right or wrong: the quoted rule does not
  settle which event starts it, and the page leaves that to the firm's counsel and its written
  policy. The 72 hours are stated as what the firm's policies must secure from a service
  provider, not as a duty the rule puts on the vendor directly. Hidden instructions move into the
  core as a permissions lab with three switches; deepfake callers become Appendix D4; the record
  section quotes FINRA's 2027 report on activity records and the SEC's 2019 interpretation of the
  duty of care; the firm-policy section that closes the session is a flag-the-draft task with a
  written closing check; and the glossary card is new. Appendix D2 compares your retention guess
  with four vendors' own sentences and marks the one period no source gives; D3 is keyed to
  Document 4C, whose captured plan list is yours to catch; D5 to D10 each open on a committed
  answer.

### Case File 4

- **Six tasks, one per section.** You pick the job no model should do, and the reason. In the
  three calls you mark the note, choose which plans may see each kind of data, type with its
  unit how soon the firm's policies must have a vendor report a breach, and mark on a calendar
  strip the last day for telling each affected client. You then sort six rows of the incident
  timeline by their basis (the rule, the firm's own policy or the scenario) before Document 4D is
  uncovered, find the failure before the passage that names it, pick where the key lives, and
  recall three numbers. The keys quote Regulation S-P's two clocks in the rule's words: the 72
  hours are what the firm's policies must secure from a vendor, not a duty the rule puts on the
  vendor. The captures stay as they ran, their earlier wording of the rule included.

### Session 5

- **The closing session starts from all four earlier sessions.** The bridge asks one question
  from each of Sessions 1 to 4. Every model status and every tense on the page is computed from
  the vendors' recorded dates as of 7 December 2026. Section 02 lists the six places a firm uses
  an AI model and asks you to tick each one whose model has stopped answering or has a published
  date on which it will, before the vendors' calendars answer. The measuring section puts METR's
  study on one clock, with its date, METR's own "out of date" label and its February 2026
  follow-up quoted, beside six bars from Lee et al. The session ends on a done line and a look
  back across all five sessions. Appendix E2, E6, E10 and E11 are rebuilt around a task, and E2
  and E6 now follow E9, which they build on. Material beyond the timed core sits in closed panels
  named for what they hold, and nothing was deleted to fit. Every lock says what is missing,
  every task has "Show the key without answering", Shift+U shows every key for good and the top
  bar says so on a wide screen, and a box wider than your screen says to scroll sideways. The
  handoff-package sentence in Sessions 4 and 5 now matches Session 2's.

### Case File 5

- **You answer before the key shows, and each task states its time.** You guess how many days'
  notice the firm had before its model retired; make two calls on the workflow before the
  finished documents open, which step stopped first and why, then how many of eight drafts came
  back in the layout asked for; put a cost in model fees on the 24 drafts it took to go from 1
  of 8 drafts passing all five checks to 8 of 8; choose what goes in the log's next row; and
  close on one line of your own. Document 5A is unchanged. The baseline rows of the maintenance
  log ran in October on a model since retired, and they stay as written: they are the dated
  record of what that model did. Every task has "Show the key without answering", and Shift+U
  shows every key and says so in the top bar.
