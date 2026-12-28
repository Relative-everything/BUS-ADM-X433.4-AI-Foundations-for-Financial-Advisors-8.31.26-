# Term-start checklist

What has to happen outside this repository, or on a machine this build
environment is not, before the 2027 cohort's first session. It replaced the
deferred-work rows that no code change could close (DW-096, DW-149, DW-150,
DW-180, DW-183, DW-186, DW-187 and the source-attestation rows) on 2026-10-27.
Off-site dates and deadlines stay out of the repository by rule (PEDAGOGY §1.12,
D9); this file names the task, never the date.

## A. Canvas and syllabus (instructor)

1. State Part 1's due date once, in the syllabus and in Canvas, and nowhere else.
2. Say in the syllabus and the first announcement that a paid Claude account is
   required before Session 1 (PEDAGOGY §13.1, 2026-10-11), and point at the setup
   page (`session-0.1/`) with the Homework 1 baseline worksheet.
3. Post the readings from the cards on each lesson page; the list is
   `docs/next-term/readings.json`.

## B. Zoom (instructor)

4. Switch on speaker-labelled transcripts before every session.
5. Build the four polls per session ahead from `instructor-notes/session-N-polls.md`
   (`instructor-notes/zoom-poll-setup.md` has the formats); no student co-hosts.
6. Within 24 hours of each session, save the transcript, chat and poll report in the
   private project files, never in this public repository (`audit/README.md` has the layout).

## C. The class API key (instructor, once)

7. Issue a workspace API key from the course workspace and fund its balance; the
   lesson pages promise that it draws on a class balance that stops when spent.
8. With that key, run the Kalai probe and the free-form box on Session 1 and the
   *See the request* box on Session 4 against `claude-opus-5-5`, note the output
   token counts the console prints, and decide whether the 2048-token headroom
   and the Opus 5.5 default stand (DW-186). If a probe stops on `max_tokens` with
   no text, raise the floor in the `LM v3` fence on both pages in one commit.

## D. One sitting at a browser and a terminal (instructor, before Session 1)

9. **Tags.** From a local clone whose credential can write tags:

   ```
   git fetch origin main
   git tag -a session-1-delivered-2026-08-31 8442160 -m "Session 1 as delivered"
   git tag -a session-2-delivered-2026-09-14 0955c7b -m "Session 2 as delivered"
   git tag -a session-3-delivered-2026-09-21 9f81086 -m "Session 3 as delivered"
   git tag -a session-4-delivered-2026-09-28 c8b87b7 -m "Session 4 as delivered"
   git tag -a session-5-delivered-2026-10-05 ac94b6b -m "Session 5 as delivered"
   git tag -a fall-2026-final da7b003 -m "Fall 2026 final state of main before the next-term-2027 run"
   git tag -a next-term-2027-ready 0831bcd -m "2027 cohort build, reviewed"
   git push origin --tags
   ```

   The cloud container accepts a tag dry-run and answers HTTP 403 to the push.
10. **Readings.** *Done 2026-12-25: all 17 rows are approved and the "watch before
    class" flag is off (DW-250). Kept for the next change to a row.* Open each row of `docs/next-term/readings.json` (the three video
    links and the Kitces, Wolfram, OpenAI and IRS pages could not be opened from
    the build environment), set `status` from `tentative` to `assigned` or drop
    the row, and decide for each video whether its card keeps "(watch before
    class)", which the row's `watch_before_class` flag prints (DW-250; Pass J
    asks it of the Session 4 video, whose card is on Session 3's page), then
    `node scripts/build-readings.mjs && node scripts/inject-sources.mjs`.
