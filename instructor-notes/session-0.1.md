# Session 0.1 · Start here: setup and click-along

Run sheet for the 2027 term. The page (`session-0.1/index.html`, "Start here: setup and click-along") is self-paced and has no polls. There is no meeting to run: students work through it alone, in their own account, before Session 1. Nothing in this file addresses a learner.

## Objective

Each student sets up their own paid Claude account and clicks through every menu used in Sessions 1 to 5, in about an hour, at their own pace, using synthetic text only. Every section opens with a task the student answers before the page teaches: a prediction, a sort, an estimate or a set of ticks, locked before the answer shows, with the distance between their answer and the key shown afterwards. Sections 01 to 08 then set one small task in the student's own account. Section 09 is a locked guess and a hand timing, section 10 a term matcher, section 11 four recall questions. They arrive at Session 1 with the account signed in, the course project created and a baseline timing written down.

## What students work through alone (57 minutes)

| Section | Min | The task |
|---|---|---|
| s0 What you need | 5 | Choose the plan their account shows; lock a prediction of which model families the plan offers, then tick what the picker lists and compare the two with the plan table; estimate on a ten-stop time line how long a deleted chat is kept, then read their own Help improve Claude setting. |
| s1 New chat | 5 | Sort six things into "comes into the new chat" or "stays behind"; then send the same line to two model tiers and compare. Context window, token, effort and model tier are defined here. |
| s2 Projects | 5 | Predict whether Claude reads a project's name; create the course project, and ask the same question before the instructions, after them, and outside the project. |
| s3 Instructions | 6 | Sort seven draft lines into account, project or neither; save the starter custom instructions, which hold the three lines the key kept. |
| s4 Search | 5 | Estimate the steps for a lookup and for a comparison, lock both; run the lookup with search on, count the steps on screen and open two citations. |
| s5 Connectors | 4 | Tick what a connector to firm storage can reach (key: four of six); look at one connector's page, connect nothing, and write one question for compliance. |
| s6 Skills | 6 | Mark the four faulty lines of a seven-line defective skill; then zip a skill folder and upload it (needs the code execution and file creation setting). |
| s7 Incognito | 4 | Predict which statement about incognito is true; plant a code word in an incognito chat and ask for it in a regular one. |
| s8 Memory | 4 | Fill an eight-cell grid (four chats; in history, in memory); read the memory topics and delete any that describe a client. |
| s9 Baseline | 6 | Lock a guess, time one recurring task by hand, record the minutes outside the page. The six minutes cover choosing and recording; the task's own length is extra, and the page says so. |
| s10 Vocabulary | 4 | Match twelve situations to this page's twelve terms; the card opens with the misses marked. The six Session 1 terms are no longer on this card. |
| s11 Close | 3 | Answer four recall questions from memory, show the model answers, self-mark; a status strip shows plan, project and baseline as this sitting recorded them. Then open Case 1. |

The page's intro names a 25-minute path for a student short of time: sections 00, 02, 03, 09 and 11.

The last section carries the reading card for Session 1, which is generated from `docs/next-term/readings.json`; change the file and re-run `scripts/build-readings.mjs`, never the page.

## At the start of Session 1, check

Ask for a hand count on each, without a poll, in the first two minutes. The page's intro lists the first three as "You are done when", and its close shows them in a status strip.
- The paid Claude account is signed in on the computer they will use. The page treats Pro or higher as the minimum and Free as below it (FACTS:claude-plans). Anyone without an account: the Session 1 plan menu has "No account yet" and points back to this page; use the break for one-to-one setup.
- The course project from section 02 exists. Section 02 names it "BUS ADM X433.4 AI Foundations".
- The baseline minutes from section 09 are written down outside the page, since the page stores nothing. The number feeds Homework 1.
- Case 1 has been opened (section 11 links to it); Session 1 re-asks its two calls for anyone who has not.
- Each student has read how their own Help improve Claude setting is set. The page says the plan table lists training as on unless turned off, that the privacy article names no default, and that the student's own screen is the record (FACTS:claude-plans, FACTS:claude-consumer-retention). The switch's label and default could not be read by browser on 2026-12-08 (browser-read item C05), so read it on a consumer account before the term.

## Notes for the instructor

- The live model console is not on this page; it lives in Sessions 1 and 4.
- Section 05 is look-only: a connector gives Claude your permissions in that service, so no work system is connected in this course. The protocol behind connectors is the Model Context Protocol (FACTS:mcp-name).
- Skills, memory and incognito settings differ on Team and Enterprise plans, where an administrator decides some of them; the page says where (FACTS:claude-skills-format).
- Read these on a live account the week before; the page names both labels wherever the records do, and says the label depends on the account:
  - Left sidebar: Plugins on moved accounts, Customize (with Connectors and Skills tabs) on others. The page has no record of the upload button names on the Plugins layout and says so in section 06 step 5.
  - Memory settings: Settings, then Your Claude; Memory on the older Settings layout (section 08 step 1).
  - Web search: a switch in the + menu on some screens, no switch on the newer layout (section 04 step 1).
  - Whether a Pro picker lists Fable (section 00 Task 2 says Fable on Pro runs on usage credits; the page prints a visible gap for what a usage credit is).
- Memory defaults on Team and Enterprise depend on when the organization was created: on for each member in most organizations created on or after 31 October 2026, off until turned on in older ones (FACTS:claude-memory).
- Section 06 has not been timed on a clean account. If the upload fails for many students, its cue already lets them walk the steps and move on.
- Nothing on the page is stored, and it says so: a student who reloads loses the green cues and their answers. The outline in the bar counts 14 tasks, each earned only by an answer the student committed.
- Shift+U shows every key without recording an answer, for use when presenting the page.

Re-verify the week before: node scripts/verify-facts.mjs --as-of <session date> --session 0.1
