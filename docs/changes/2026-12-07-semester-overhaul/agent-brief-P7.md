# Phase 7 brief: independent review of a rebuilt page pair (READ-ONLY)

Repo root: /home/user/BUS-ADM-X433.4-AI-Foundations-for-Financial-Advisors-8.31.26-
Branch claude/semester-repo-overhaul-o2jcxo. An editor is working on OTHER pages at the same
time. You change NOTHING in the repository except one new findings file named in your prompt.
No git commands that write (no add, commit, push, checkout, stash, pull). No generators without
--check. Scratch files go only in the scratchpad directory your prompt names.

You did not build these pages. Your job is to find what the builder and its own tests missed.
Read first: CLAUDE.md; PEDAGOGY.md sections 0 to 8; EDITORIAL.md rule headings; then, under
docs/changes/2026-12-07-semester-overhaul/: strategy.md (the section map for your session),
the designs/P6 file for your session, the pass section for your pages in progress.md and
pass-handbacks.md, and the P1 findings files for your pages (to check each was really closed).

Do all seven checks. Give evidence (file:line, quoted text, or script output) for every finding.

1. Learner run, by you, in headless Chromium (require('playwright'); chromium.launch() needs no
   options; file:// URLs; 1280x800 and 390x844). Drive EVERY task on each page three ways: a
   right answer, a wrong answer, and the show-without-answering control. For each task record:
   can it be locked; does the reveal appear only after the lock; does the reveal show the
   learner's answer beside the key (the gap); is feedback for the wrong answer specific and
   correct; can the task be reached and operated by keyboard alone with visible focus; does
   anything break when the task is locked twice, locked empty, or revisited. Record console
   errors, any localStorage/sessionStorage/cookie write, any request other than Google Fonts,
   and horizontal overflow. Take a screenshot per section at 390 px (deviceScaleFactor 1) and
   LOOK at each: clipped text, overlapping controls, unreadable small text, tap targets under
   about 40 px.
2. Answer keys. For every keyed task, re-derive the key yourself from the text on the page and
   the sources it cites (CASE.md for household figures, facts/FACTS.json, SOURCES.md, quoted
   primary texts in the findings files). List every key you cannot reproduce, every key that
   has more than one defensible answer, and every distractor that is arguably right.
3. Claims against sources. For every factual sentence added or changed by the pass (use
   `git log --oneline` and `git diff ac034d1 -- <page>` to see what changed), check it against
   the FACTS record or SOURCES record its chip names: does the record actually hold that value
   or quotation? List sentences with no chip, chips that point at a record that does not support
   the sentence, figures that differ from the record, and any model name, price, date, statute
   or regulation that appears nowhere in FACTS, SOURCES or a findings file. Do not use your own
   memory as a source for what is true; only check page against record.
4. Pedagogy. Against PEDAGOGY sections 1, 3 and 4 and the P6 design: is each interaction truly
   commit-then-reveal at ICAP Constructive (the learner produces something before any reveal),
   or is it multiple choice bolted onto prose? Does each section's task teach the section's
   stated objective? Is any served text grading, due-date, submission or LMS language, or
   addressed to the instructor? Is every term defined at first use? Do the stated minutes look
   honest for the work each section now holds (estimate reading words at 200 wpm plus task time)?
5. Prose. Em dashes in new text; titles that are not literal noun phrases; sentences that state
   the same point twice; leftover references to things the rebuild removed (a figure, a section
   number, a control name, "above"/"below" pointing at nothing); broken in-page anchors and
   cross-page links (check every href target exists).
6. P1 closure. For each P1 finding the pass claims closed, confirm it against the file. For each
   it skipped, say whether the skip is still justified.
7. Instructor notes and polls for the session: do control names, section order, minutes, poll
   keys and the facts card match the rebuilt page?

Write the findings file as: a five-line summary with counts by severity; then a table
`id | sev (1 blocks class, 2 wrong or misleading, 3 polish) | where | what | evidence | proposed fix`;
then the per-task learner-run table; then anything you could not check and why. Write the file
early and append as you go: a usage limit can stop you without warning. Hand back the summary,
the severity-1 and severity-2 rows, and the path.