11. **Sources.** Work `docs/source-verification-queue.md` from the top: open the
    source, confirm the figures the record's `used_for` names, then
    `node scripts/attest-verified.mjs --key <key> --date <date> --evidence "<what was read>"`
    at the terminal (item 23 says why it must be a person). The figures the
    build could not reach and should be read first: Wolfram's *information content*
    quotation and the 400,000-weights passage (Session 1 and 2; also repair the
    flattened inner quotation marks at `session-1` A2 and take the span out of
    `scripts/verify-wolfram-quotes.py`'s `PDIM_FIGURES` whitelist), Dahl et al.'s
    *>800,000* and Charlotin's count (Session 2), the Artificial Analysis index
    behind both cost charts, the OWASP 2026 edition link for `src-owasp`, the twelve Session 5 records at M, and the
    fifteen moving-target records with no retrieval date that `verify-sources`
    lists as ADVISE.
12. **FACTS.** The week before each session:
    `node scripts/verify-facts.mjs --as-of <session date> --session <N>`, then the
    ritual in MAINTAINING "The week-before-each-session ritual". Between terms the
    same check reports the stale records as ADVISE and exits 0.
13. **Captures.** The week before each session, re-run that case page's captures
    with `scripts/recapture.mjs` and relabel the model id and date on the page
    (MAINTAINING "Re-capturing a model output"). Case 5's pre-change baseline ran
    on `claude-sonnet-4-5-20250929`, retired 2026-11-30.

## E. For the record only

14. Whether the Fall 2026 corrections post (`instructor-notes/session-3-canvas-posts.md`
    Post 2) went up. Nothing follows from the answer; the 2027 run sheets carry
    every correction as a verified-facts card.

## F. From the semester overhaul (instructor; a key or a file change is named where one is needed)

Added from the overhaul's records in `docs/changes/2026-12-07-semester-overhaul/`
(`pass-handbacks.md`, `browser-read-results.md`, `agent-brief-P8.md`, and in
`passes/` the hand-backs of Passes S, I, J, K, RH and RS). Items 15, 16, 20, 27,
31, 33, 36 and 37 are week-before checks; items 17 to 19 run when a key or a
capture allows; items 21 to 26, 28 to 30 and 38 are one sitting before Session 1,
and items 22 and 24 to 26 need a signed-in Claude account; items 32, 34 and 35
come before the session they serve. Where an item ends in a change to the
repository, the register row it names holds that change.

15. **Session 5's calendar.** The week before Session 5, read Anthropic's model
    deprecations page and OpenAI's deprecations page against FACTS
    `claude-model-lifecycle-table-2026-12`, `claude-model-ids-and-retirements`,
    `claude-opus-4-5-retirement` and `openai-api-deprecations-early-2027`. The
    page computes every status word and tense from one constant, `AS_OF` in
    `session-5/index.html`, equal to the lifecycle record's `retrieved` date. If
    a row moved, change the record, its `retrieved` date and `AS_OF` together in
    one commit, then run
    `node scripts/verify-facts.mjs --as-of <session date> --session 5`. Dates in
    these records pass before and during the term. (Pass G call 12 and open item
    8; `instructor-notes/session-5.md`, "Week-before checks specific to Session 5".)
16. **Gemini 4 Argon.** FACTS `gemini-4-model-ids` quotes Google: "Effective
    December 15, 2026, it will no longer be available to select in Google AI
    Studio", and API requests to it route to Gemini 4 Carbon. Before Session 1,
    re-read Google's models page, then bring the record and every place that
    names the model to what it says: the Session 1 Appendix A7 three-board table
    and the sentence under it; the source records `src-arena-board` and
    `src-gemini-models` (the footers regenerate from them); and FACTS
    `leaderboard-snapshot-arena`, `leaderboard-snapshot-aa` and
    `aa-frontier-scatter-2026-12`. The A7 chart plots no Argon point. (Pass C
    open item 9; `instructor-notes/session-1.md` carries the same line.)
17. **Captures that need an API key.** Run `scripts/recapture.mjs` from a
    directory outside the repository (MAINTAINING "Re-capturing a model output")
    for: Case 2's extracts e2 and e3 on the corrected pack, after which the pack
    note's line that they ran on the earlier wording and have not been re-run
    is brought to the new captures (DW-240; Pass I proposed checklist item 2);
    Session 3's three `sOff` examples on the prepared copy and the current
    prompt 1, and the Case 3 captures (DW-248); Case 4's Pack B and Document
    4C, then Pack B and Pack C, then the check log, and capture a0 if its model
    and date stay unknown (DW-257, DW-206); Case 5's one-pager at its next
    capture, with item 18's task. The baseline rows of Case 5's maintenance log
    stay as written: they ran on a retired model and are a dated record
    (D-281). Relabel each capture's model id and date as the helper prints them,
    and bring any task built on the old capture to the new one.
18. **Case 5's task, version 4.** At Case 5's next capture, send the task block
    `#preTask` without the line `Address them as "you".`, so that the prompt and
    the draft agree. Until that capture replaces it, `#preTask` stays verbatim:
    it is the prompt sent for the 2026-10-12 capture (prompt sha256
    a8d11455f8e1). (Instructor answers, item 4; D-285.)
19. **The Session 1 console and temperature.** With the class key (item 7), send
    a value from the Session 1 console's temperature slider to the default model
    and note whether the model accepts it. The code path that drops
    `temperature` for a model that refuses it (`lmSamplingOK`) has been read and
    never run (browser-read queue, Part D; `findings/P7-session-1.md`). A change
    goes into the `LM` fence source on Sessions 1 and 4 together, as in item 8.
20. **FINRA on AI-generated records.** The week before Session 3, open FINRA's
    Regulatory Notices past Notice 26-25 and its latest oversight report, and
    check whether anything answers the record-keeping questions Notices 25-07
    and 26-14 asked or sets how long an AI meeting summary must be kept.
    Session 3 Appendix C9 calls it an open question, and its question 1 is keyed
    to FACTS `finra-ai-records-open`; if anything answers it, the record and
    that key change before C9 is taught (DW-247; Pass E open item 2; Pass J
    proposed checklist item 1).
21. **Instructor PDFs.** Before printing a teaching aid or the rule key, run
    `node scripts/build-handouts.mjs --check`. Each `.htm` and `.pdf` is built
    from its `.md`; if a line says STALE, run the script with `--pdf`.
    `session-3-notetaker-pipeline.htm` has no `.md` and describes the page
    before the December 2026 rebuild: use it only as a dated demonstration.

22. **Browser reads still open.** In
    `docs/changes/2026-12-07-semester-overhaul/browser-read-results.md`, four
    points need a signed-in account the browser chat could not use: C01, the
    Customize and Plugins click path and its upload buttons; C02, the memory
    click path and its on and off labels; C04, whether a Pro account's model
    picker lists Fable (the read was on Max); C05, the label of the training
    switch and which way a new account starts. A08 needs OWASP's 2026 report
    PDF, for the 6,639 count against 7,714 collected. Add a result line for each;
    the corrections go through the generators (DW-224). The documents for the
    pre-term dump are the table "Documents the instructor will supply in the
    pre-term dump" in `docs/deferred-work.md`, not this file (browser read A27).
23. **Attestations.** `last_verified` is written only by a person at a terminal:
    `node scripts/attest-verified.mjs --key <key> --date <date> --evidence "<what was read>"`,
    which refuses to run without one. The overhaul read and quoted records
    without attesting any. Start with `src-wiretap`, whose federal text was read
    on govinfo (Pass E open item 12), then the records the browser reads
    marked CONFIRMED in `browser-read-results.md`, then item 11's queue.
24. **Session 0.1, section 06, timed.** On a clean account, work section 06
    (Skills, the click-along that builds and uploads a skill) at a learner's pace
    and compare the minutes with its chip. A different figure goes to the
    register. (Pass B open item 4.)
25. **Session 0.1 on a live account.** On a Pro account, and on a Team account
    if one is at hand, read every label `instructor-notes/session-0.1.md` lists
    under "Read these on a live account the week before", among them whether a
    Pro account shows "Project coordinator" when a project is created and what a
    project in the new version looks like; item 22's C01, C02 and C04 are on the
    same list. Read the usage-credit clause on claude.com/pricing in the same
    sitting: browser read A07 quoted what a usage credit is from the pricing
    page's FAQ and the Help Center article on usage credits on 2026-12-08, and
    hand-back question 0.1.1 asks whether that read may stand in for this one.
    Then put the clause into FACTS `claude-plans` with its `retrieved` date and
    regenerate `FACTS.md`, replace the visible gap in section 00 Task 2 ("What a
    usage credit is, and whether it is bought") and run
    `node scripts/build-unsourced.mjs`, and bring every label the screen
    contradicts to the screen, on the page and in the notes (DW-275, DW-224).
    (Pass H open item 9 and proposed checklist item 1.)
26. **Custom skills on Free.** In the same sitting, check on a Free account
    whether a custom skill can be uploaded. `src-agent-skills` says custom skills
    upload on "Pro, Max, Ultra, Team, and Enterprise plans with code execution
    enabled"; `src-claude-skills-use` says skills are available on Free as well;
    Session 0.1 section 06 says "Skills are available on Free, Pro, Max, Ultra,
    Team and Enterprise". Bring the record the screen contradicts, and the page
    if it names Free wrongly, to the screen (DW-274). (Pass H open item 10 and
    proposed checklist item 2.)
27. **Case 1's tier table.** The week before Session 1, with item 12: the
    `--session 1` run reads `cases/case-1.html`, whose tier table cites the four
    API price records (`claude-api-price-haiku-5-5`, `-sonnet-5-5`, `-opus-5-5`
    and `-fable-5-2`), but none of them names `case-1` in `applies_to`, so the
    ritual's sweep of the pages a record names passes over the case. If a price
    moved, change its row, its "Both drafts, estimated" figure and the sentence
    above the table ("about ten cents or less on any tier") in the commit that
    changes the record. The Fable 5.2 row prints "$8 / $40" and "about $0.10",
    for about 4,700 tokens in and 1,600 out (D-301). (Pass H proposed checklist
    item 3.)
28. **The hub on a phone.** *Changed 2026-12-25: the band now runs to 1099 px wide,
    not 480 (DW-302), so a phone held sideways shows it too.* Open the published hub on a phone held upright
    (480 px wide or less), in Safari on an iPhone if one is at hand. At load the
    Case facts button sits top right, 40 px tall, in a band of page colour with
    a thin line under it, and covers no text. Scroll down and back up, quickly
    too: text passes under the whole band, never beside the button alone, and
    nothing shows above the band. Open Case facts: the panel covers the band and
    the button hides. Open Map: each sheet keeps its drawn width of 720 px and
    scrolls sideways inside the panel, under the line "On a narrow screen,
    scroll each sheet sideways."; the panel names Show detail once, beside its
    button. "Open in a new tab" fits the screen, with no band across its top and
    no sentence naming Show detail. Print preview the hub: no Case facts button
    and no band on paper. Then turn the phone sideways: the screen is wider than
    480 px, there is no band, and the button floats at the top right, with text
    passing under it while the page scrolls (DW-302). (Pass S proposed checklist
    item 1; amended by Pass RS for S-06 and S-11, and for a phone held sideways
    by its verifier, RS-V02.)
29. **The map in Helvetica Neue.** On a Mac or an iPhone, open Case facts, then
    Map, and check that no label runs past its box. The sheets name Helvetica
    Neue first; the build measured another face, in which the tightest label,
    "independent living, Wheaton · Meg holds her POA", ended 1.4 units inside
    its box. A label that runs past goes to the register; the fix is made in
    `CASE.md` Part L and regenerated into the CASE fence of all twelve pages.
    (Pass S open item 11 and proposed checklist item 2.)
30. **From a folder.** Unzip the repository, open `index.html` from the folder
    and click the hub's twelve links (the setup page, the five sessions, the
    five case files and the changelog): each opens a page, none a directory
    listing. (Pass S proposed checklist item 3.)
31. **The hub's cards.** The week before Session 1, read the six session cards
    on the hub against the pages as merged; each describes its core as it stood
    at `959e338` (DW-285). The Session 2 card's last clause, "and run four checks
    on a citation", is one the verifier found the core does not bear out (S-09);
    Pass RS proposed "and classify four citations an AI assistant returned, then
    read the four checks in order", true at `4476b2e` and on `overhaul/pass-I`
    (D-380). (Pass S open item 10 and proposed checklist item 4; amended by Pass
    RS.)
32. **Session 2 and Case 2, statements B and C.** *Done 2026-12-25 (DW-239, DW-241):
    both statements cite sources that were read, and nothing is left to do.* Before Session 2, at a browser
    and a terminal: read IRC §408A(d)(3) and §402A(c)(4) against statement B
    (DW-239), and the Illinois Department of Revenue's guidance on conversion
    income under 35 ILCS 5/203(a)(2)(F) against statement C (DW-241). Record each
    quotation in `SOURCES.md`, set rows B and C of Case 2's check log, which
    hold both open, run `node scripts/inject-deliverable.mjs` so that Session 2's
    copy of the log follows, and, where a marker goes, run
    `node scripts/build-unsourced.mjs`. (Pass I proposed checklist item 1.)
33. **Session 2's estimator rates.** The week before Session 2, with item 12: if
    the `--session 2` run shows that a Claude price moved, change the three
    rates of Appendix B8's cost estimator in `session-2/index.html` (`ROUTINE`,
    Sonnet 5.5 at $2 / $10; `FRONT`, Opus 5.5 at $4 / $20; `TOP`, Fable 5.2 at
    $8 / $40, per million tokens) and `src-pricing`'s `figures.session-2` line
    in the commit that changes the record. (Pass I proposed checklist item 3.)
