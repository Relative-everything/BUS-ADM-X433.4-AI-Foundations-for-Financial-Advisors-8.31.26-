# Session 0.1 · Start here: setup and click-along

Run sheet for the 2027 term. The page (`session-0.1/index.html`, "Start here: setup and click-along") is self-paced and has no polls. There is no meeting to run: students work through it alone, in their own account, before Session 1. Nothing in this file addresses a learner.

## Objective

Each student sets up their own paid Claude account and clicks through every menu used in Sessions 1 to 5, in about 80 minutes, at their own pace, using synthetic text only. Every section opens with a task the student answers before the page teaches: a prediction, a sort, an estimate or a set of ticks, locked before the answer shows, with the distance between their answer and the key shown afterwards. Sections 01 to 08 then set one small task in the student's own account. Section 09 is a locked guess and a hand timing, section 10 a term matcher, section 11 four recall questions. They arrive at Session 1 with the account signed in, the course project created and a baseline timing written down.

## What students work through alone (80 minutes)

| Section | Min | The task |
|---|---|---|
| s0 What you need | 9 | Choose the plan their account shows; lock a prediction of which model families the plan offers, then tick what the picker lists and compare the two with the plan table; estimate on a ten-stop time line how long a deleted chat is kept, then read their own Help improve Claude setting. The plan table is in a closed panel. |
| s1 New chat | 7 | Sort six things into "comes into the new chat" or "stays behind" ("Lock my sort"); then send the same line to two model tiers and compare. Context window, token, effort and model tier are defined here. |
| s2 Projects | 6 | Predict whether Claude reads a project's name; create the course project under the prediction's name (a classic project: Project coordinator off where it shows), and ask the same question before the instructions, after them, and outside the project. |
| s3 Instructions | 8 | Sort seven draft lines into account, project or neither ("Lock my sort"); save the starter custom instructions, which hold the three lines the key kept. |
| s4 Search | 6 | Estimate the steps for a lookup and for a comparison sent with Research on, lock both; run the lookup with search on, count the steps on screen and open two citations. |
| s5 Connectors | 6 | Tap the drawers a connector to firm storage opens, then turn the login key (four of six open); look at one connector's page, connect nothing, and write one question for compliance. |
| s6 Skills | 13 | Mark the four faulty lines of a seven-line defective skill ("Lock my four"); then zip a skill folder and upload it (needs the code execution and file creation setting). The upload is eight of the thirteen minutes. |
| s7 Incognito | 4 | Predict which statement about incognito is true; plant a code word in an incognito chat and ask for it in a regular one, then report what it answered. The code word test shows only that nothing carried over, which is also true of a regular chat unless memory or chat search reaches it; the note under "The regular chat did not know the code word" says so and sends the student to the chat history, where the regular chat is listed and the incognito one is not. |
| s8 Memory | 7 | Say where each of four chats stays, history and memory, then roll them through the trays (four copies are left; the deleted chat's memory copy is one); read the memory topics and delete any that describe a client. |
| s9 Baseline | 4 | Lock a guess, time one recurring task by hand, record the minutes outside the page. The four minutes cover choosing, guessing and recording; the task's own length is extra, and the page says so. The printable worksheet is in a closed panel that opens for printing. |
| s10 Vocabulary | 5 | Match twelve situations to this page's twelve terms ("Lock my twelve"); the card opens with the misses marked. |
| s11 Close | 5 | Answer four recall questions from memory, "Lock and compare" against the model answers, self-mark; a status strip shows plan, project and baseline as this sitting recorded them. Then open Case 1. |

The minutes are measured, not estimated: the words visible at load outside closed panels at 200 words a minute, plus the minutes each task and each step list states on the page (instructor decision of 2026-12-10). They sum to 80.4. The student's own timed task in section 09 is extra.

The page's intro names a 56-minute path for a student short of time: sections 00, 01, 02, 03, 05, 07, 08 and 11, the ones Session 1 leans on (its four bridge items point back to 01, 02, 03, 05, 07 and 08, the work along needs the account from 00, and 11 carries the reading card for Session 1 and the link to Case 1), and 09, the baseline Session 2 asks for. The 56 is those sections' minutes: 9, 7, 6, 8, 6, 4, 7, 5 and 4. If Session 1's bridge or the reading card's place changes, re-derive the path.

The last section carries the reading card for Session 1, which is generated from `docs/next-term/readings.json`; change the file and re-run `scripts/build-readings.mjs`, never the page.

## At the start of Session 1, check

Ask for a hand count on each, without a poll, in the first two minutes. The page's intro lists the first three as "You are done when", and its close shows them in a status strip.
- The paid Claude account is signed in on the computer they will use. The page treats Pro or higher as the minimum and Free as below it (FACTS:claude-plans). Anyone without an account: the Session 1 plan menu has "No account yet" and points back to this page; use the break for one-to-one setup.
- The course project from section 02 exists. Section 02 names it "Synthetic data only: stop if anything looks real", the name in its prediction, so that the first chat in it, before the instructions are saved, shows that Claude does not read a project's name.
- The baseline minutes from section 09 are written down outside the page, since the page stores nothing. Session 2 section 07 asks for the number when the project starts.
- Case 1 has been opened (section 11 links to it); Session 1 re-asks its two calls for anyone who has not.
- Each student has read how their own Help improve Claude setting is set. The page says the plan table lists training as on unless turned off, that the privacy article names no default, and that the student's own screen is the record (FACTS:claude-plans, FACTS:claude-consumer-retention). The switch's label and default could not be read by browser on 2026-12-08 (browser-read item C05), so read it on a consumer account before the term.

## Notes for the instructor

- The live model console is not on this page; it lives in Sessions 1 and 4.
- Section 05 is look-only: a connector gives Claude your permissions in that service, so no work system is connected in this course. The protocol behind connectors is the Model Context Protocol (FACTS:mcp-name).
- Skills, memory and incognito settings differ on Team and Enterprise plans, where an owner (the page's word throughout) decides some of them; the page says where (FACTS:claude-skills-format).
- Read these on a live account the week before; the page names both labels wherever the records do, and says the label depends on the account:
  - Left sidebar: Plugins on moved accounts, Customize (with Connectors and Skills tabs) on others. No record gives the upload button names on the Plugins layout; section 06 step 5 tells the student to look for the same upload and follow the screen.
  - Memory settings: Settings, then Your Claude; Memory on the older Settings layout (section 08 step 1).
  - Web search: a switch in the + menu on some screens, no switch on the newer layout (section 04 step 1).
  - Whether a Pro picker lists Fable (section 00 Task 2 says Fable on Pro runs on usage credits; the page prints a visible gap for what a usage credit is).
  - Four labels no record holds yet: "Click your initials in the lower-left corner" (section 03 step 1); "A black border" and the "Incognito chat" label, and "the x at the upper right" (section 07 steps 2 and 4).
  - The Instructions setting: "Instructions" on the current Settings layout, "Instructions for Claude" on the older one (section 03, from the personalization article read 2026-12-08).
  - Section 02 step 2: whether a Pro account shows "Project coordinator" when a project is created, and what a project in the new version looks like (the three-chat test needs a classic project).
- Memory defaults on Team and Enterprise depend on when the organization was created: on for each member in most organizations created on or after 31 October 2026, off until turned on in older ones (FACTS:claude-memory).
- Section 06 has not been timed on a clean account. If the upload fails for many students, its cue already lets them walk the steps and move on.
- Nothing on the page is stored, and it says so: a student who reloads loses the green cues and their answers. The outline in the bar counts 14 tasks, each earned only by an answer the student committed. A lock pressed on an incomplete answer declines and says what is missing. Every keyed task has a "Show the key without answering" button beside its lock; it opens the key for good and earns no check and no green cue. Sections 00 Task 1 (the plan menu) and 09 (the baseline) have no key to show.
- Shift+U ("Shift+U: show every key" in the top bar, hidden on a phone-width screen) shows every key once, without recording an answer and without turning any cue green; a second press does nothing. Use it when presenting the page.

Re-verify the week before: node scripts/verify-facts.mjs --as-of <session date> --session 0.1
