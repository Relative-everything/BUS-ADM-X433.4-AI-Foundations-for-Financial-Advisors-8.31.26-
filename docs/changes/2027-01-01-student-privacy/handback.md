# Handback: the public records describe the class, never one student
Branch: claude/project-thread-fiqp6g. Change: docs/changes/2027-01-01-student-privacy. Tier: Lite. Status: verified.

## Summary
The instructor asked for anything that could identify a student to come out of this repository (DW-372). The Fall 2026
records now carry whole-class findings only. One class-recording demonstration file is deleted. No lesson page changed.
The originals are in the private project files.

## What changed
- Fall 2026 audits, plans, registers and notes: wording about one person replaced by the finding it supported.
- `PEDAGOGY.md`: wording in three evidence lines and one retired-ideas row. No rule changed.
- `instructor-notes/`: the demonstration file is gone, and the two notes that mentioned it no longer do.

## What to watch for
Older audits cite one another by line number. Some of those numbers have moved; the section numbers still hold.

## How to read the result
Every score, count and finding is as it was.

## Verification output
```
build-appendix           all generated regions agree with their sections
build-bibliography       all three generated files are current
build-changelog          OK    changelog/index.html matches CHANGELOG.md
build-clients            PASS  every client is in its lesson
build-handouts           PASS  session-5-teaching-aid  htm current, pdf current, 2 page(s)
build-lesson-kit         PASS  the lesson kit is current
build-outline            summary: outline region b60d813a1681 in 6 lessons
build-readings           summary: 6 card region(s) across 7 page(s); 0 stale; 17 rows, 0 tentative
build-scene              PASS  6 lessons carry the same two picture helpers
build-sources            33 record(s) with no chip: src-openai-pricing (evidence), src-laplace (background), src-kitces-productivity (e
build-unsourced          current       docs/unsourced-claims.md  (0 marked claim(s), 0 not a claim; A16 population 0, hub 0)
dom-0.1                  OK    the override label reflects the revealed state
dom-1                    OK    the override label reflects the revealed state
dom-2                    OK    the override label reflects the revealed state
dom-3                    OK    the override label reflects the revealed state
dom-4                    OK    the override label reflects the revealed state
dom-5                    OK    the override label reflects the revealed state
facts-md                 current       facts/FACTS.md
inject-sources           every lesson carries the current SOURCES.md block
lesson-0.1               RESULT: PASS (0 fail, 2 warn)
lesson-1                 RESULT: PASS (0 fail, 1 warn)
lesson-2                 RESULT: PASS (0 fail, 2 warn)
lesson-3                 RESULT: PASS (0 fail, 1 warn)
lesson-4                 RESULT: PASS (0 fail, 2 warn)
lesson-5                 RESULT: PASS (0 fail, 1 warn)
live-console             exit 0
next-term-checks         summary: 0 failure(s)
test-build-changelog     summary: 4 passed, 0 failed
test-clients             PASS  every client matches CLIENTS.md
test-editorial-regions   summary: 9 passed, 0 failed
test-frame-scroll        PASS  no lift handle covers a scene's controls
test-lesson-scenes       PASS  373 of 373 frame checks on session-1
test-marks-phone         PASS  2476 of 2476 right-and-wrong checks on session-1 at 390 px
test-marks               PASS  2476 of 2476 right-and-wrong checks on session-1 at 1366 px
test-outline             summary: outline and earned checks behave as checkpoint 3 asks
test-picker              PASS  test-picker: 730 of 730
test-play                PASS  193 of 193 picture checks
test-reference           PASS  160 of 160: session-1 holds the reference at 7 widths
test-reset-phone         PASS  333 of 333 reset checks on 1 lesson(s) at 390 px
test-reset               PASS  333 of 333 reset checks on 1 lesson(s) at 1366 px
test-scene               PASS  141 of 141 scene checks
test-source-links        PASS  222 of 222 source-link checks
test-tryit               PASS  every scene is followed by a Try it out
verify-browser           summary: 0 failure(s)
verify-editorial         summary: 16 rule(s) clean, 0 hard failure(s), 2 advisory
verify-facts             summary: clean; 24 high-volatility record(s) past their window, advisory until --as-of or --session names the 
verify-migration         summary: 6 passed, 0 failed
verify-scenes            PASS  every scene is in place
verify-sources           summary: 6 of 6 lessons carry the current SOURCES.md block
verify-stamps            summary: 0 stale (today 2027-01-01)
verify-style             summary: style fence clean
verify-tryit-register    PASS  350 of 350 register checks: 38 rows, 8 built, 8 strips on the pages

All 52 exited 0.
```

## Self-review findings
Important: none. The records themselves say nothing about what was removed or where (D-651).
Looked for and did not find: a student's name, a letter label, a quotation, an email or its paraphrase, a past job, or a
student's address, in any text file. The four instructor PDFs were searched as text. Screenshots are of lesson pages by
name; they were not opened one by one.

## Rejected options
Rewriting the git history: it breaks the rule that any earlier state can be restored.

## Flags
### Blocking
None.
### Non-blocking
Earlier versions stay readable in the public history. Making the repository private would close that; it needs a paid
GitHub plan for the site to stay public. The instructor decides.

## Next session should
Start from `main`. Next free numbers: D-652 and DW-392.