34. **Session 3's unread legal sources.** *Done 2026-12-25 (DW-246, DW-269, DW-297):
    Rule 204-2 and the CFP Board's Standard A.9 were read and cited, and the
    unverified sentences were sourced or qualified. Still yours: your own sign-off
    on C8, as `instructor-notes/session-3-verify-brief.md` asks.* Before Session 3, at a browser: read
    Regulation S-P's privacy-notice provisions and Advisers Act Rule 206(4)-7,
    and record in `SOURCES.md` what Appendix C9 relies on, or cut its two
    sentences ("The same regulation requires the privacy notice, which Session
    4 covers." and the clause naming "the compliance policies that Advisers Act
    Rule 206(4)-7 requires"; DW-269); read SEC Rule 204-2 (17 CFR 275.204-2)
    and any staff statement on whether an AI note-taker's transcript or summary
    of a client meeting is a record an adviser must keep, and settle C9's
    sentence or leave it marked "[UNVERIFIED, needs source]" (DW-246); and read
    the CFP Board's standard on confidentiality and privacy, which
    `instructor-notes/session-3-verify-brief.md` item 2 names from memory, then
    sign or strike C8's confidentiality bullet (DW-297). (Pass J proposed
    checklist item 4 and open items 1, 2 and 10.)
35. **Session 3's Canvas Post 2.** *Done 2026-12-25 (DW-296): the post quotes Fable
    5.2. Before posting, only check that the prices have not moved.* Before posting Post 2 of
    `instructor-notes/session-3-canvas-posts.md`, match item 1's Fable line and
    item 2's cache-read rate to the model you quoted in Session 1: the post
    quotes Fable 5.1 at $10 / $50, and Session 1's page prints Fable 5.2 at
    $8 / $40 (FACTS `claude-api-price-fable-5-1`, `claude-api-price-fable-5-2`
    and `claude-cache-and-batch-pricing`; DW-296). (Pass J proposed checklist
    item 5 and open item 9.)
36. **Session 4's rules and reports.** The week before Session 4, re-read 17 CFR
    248.30(a)(4)(iii) and (a)(5)(i) and the AI topic of FINRA's 2027 Annual
    Regulatory Oversight Report against the quotations on Session 4 and Case 4
    (FACTS `reg-sp-compliance` and `finra-2027-oversight-report`), and the
    Colorado attorney general's page on Senate Bill 26-189 and its rules:
    Session 4's card 5 says the rules adopted on 19 November 2026 were not yet
    final when that page was read on 8 December 2026. A change goes into the
    record first, then into the pages that cite it. (Pass K proposed checklist
    item 1.)
37. **Session 0.1's short path.** The week before Session 1, check that the
    short path printed in Session 0.1's section 00 still lists every setup
    section Session 1's four opening questions send a wrong pick back to (01,
    02, 03, 05, 07 and 08 at `0fdd345`), section 00 for the account, and
    section 09, the baseline worksheet Session 2 asks for. Section 11 holds the
    only "Reading for Session 1" card and the "Open Case 1 first" hand-off; the
    verifier of Pass RH asks for it on the path (RH-V01), so add it if the path
    still leaves it out. If anything changed, re-derive the path and the minutes
    it prints from the section chips, on the page and in the line of
    `instructor-notes/session-0.1.md` that records how it was derived. (Pass RH
    proposed checklist item 1 and open item 4.)
38. **Session 0.1 on a phone.** Before Session 1, on a phone: drag the marker of
    section 00's deletion question ("Move the marker to your best guess, then
    lock it") to each of its stops with a finger, and open "Minutes by section"
    at the foot of the page. Both should answer a fingertip without zooming;
    headless Chromium measured both at 40 px or more and cannot test a finger.
    (Pass RH proposed checklist item 2.)
39. **The three-sources requirement.** If the final project still asks for three
    sources, say so in the syllabus and on the course site: no served page
    carries it. (Decision 3.3 of 2026-12-12, DW-249.)
40. **ChatGPT's client-linked accounts.** The week before Session 5, re-read
    OpenAI's "Finances in ChatGPT" article (FACTS `chatgpt-finances`) with
    Claude's Personal Finance article: plans, and what a client can link.
    (Decision 5.6 of 2026-12-12, DW-263.)
