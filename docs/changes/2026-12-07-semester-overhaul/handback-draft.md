# Semester overhaul: hand-back draft

A draft for the instructor, written by the records pass from the overhaul's own
records. It decides nothing and changes no page. Part 1 gathers the questions the
records leave for the instructor so far, page by page. Part 2 drafts the two
amendments to `PEDAGOGY.md` that the instructor's answers of 2026-12-10 call for;
PEDAGOGY is the instructor's file, so they are text to adopt, rewrite or refuse,
not edits.

Sources: `pass-handbacks.md` (Passes B to H), `passes/pass-S-handback.md` (the hub
and shared files), `progress.md`, `agent-brief-P8.md` ("Decision 1", "Decision 2",
"Instructor answers"), `browser-read-results.md`, the Phase 7 reviews in
`findings/P7-*.md` and the verifications of Passes H and S in
`findings/P9-verify-H.md` and `findings/P9-verify-S.md`, all in this folder. The
questions from Passes H and S were added on 2026-12-11 by the records pass RD, after
both had merged (`4476b2e`). The fix passes I to L, and the passes that take up the
verifiers' residuals on Passes H and S, were still running then; their hand-backs
are not in it, and some questions below may be settled or sharpened by what they
record. Each question names its register row in `docs/deferred-work.md` where it has
one.

On 2026-12-12 the records pass RR1 added the questions of Passes I, J, K, RH and RS,
all merged by `0fdd345` (`passes/pass-I-handback.md`, `pass-J-handback.md`,
`pass-K-handback.md`, `pass-RH-handback.md` and `pass-RS-handback.md`), and those of
two self-paced walkthroughs: A, of the hub, Session 0.1, Session 1 and Case 1 at
`4476b2e` (`findings/P9-walk-A.md`), and C, of Case 4 and Session 4 at `8832580`
(`findings/P9-walk-C.md`). The corrections in the verifications of Passes I, K, RH and
RS (`findings/P9-verify-I.md`, `P9-verify-K.md`, `P9-verify-RH.md` and
`P9-verify-RS.md`) are applied. The verification of Pass J was not finished, so the
Session 3 entries may change with it. Pass L, and the passes that take up the
walkthroughs' findings and the verifiers' residuals, were still running; their
hand-backs are not in it. Where a later pass asked a question an entry already held,
the entry names both records and the question is asked once.

## Part 1. Questions for the instructor, by page

Each entry gives the question, the options the records name, the evidence, and the
record it comes from.

### Already answered, not asked again

- Break length: 10 minutes everywhere (answer 1, D-282). The PEDAGOGY wording is
  Part 2, A.
- Bridges: multiple choice on every bridge, Sessions 1 to 5 (answer 2, D-283).
- Task count: one commit-then-reveal task per section (answer 3, D-284). The
  PEDAGOGY wording is Part 2, B.
- Case 5's form of address: the third person is accepted and `#preTask` stays
  verbatim (answer 4, D-285); the version 4 task is checklist item 18.
- Cut to fit the core (D-260) and one control standard (D-261). The standard also
  puts Shift+U on the case pages, which the hub and shared-files spec had listed as a
  question (Pass S open item 13).
- Em-dash baselines lowered for this overhaul only (D-220; DW-225 to DW-227, and
  DW-271 for Session 1's second lowering, which Pass H open item 12 asked for).
- Case 1's planted failure left as is (D-165, DW-218). Pass H open item 6 asks again
  whether to re-capture a summary that misses the stale beneficiary form or to reword
  `CASE.md` C.3.5 and PEDAGOGY 5.7; D-165 answered it for this overhaul, and DW-218
  keeps the choice open for later.
- Session 1's console sentence "Nothing is graded on it and nothing breaks without
  it.": accepted as-is by the instructor on 2026-08-27 (DW-048, closed). Pass H open
  item 11 names it again; its other half, the readings card, is question 3.4.
- Session 5's Brynjolfsson figures: NBER kept (D-102). Browser read A27 raised it
  again after reading the QJE article (5,172 agents, 15%); nothing new beyond the
  figures D-102 already weighed.
- The Team and Enterprise model lists (browser read A07) and the Illinois statute
  (browser read B31) were answered by the browser reads; applying them is DW-224's
  work, not a question. For the Illinois record the step is in DW-245: after Pass K
  merges, `src-il-pipa` goes back to H with B31's retrieval note, and Case 4's chip
  with it (D-251 lowered it on a premise B31 had already answered). A07 also read
  what a usage credit is; Pass H left that clause a visible gap and asks whether a
  live read should supply it, so it is question 0.1.1.
- Pass K asked again for the Illinois statute (open item 4: the phrase "in the most
  expedient time possible and without unreasonable delay" word for word, and which
  section holds the Attorney General threshold of more than 500 residents). Browser
  read B31 answers both: 815 ILCS 530/10(a) holds the phrase and (e)(2) the threshold,
  read on ilga.gov on 2026-12-08. What remains is DW-245's step: `src-il-pipa` back to
  H with B31's retrieval note, and Case 4's chip with it; the record is still M at
  `0fdd345`, though Pass K merged at `8832580`.
- Walkthrough A's question 7 (WA-07), whether Session 2's bridge should be confirmed
  after the merge, because at `4476b2e` two of its items asked about Session 1's
  appendix: Pass I's bridge, merged at `d8f609b`, is four items on Session 1's core
  (D-321), and its verifier found every keyed answer following from its anchor there
  (`findings/P9-verify-I.md`, check 6).
- Pass I's request to re-record Session 2's editorial baseline (open item 4) fell
  under your standing instruction of 2026-12-09 and was done after the merge (DW-288,
  and DW-289 for Session 3).

### Session 0.1

**0.1.1 What a usage credit is: may browser read A07 supply it, or does it wait for a live read?**
- Question, as Pass H put it: "may the next live read of claude.com/pricing supply
  the clause for FACTS `claude-plans`?" Browser read A07 quoted the clause on
  2026-12-08, so the choice is whether that read stands in for the live one.
- Options: (a) take the clause from A07 into FACTS `claude-plans` with its read date,
  and replace the gap on the page (DW-224's work); (b) keep the gap until the
  live-account sitting, checklist item 25.
- Evidence: section 00 Task 2 prints "What a usage credit is, and whether it is
  bought: [UNVERIFIED, needs source]", with its row in the unsourced register,
  because no source record or FACTS record holds the clause (Pass H call 6). The
  page's claim note says what resolves it: "one clause from claude.com/pricing or a
  Claude Help Center article saying what a usage credit is and whether it is bought,
  then into FACTS claude-plans". A07 quotes the pricing page's FAQ, "on paid plans,
  turn on usage credits to keep working at standard API rates", and the Help Center
  article: "Usage credits allow individuals subscribed to paid Claude plans (Pro,
  Max, and Ultra) to continue using Claude after reaching their included usage
  limits." and "Usage credits are charged separately from your paid Claude
  subscription and appear as additional charges on your bill."
- Record: Pass H call 6 and open item 9 (`dbcbbe3`); Pass B open item 1 (`c712890`);
  browser read A07; `findings/P9-verify-D.md`, cross-pass notes.

**0.1.2 Custom skills on Free: keep "Free" in section 06 until a live read?** (DW-274)
- Question, as Pass H put it: "`src-agent-skills` lists custom skill upload on Pro,
  Max, Ultra, Team and Enterprise; `src-claude-skills-use` adds Free; the page says
  Free. Question: settle on a live read, and until then keep Free?"
- Options: yes, Free stays until an upload is tried on a Free account (checklist
  item 26); or no, and section 06 follows `src-agent-skills` until then.
- Evidence: `src-agent-skills` says custom skills upload on "Pro, Max, Ultra, Team,
  and Enterprise plans with code execution enabled"; `src-claude-skills-use` says
  that skills are available on Free as well; section 06 says "Skills are available on
  Free, Pro, Max, Ultra, Team and Enterprise". The Phase 7 review: "settle Free on the
  next read" (P7-25). The documentation pass found the record's Ultra half done and
  raised nothing for Free.
- Record: Pass H open item 10 and proposed row 3 (`dbcbbe3`);
  `findings/P7-session-0.1.md` P7-25; `findings/P9-verify-D.md`, cross-pass notes.

Reads, not questions. Three need a signed-in person: the training switch's label and
starting position (C05), the Customize, Plugins and memory click paths (C01, C02),
and whether a Pro picker lists Fable (C04). Section 06 has never been timed on a
clean account. The interface labels no record holds, which Pass H listed in the notes
for a live read, are DW-275. These are checklist items 22, 24 and 25. Pass H's
vendor-policy sentences in sections 00, 07 and 08 each rest on the record that holds
its part (Pass H legal sentences 4 and 5); the one at M, that the setting is called
Help improve Claude, waits on C05.

### Session 1 and Case 1

**1.1 Which Cole documents fall inside the vendor's definition in `#s14c`?** (DW-231)
- Question: of the three documents the task lists (the intake-meeting summary that
  went in the file; the risk-profile letter that explains each spouse's score and
  was told not to say what the portfolio should hold; a memo like the prior
  adviser's recommending that David convert part of his rollover IRA to Roth), which
  fall inside the usage policy's finance definition?
- Options: name the documents inside, and a key goes into the notes or the reveal;
  or keep the task keyless, as the notes now say (D-196). Walkthrough A adds a third,
  for a learner working alone: "a learner alone has no one to argue with. Would a
  worked reading of item 3, the conversion memo, in the appendix keep the ruling's
  intent?"
- Evidence: FACTS `anthropic-usage-policy-2026-11-12` quotes the high-risk finance
  use as "a personalized recommendation to buy, sell, hold, or allocate among
  specific investment products, such as securities, funds, digital assets, or
  annuities; advising an individual on their own taxes, such as what to report,
  deduct, or claim; or preparing a tax return for them to sign or file." The page
  script says "which of them the vendor's definition covers is a reading of a
  contract, and the instructor owns that answer".
- Record: Pass C call 13 and open item 2 (`c712890`); carried as Pass H open item 2
  (`dbcbbe3`); `findings/P9-walk-A.md`, question 4.

**1.2 Is Case 1's "would fall on the household" a second finding?** (DW-232)
- Question: the captured summary says "so any gap in Ruth's savings would fall on
  the household", and the pack says only that Meg "wants to know what it would cost
  the household if Ruth's savings run out". Flag it, or not?
- Options: (a) flag it as a second finding, and restore the feedback line "A good
  flag the advisor's log did not raise"; (b) soften check 4, which says "Nothing in
  either draft referred to anything the pack does not hold".
- Evidence: the advisor's log marks the row "matches"; the standing instruction says
  "The file draws no conclusion, and neither do you" (P1 C1-06).
- Record: Pass C call 4 and open item 3 (`c712890`); carried as Pass H open item 5
  (`dbcbbe3`).

**1.3 Is the Case 1 matcher key right for cards 1, 2 and 4?** (DW-233)
- Question: in `#built` ("which standing line answers which failure"), card 1 (the
  letter added a 2008-style 40% fall) is keyed to Line 3; card 2 ("has not been
  re-signed" became "neither of you has signed it") to Line 4; card 4 (the holding
  restated as "about 2.5%") to Line 1. Confirm?
- Options: confirm; or name the line for each card that is wrong.
- Evidence: the script calls the key "one reading of the five numbered lines against
  that account", and card 1's own feedback says Line 1 "covers this in spirit".
- Record: Pass C call 3 and open item 4 (`c712890`); carried as Pass H open item 3
  (`dbcbbe3`).

**1.4 Case 1's "about 2.5%" against the file's "2%": does Pass H's rewording stand?** (cohesion D-02)
- Question: the page counted the summary's "about 2.5% of investable assets" as a
  restatement error "where the file says 2%", although by the case's own figures the
  share is 2.47%, so the capture's figure is the closer one. Pass H took the reword
  route (call 17). The account of the first runs now says "The draft's figure is the
  more precise of the two; the slip is that it worked out again a figure the file
  already states"; matcher card 4's feedback says "a figure was recomputed when it
  should have been copied"; and the section 6 key says "a figure worked out again
  instead of copied ... $60,500 of $2,446,000 is 2.47%, so the arithmetic was sound;
  the figure was no longer the file's." Do you accept that reading?
- Options: (a) keep Pass H's wording; (b) carry 2.5% in `CASE.md` and regenerate, so
  that the summary's figure is no longer a slip.
- Evidence: `CASE.md` prints the rounded "2%" (cohesion D-02). The verifier found
  that the section 6 key's Dunmore line no longer fits its task, which asks for a
  number "a model could compute correctly and still get wrong, because it computed
  the wrong thing", or its checkbox, "Mine is the same kind of error: right
  arithmetic, wrong quantity": the Dunmore figure is the right quantity, recomputed
  where it should have been copied. The fix it proposed presents the line as a second
  kind of error, or drops it from that key (H-V05). Pass RH dropped it (`3a289e4`,
  D-372); whether it stays dropped is question 1.10.
- Record: `findings/P7-cohesion.md` D-02 ("Instructor's call"); Pass H call 17
  (`dbcbbe3`), applied in `ce84af8` (D-301); `findings/P9-verify-H.md` H-V05; Pass RH
  call 5 (`0237969`).

**1.5 Is Case 1's timeline right?** (DW-235, C1-07)
- Question: the brief says "Intake meeting: January 2026", the file and the letter
  are dated 31 December 2026, the captures are of 2026-10-12, and the letter says
  "the first planning meeting is next" where `CASE.md` calls the Session 3 meeting
  "the first annual review". Keep, or re-date?
- Options: keep (the case's as-of date is the file's date); or re-date the intake,
  the letter or the meeting's name.
- Evidence: P1 C1-07, confirmed open by the Phase 7 review.
- Record: Pass C open item 7 (`c712890`); `findings/P7-session-1.md`.

**1.6 The legal and tax sentences Pass C wrote, and A9.** (DW-267)
- Question: do the changed sentences stand, and what backs A9?
- The changed sentences: `s14c`'s quotation of the usage policy and the added "This
  is a term of the vendor's contract, not a regulation"; `s14c` and A10 on FINRA
  Notice 24-09 and the 2027 oversight report ("Twenty-five percent of firms reported
  using GenAI solutions, double the number from a year earlier"); A7's Gemini 4
  Argon line; Case 1's retention sentence, now unconditional on the training setting
  (article 10023548).
- A9: the IRMAA gloss "written without a quoted primary text. Needs the instructor's
  check" (Pass C); the Phase 7 review adds A9 task 4's ten-year rule wording, which
  no record backs.
- Options for A9: a source record for each, or the sentence rewritten or cut.
- Walkthrough A adds one to the `s14c` read (WA-06): "should the regulator paragraph
  name the adviser's fiduciary duty to disclose material facts and the CFP Board's
  Standards, and not only FINRA Notice 24-09?" The page answers "Does Meg have to be
  told?", for the regulator, only with "Nothing in FINRA Regulatory Notice 24-09
  requires disclosure of AI use to a client ... So the question is not what the rule
  requires."; "fiduciary", "CFP Board" and "material fact" appear nowhere in Session 1
  at `4476b2e`. The walk proposes one sentence after the FINRA line, in your words and
  sourced, for example "For an investment adviser the open question is whether AI use
  is a material fact the fiduciary duty requires you to disclose; [what the SEC and
  the CFP Board have said, sourced].", with "what you would want on the record" kept
  after it.
- Record: Pass C legal list (`c712890`); `findings/P7-session-1.md`, "What could not
  be checked"; the IRMAA gloss carried as Pass H open item 4 (`dbcbbe3`), unchanged;
  `findings/P9-walk-A.md` WA-06 and question 2.

**1.7 Session 1 A10: use the FINRA rule table, or keep the matcher as the diagnostic?** (DW-272)
- Question, as Pass H put it: "add one rule-matching item per FINRA row and teach
  mechanism 4, or keep the matcher as the session's diagnostic and retitle the task
  block to say so?"
- Options: (a) one rule-matching item per FINRA row, with mechanism 4 taught on the
  page; (b) the matcher kept as the session's diagnostic, its task block retitled to
  say so. The Phase 7 review adds: "accept and say so in the design".
- Evidence: the section is titled "Existing FINRA Rules as Applied to AI"; its one
  task reads "Pick a symptom, then pick the mechanism from this session that explains
  it", and nothing asks the learner to do anything with the rule table, the SEC
  settlements or the 2027 report. Mechanism 4, "It was trained to produce a coherent
  story", is taught in no section of the page (P7-07).
- Record: Pass H open item 1 and proposed row 1 (`dbcbbe3`);
  `findings/P7-session-1.md` P7-07.

**1.8 Session 1's gloss of nonpublic personal information.** (DW-273)
- Question, as Pass H put it: "is 'Client information that is not public' the gloss
  you want for Session 1, given that the record quotes none of 17 CFR 248.3? If not,
  which words of 248.3 should SOURCES quote?"
- Options: keep the gloss; or name the words of 248.3, which go into `src-regsp`
  after a read, and the gloss follows them.
- Evidence: the glossary row, the wording cohesion V-01 proposed, reads "Client
  information that is not public. Regulation S-P is the rule that protects it
  (Session 4). In this course none of it enters a third-party AI tool.", with chip H
  on `src-regsp`. The record's scope names "The definition and scope limits of
  nonpublic personal information at 17 CFR 248.3" and quotes none of it; Session 4
  quotes one clause, "the fact that an individual is or has been one of your
  customers". Pass H wrote one other gloss of law with no primary text quoted: A2's
  "Your duty of care, the standard of care you owe the client, is the constraint.",
  Session 2's wording at its section 9 (cohesion V-08).
- Record: Pass H legal sentences 1 and 2, open item 7 and proposed row 2
  (`dbcbbe3`); `findings/P7-cohesion.md` V-01 and V-08.

**1.9 Session 1's title: keep "the Cost of Using Them"?** (DW-276)
- Question, as Pass H put it: "keep the title (it is the hub card's and the notes'),
  or rename the session everywhere it is printed?"
- Options: keep it; or rename it, and the new title goes to the page's title, h1
  and minutes table, the hub card, README's table and the notes.
- Evidence: the title and h1 read "Prediction, Model Tiers, and the Cost of Using
  Them"; the core holds no pricing, and cost is in appendix A2, A7 and A8. The Phase
  7 review raised the lede and the h1 together (P7-15); Pass H brought the lede to
  the P6 wording and kept the h1 and the title (D-297).
- Record: Pass H open item 8 and proposed row 6 (`dbcbbe3`);
  `findings/P7-session-1.md` P7-15.

**1.10 Case 1 section 6: one Cole example or two?** (DW-301)
- Question, as Pass RH put it: "Case 1 section 6 now compares the learner's line with
  one example from the Cole file, the 15-year subtraction. The second example (the
  Dunmore stock's share recomputed instead of copied) was dropped because it is a
  different error from the one the task and its checkbox ask for, and section 4's
  matcher already teaches it. Keep it dropped, or restore it as a second kind of error
  and widen the checkbox to 'Mine is one of these: right arithmetic on the wrong
  quantity, or a figure recomputed that should have been copied'?"
- Options: (a) keep it dropped; (b) restore it with the widened checkbox.
- Evidence: the task asks for a number "a model could compute correctly and still get
  wrong, because it computed the wrong thing", and its checkbox reads "Mine is the
  same kind of error: right arithmetic, wrong quantity"; a widened checkbox would
  accept either error and stop testing that distinction (Pass RH call 5). The
  verifier of Pass RH found H-V05 fixed by the second of its two options (D-372). The
  reading of the Dunmore figure itself is question 1.4.
- Record: Pass RH call 5 and open item 1 (`0237969`), applied in `3a289e4`;
  `findings/P9-verify-H.md` H-V05.

**1.11 Section 04's sort: is "Nonpublic personal information" the bucket's label?** (WA-04)
- Question, as walkthrough A put it: "Session 1 section 04: is 'Nonpublic personal
  information' the label you want for a relative's loan, an adult child's debt and an
  employer's confidence? Or should it be 'Confidential: never enters a third-party AI
  tool', with NPI as one kind?"
- Options: (a) keep the label; (b) rename the bucket "Confidential: never enters a
  third-party AI tool", with nonpublic personal information as one kind.
- Evidence: at `4476b2e` the bucket reads "Nonpublic personal information: Never
  enters a third-party AI tool", and its key files "A third party's financial
  information, learned through a power of attorney" and "An adult child's debt,
  disclosed in confidence" under it. A learner strong on regulation reads NPI as the
  Regulation S-P term and asks whether a non-customer's information is a customer's
  NPI; the page does not say. The gloss of the term is question 1.8.
- Record: `findings/P9-walk-A.md` WA-04 and question 1.

**1.12 Case 1's model readme: what may it say about real client data?** (WA-03)
- Question, as walkthrough A put it: "Case 1's model readme: may it describe real,
  pseudonymized use on a personal Pro plan? Or should it carry the sentence in your
  Session 1 notes (line 172): that a personal account is untenable for client work
  because of Reg S-P, Rule 204-2 and firm policy?"
- Options: (a) the readme as it stands; (b) the notes' sentence on the page. The walk
  proposes, with chips from FACTS `ai-policy-requirement` and `reg-sp-compliance`:
  "Real client information goes into a tool only where your firm's written policy
  allows that tool and plan. A personal plan sits outside the firm's oversight of its
  service providers (Regulation S-P) and outside its books and records (Rule 204-2).
  Pseudonymized data is still client data while the key exists.", and TOOL, PLAN
  saying that the Pro plan is for this synthetic case only.
- Evidence: the page tells the learner to "copy it as a model for your own"; the
  readme runs the workflow on claude.ai under a personal Pro plan and ends "Remove or
  pseudonymize before real use ... Before you paste anything real, check what your
  plan does with conversations." Session 0.1 says "no real client information goes
  into a consumer chat, in this course or after it. Your firm's policy decides what
  may go into any tool, before the vendor's terms do." By the walk's reading, PEDAGOGY
  1.13 asks for three things the readme does not say: firm policy first, Regulation
  S-P service-provider oversight, and pseudonymized data still client data while the
  key exists.
- Record: `findings/P9-walk-A.md` WA-03 and question 3.

**1.13 Session 1's RMD talk box: one sourced line on why 75?** (WA-12; DW-268)
- Question, as walkthrough A put it: "Session 1's RMD talk box: may it carry one
  sourced line on why 75 for a 1968 birth, reusing Session 2's T.D. 10001 record?"
- Options: (a) add it; the walk proposes "75, because she was born after 1959; 70½,
  72 and 73 are the earlier versions a model has also read.", with an H chip on the
  record Session 2 cites; (b) leave the box as it is.
- Evidence: at `4476b2e` the box (`#rmdKey`, section 03) says the age at which Meg's
  RMDs start "has one right answer" and shows only "The Cole case file has 75 for
  Meg. L"; the L chip ("illustrative construction, not a published figure") undercuts
  "one right answer", and a learner who said 73 gets no reason. The T.D. 10001 cohort
  is among the sentences of question 2.3.
- Record: `findings/P9-walk-A.md` WA-12 and question 6.

### Session 2 and Case 2

**2.1 Statement B: what is the authority for the in-plan conversion's tax point?** (DW-239)
- Question, as Pass D put it: "do IRC sections 408A(d)(3) and 402A(c)(4) state that
  an in-plan Roth conversion is taxable in the year of conversion and cannot be
  undone, or is another provision the authority? Read both sections and record the
  text."
- Options: (a) both sections say so: record their text and key B as holding; (b)
  another provision is the authority: name it; (c) leave B printed as unverified.
- Evidence: Form 8606's page, read 2026-12-08, lists "Conversions from traditional,
  SEP, or SIMPLE IRAs to Roth IRAs" and no in-plan conversion. The page prints B as
  "unverified, not shown wrong and not shown right" with the gap marker. Pass I asks
  the same (open item 1): log row B on Case 2, and in Session 2's copy, now reads
  "? open", with "[UNVERIFIED, needs source]", until the two sections are read. The
  sitting is checklist item 32.
- Record: Pass D open item 1 and tax list (`b0f2f9a`); `docs/unsourced-claims.md`;
  Pass I open item 1 (`299ae02`).

**2.2 Statement C: does a section 408A conversion fall within 35 ILCS 5/203(a)(2)(F)?** (DW-241)
- Question: whether a section 408A conversion amount falls within the subtraction,
  given that the Illinois Department of Revenue guidance has not been read.
- Options: read the guidance and record the answer, then keep or remove the caveat
  the log row carries.
- Evidence: the log row quotes (F) ("An amount equal to all amounts included in such
  total pursuant to the provisions of Sections 402(a), 402(c), 403(a), 403(b),
  406(a), 407(a), and 408 of the Internal Revenue Code"); browser read B13 confirmed
  the quoted text on ilga.gov. Pass I asks the same (open item 2): "Will you read the
  Illinois Department of Revenue guidance that applies 35 ILCS 5/203(a)(2)(F) to Roth
  conversion income, and add it as a SOURCES record, so that log row C can close?"
  Until then the log holds row C as "? open · guidance unread" on Case 2 and in
  Session 2's copy (D-326). The sitting is checklist item 32.
- Record: Pass D open item 3 (`b0f2f9a`); Pass I call 7 and open item 2 (`299ae02`).

**2.3 The tax and regulatory sentences Pass D wrote.** (DW-268)
- Question: do they stand? The age-73 cohort from T.D. 10001 ("born in 1951 through
  1958", 1959 reserved, 75 from 1 January 1960) on both pages and the pack, with the
  two B10 test cards built on it; the SECURE 2.0 section 107 quotations; two glossary
  rows that characterise law with no primary text quoted ("A statute or a regulation
  is the law itself ..."; "Required minimum distribution: the yearly withdrawals the
  law requires from pre-tax retirement accounts"); the portability and gift-tax
  triage items, which lost their dated wording.
- Pass I changed more (its list of legal, tax and regulatory sentences, items 1 to
  7): log row C and everything that reads it; Case 2's pack note ("safe to reuse for
  D"); the two §05 triage items on SECURE 2.0 section 107 and Pub. 590-B; the §05
  prose on the third and fourth failure types; B9 item 6's key feedback; and the §04
  report line on B's authority. Each is quoted there with the text it relies on.
- Record: Pass D tax list (`b0f2f9a`, extended in `d294b9a` with the B10 cards and
  the glossary rows); Pass I legal list (`299ae02`).

**2.4 Appendix terms: one device on every lesson?** (DW-293; DW-242 is met by Pass I, note of 2026-12-25)
- Question, as Pass I put it: "Session 2 and Session 3 now carry an 'Appendix terms'
  block, each row tagged with its section; Session 1 still lists its thirty appendix
  terms in section lines. Should Session 1 move to the block too?"
- Options: move Session 1's thirty terms into the block; or record the two forms as
  kept.
- Evidence: Pass D's question here was whether Session 2 needed an appendix glossary
  beside its twelve core terms. Pass I built one: nine rows under "Appendix terms" in
  the glossary card, each tagged with its section, hidden at "core only" and shown in
  the Case facts panel's Terms tab once an appendix depth is chosen (D-328). The
  heading still says "the twelve terms this session adds".
- Record: Pass I call 9 and open item 8 (`299ae02`), applied in `c1830c8`; Pass D
  call 16 and open item 8 (`d294b9a`).

**2.5 Case 2's captures e2 and e3: re-run before the term, or keep them with their note?** (DW-240)
- Question, as Pass I put it: "Can the two captures be re-run with the class API key
  on the corrected pack (1951 through 1958) before the term, or should Case 2 keep
  showing them as recorded with its note that they await a re-run?"
- Options: (a) re-run both with `scripts/recapture.mjs` and relabel them (checklist
  item 17); (b) keep them as recorded, with the note.
- Evidence: the two captures ran on the pack's earlier wording, "1951 to 1959"; the
  pack now reads "1951 through 1958", and the learner's flag task is built on the
  captures' error (DW-240).
- Record: Pass I open item 3 (`299ae02`); Pass D open item 2 (`b0f2f9a`).

**2.6 Session 2's core: 61 minutes, or one off a chip?** (DW-290)
- Question, as Pass I put it: "Session 2's core prints 61 minutes, one over
  PEDAGOGY's hour, and measures 58.1. Accept 61, or take one minute off a chip (for
  example §00 from 7 to 6, which measures 5.0)?"
- Options: (a) accept 61, recorded in `DECISIONS.md`; (b) name the chip to lower,
  and the budget table, the outline meter and the run sheet follow it.
- Evidence: Decision 1 holds every core chip at or under its `959e338` figure; Pass I
  lowered two and raised none (D-320). The verifier measured the core at 58.2 against
  the printed 61, with every chip at or above its measure (`findings/P9-verify-I.md`,
  check 2).
- Record: Pass I call 1 and open item 5 (`299ae02`).

**2.7 Case 2's product and model names without chips (C2-14)?** (DW-291)
- Question, as Pass I put it: "Case 2's footer note says the email was captured
  'through the Claude Code command line', and the tier paragraph names Haiku 5.5 and
  Opus 5.5 with no chip of their own. Accept as is (the tier table carries the
  chips), or chip the product names?"
- Options: accept as is; or chip "Claude Code" and the model names to their records.
- Record: Pass I open item 6 (`299ae02`); P1 C2-14.

### Session 3 and Case 3

**3.1 Is an AI note-taker's transcript or summary a required record for an adviser?** (DW-246)
- Question, as Pass E put it: "does SEC Rule 204-2 under the Advisers Act (17 CFR
  275.204-2), or any SEC staff statement, say whether an AI note-taker's transcript
  or summary of a client meeting is a record a registered investment adviser must
  keep, and for how long?"
- Options: read the rule and any staff statement and record the answer, and the
  sentence is rewritten to it; or the sentence stays as an open point with its marker.
- Evidence: the page says the rule "was not read for this page [UNVERIFIED, needs
  source]"; browser read A22 quoted only 204-2(a)(17). Pass J asks the same (open
  item 2): C9 prints this side as "[UNVERIFIED, needs source]" and tells the learner
  to treat it as undecided. The read is in checklist item 34.
- Record: Pass E open item 1 (`b2e419b`); Pass J open item 2 (`f65c0c9`).

**3.2 FINRA's position in C9: "open question", and the reading of Notice 26-14?** (DW-247)
- Question, as Pass E put it: "is it still true on the teaching date that FINRA has
  published nothing answering Notices 25-07 and 26-14 (index read through Notice
  26-25, 30 November 2026), and do you accept 'open question' as the
  characterisation?"
- Pass J, which rewrote C9's lede, question 1 and its options on the recorded texts,
  adds: "Do you accept the lesson's reading that Notice 26-14's 'communications that
  are primarily factual in nature and automatically generated without human
  intervention' would cover an AI meeting summary? If not, C9 quotes 26-14 without
  the reading."
- Options: accept the wording and the reading, with the week-before check
  (checklist item 20); or give the wording you want, and if the reading is not
  accepted C9 quotes 26-14 without it.
- Record: Pass E open item 2 (`b2e419b`); Pass J open item 3 (`f65c0c9`), the lede
  rewritten in `65a5247`.

**3.3 Does the three-sources requirement move to the course site?** (DW-249)
- Question: "Three cited sources minimum, at least one scholarly" sits on a card
  labelled "Assignment" on a served page. The coordinator's standing rule 7 has the
  fix pass reword it to describe the work with no requirement. Do you want the
  requirement stated on the course site instead?
- Options: state it in the syllabus and the course site (an off-site task); or drop
  it as a requirement.
- Evidence: CLAUDE.md bars requirement and submission language on served pages;
  cohesion C-12.
- Record: Pass E call 20 and open item 5 (`b2e419b`); `agent-brief-P8.md` standing
  rule 7.

**3.4 The readings card's "watch before class" and "tentative".** (DW-250)
- Question: change the readings source for every lesson, or leave it? Pass J asks it
  again for the card Session 3 prints: "The READINGS fence prints '(watch before
  class)' on the Session 4 video card and the card is still 'tentative' in
  `docs/next-term/readings.json`: is that wording acceptable on a served page, and is
  the card assigned?"
- Options: reword the line in `docs/next-term/readings.json` and regenerate; or
  leave it. The status half is checklist item 10.
- Record: Pass E open item 6 (`b2e419b`); P1 F31, F45; Pass H open item 11 for
  Session 1's "(watch before class; optional)" (`dbcbbe3`); Pass J open item 5
  (`f65c0c9`).

**3.5 Build the FINRA Notice 24-10 item in C8?** (DW-251)
- Question: build it in place of the fourth quiz item?
- Options: yes, with a source record for the notice and your read of it; or no.
- Record: Pass E call 14 and open item 8 (`b2e419b`).

**3.6 Mark "benefit at 62 / benefit at 67" as a fifth confusable pair in C1?** (DW-253)
- Options: mark it; or leave it unmarked.
- Record: Pass E call 9 and open item 11 (`b2e419b`).

**3.7 The legal sentences Pass E wrote, and three it could not verify.** (DW-269)
- Question: do the changed sentences stand (C8's federal consent from 18 U.S.C.
  2511(2)(d); C8's state consent, California Penal Code 632(a) and (c) only; C9's
  Regulation S-P customer notice and 72 hours in the rule's words), and what happens
  to the three unverified ones?
- The three: "The same regulation requires the privacy notice"; the Rule 206(4)-7 and
  examination-priorities sentence; the tax sentences inside corpus documents D3, D4,
  D7 and D8.
- Options, as the Phase 7 review puts them: "Instructor reads the two primary texts
  and records them, or the sentences go" (S3-P7-07); the corpus sentences are case
  text in `CASE.md` Part O.
- Pass J asks again for the first two (open item 1): "Will you read the Regulation S-P
  text on the privacy notice and Advisers Act Rule 206(4)-7 and record the sentences
  C9 relies on in SOURCES.md, or should C9's two sentences ('The same regulation
  requires the privacy notice, which Session 4 covers.' and the clause naming 'the
  compliance policies that Advisers Act Rule 206(4)-7 requires') be cut?" The read is
  in checklist item 34.
- Pass J changed thirteen more (its list of legal, tax and regulatory sentences): in
  C9, the 72-hour sentence in FACTS `reg-sp-compliance`'s words, the 30-day notice
  with its condition, the Attorney General's delay, FINRA's two notices in their own
  words, question 1 narrowed and re-dated, the sentence on FINRA's 2027 oversight
  report and the retention card; the glossary's incident response program; in C8, the
  federal and the California consent sentences; and three lines of the instructor
  notes. Each is quoted there with the text it relies on.
- Record: Pass E legal list (`b2e419b`); `findings/P7-session-3.md` S3-P7-07; Pass J
  legal list and open item 1 (`f65c0c9`).

**3.8 Four Session 3 footer dates: re-read at a terminal?** (DW-294)
- Question, as Pass J put it: "Four Session 3 footer entries read 'Retrieved 2026,
  October 11' (Anthropic Context windows, Models overview and Model deprecations; the
  SEC Regulation S-P compliance guide), and the Model deprecations entry is dated 23
  November 2026, after its retrieval. Will you re-read them and set their dates at a
  terminal?"
- Options: yes, and the records' dates are set and the footers regenerated; or not
  before the term, and the four stay as printed.
- Evidence: Pass J marks the dates a human-only field (P1 F06).
- Record: Pass J open item 7 (`f65c0c9`).

**3.9 Session 3's figure labels: a 12 px floor, or the present size?** (DW-295)
- Question, as Pass J put it: "Session 3's figure labels are 9 to 10 px at their
  smallest on a phone (inside marked scroll boxes) and 10.8 to 13.2 px at 1280; the
  finding asks for 12 px. Should the six figures be re-drawn to a 12 px floor (and the
  design system's 11 px chart label raised in the Meridian restyle), or is the present
  size accepted?"
- Options: (a) the six figures' labels re-drawn at 12 px, or a text list beside each,
  decided with the design system's chart label size; (b) the present size accepted.
- Evidence: the smallest labels at 390 px are cube 9, map 9.8, Tuesday test 9,
  workflow 9.8, funnel 9 and six documents 10 px; the STYLE fence's `.chartlab` is 11
  px (D-349).
- Record: Pass J open item 8 and proposed row (`f65c0c9`); `findings/P7-session-3.md`
  S3-P7-18; P1 F08.

**3.10 Canvas Post 2: which Fable model did you quote in Session 1?** (DW-296)
- Question, as Pass J put it: "In Session 1, did you quote Fable 5.1 ($10 / $50) or
  Fable 5.2 ($8 / $40, as Session 1's page now prints)? Post 2 item 1 quotes Fable
  5.1, 'two and a half times Opus 5.5 per token'; if you quoted 5.2, should the line
  become Fable 5.2 $8 / $40, twice Opus 5.5, with the cache read 'a fortieth on Fable
  5.2' (FACTS `claude-api-price-fable-5-2`, `claude-cache-and-batch-pricing`)?"
- Options: Fable 5.1, and the post stands; or Fable 5.2, and items 1 and 2 move to it.
- Evidence: both FACTS records are current, and the post is sent only for values said
  differently in the room, so Pass J kept Fable 5.1 (D-354). Checklist item 35.
- Record: Pass J call 22 and open item 9 (`f65c0c9`).

**3.11 C8's confidentiality bullet: sign or strike?** (DW-297)
- Question, as Pass J put it: "Will you read the CFP Board Standard on confidentiality
  and privacy and sign or strike the C8 confidentiality bullet? It is still unread,
  and the brief names it from memory."
- Options: sign the bullet after the read; or strike it.
- Evidence: `instructor-notes/session-3-verify-brief.md` item 2 names CFP Board
  Standard A.9, Confidentiality and Privacy, "from memory" (DW-297). The read is in
  checklist item 34.
- Record: Pass J open item 10 (`f65c0c9`).

Tasks, not questions. Pass J also asks for the `sOff` example outputs and the Case 3
drafts to be re-run on the prepared copy at the week-before check (open item 4;
DW-248, checklist item 17), and for the Session 3 teaching aid's `.htm` and PDF and
`session-3-notetaker-pipeline.htm` to be re-exported before Session 3 (open item 6,
S3-P7-30; DW-244, checklist item 21). Until they are, the before-session list says to
print the teaching aid's `.md` (D-353).

### Session 4 and Case 4

**4.1 Key (a): is the `s1` guess keyed at 0?** (DW-254)
- Question, as Pass F put it: "do you accept '0 of these six texts' as the key to the
  `s1` guess, given that cards 5 and 6 are written about AI but are not the SEC or
  FINRA?"
- Options: yes; or no, and the guess becomes lock-then-compare with no score.
- Evidence: the Phase 7 review finds "0" holds only on the page's exact question ("In
  how many is the SEC or FINRA setting a new requirement for AI?"), and the shorthand
  "0 of six texts set a new AI requirement" in the hand-back and the teaching aid
  false as written (S4-P7-09). Pass K asks the same (open item 1), "given that cards 5
  and 6 set requirements but are not the SEC or FINRA".
- Record: Pass F call 2 and open item 1 (`64dd94b`); Pass K open item 1 (`cd09ab6`).

**4.2 Key (b): does Colorado SB 26-189 reach an adviser's use of a general-purpose model?** (DW-255)
- Question, as Pass F put it: "does Colorado SB 26-189 reach a registered investment
  adviser who uses a general-purpose model to prepare advice, so that card 5 belongs
  in the sorter?"
- Options: yes, card 5 stays; or you cannot say, card 5 is dropped and the count
  becomes 0 of five.
- Evidence: the card is keyed to lane 2 on the effective-date sentence only ("this
  act takes effect January 1, 2027"; "This act applies to consequential decisions
  made on or after January 1, 2027", FACTS `colorado-sb26-189`). Pass K asks the same
  (open item 2).
- Record: Pass F call 3 and open item 2 (`64dd94b`); Pass K open item 2 (`cd09ab6`).

**4.3 Key (c): when do the firm's 30 days start in `sRSP`?** (DW-256)
- Question, as Pass F put it: "under 'has occurred or is reasonably likely to have
  occurred', do the firm's 30 days in the `sRSP` incident start at event 1 (Day 0,
  the open folder, notice by Day 30) or event 2 (Day 3, the log read, notice by Day
  33)?"
- Options: event 1; event 2. Either way the section is then keyed and Poll 3 scored.
- Evidence: the Phase 7 review notes the section treats event 2 as the standard in
  effect, and that if the answer is event 1 the comparison bar and the "after Day 33"
  wording must move (S4-P7-15). Pass K asks the same (open item 3) and left the
  section lock-then-compare, marking no event right or wrong: "When decided, the
  section is keyed, its comparison bar moves if the answer is event 1, and Poll 3 is
  scored."
- Record: Pass F call 4 and open item 3 (`64dd94b`); Pass K open item 3 (`cd09ab6`).

**4.4 Case 4's captures: what ran a0, and what does the page say until the re-run?** (DW-257)
- Question: what model ran capture a0, and when? And, as walkthrough C put it: "Until
  DW-257's re-capture, may Case 4 carry a dated note beside the legend that names the
  three superseded lines? The captures stay untouched."
- Options for a0: give the model and date, and the label is set; or a0 is re-run at
  the next capture (checklist item 17). Options for the note: (a) the walk's note,
  beside the legend and with the page's interim note, regenerated into Session 4's
  copy and removed when DW-257 closes: "Three lines below were right when captured
  and are not now: personal-plan training is opt-out (on unless turned off); the
  personal plans are Max and Ultra; the 72 hours are what the firm's policies must
  secure from the vendor."; (b) no note until the re-run.
- Evidence: Pass K asks for Pack B, Pack C and Document 4C to be re-run "so the plan
  names, the training default and the 72 hours (as what the firm's policies secure)
  match the corrected text, then the check log; capture a0 names no model and no
  date" (open item 7). Walkthrough C found the legend saying "None of the three model
  texts below needed one" and the check log "14 statements, none flagged" while three
  of the documents' claims contradict what the same page teaches; the page's only
  interim note covers "de-identified" alone (WC-03). The same legend, Document 4C and
  log are in Session 4's copy, inside the §01 reveal.
- Record: Pass F open item 4 (`64dd94b`); P1 C4-04; Pass K open item 7 (`cd09ab6`);
  `findings/P9-walk-C.md` WC-03 and question 5.

**4.5 Is the Case 4 note meant to be dated after the Case 3 review?** (DW-260)
- Question: Case 4 now says "their next review is ahead", but two of the three
  confidences in its note were first told at the review Case 3 shows.
- Options: date the note after the Case 3 review and reword; or keep it as written.
- Record: Pass F open item 12 (`64dd94b`); P1 C4-03.

**4.6 How long does the current Copilot app keep a conversation?** (DW-258)
- Question, as Pass F put it: "Microsoft Copilot, current consumer app: how long is a
  conversation kept by default?"
- Options: read Microsoft's page for the current app and record the period in FACTS;
  or keep the sentence as an absence on the pages read, with the date of the read.
- Evidence: browser read A18 found no period on the new app's pages; "By default, we
  store conversation activity for 18 months" is on the older app's FAQ only. Pass K
  asks the same (open item 5).
- Record: Pass F call 12 and open item 7 (`64dd94b`); Pass K open item 5 (`cd09ab6`).

**4.7 The legal sentences Pass F wrote, and four it could not verify.** (DW-270)
- Question: do the changed sentences stand? Regulation S-P's customer notice and 72
  hours in the rule's words (17 CFR 248.30(a)(4)(iii) and (a)(5)(i)); the
  service-provider sentences; the `s1` cards in the texts' own words; Daly's speech
  quoted; the NPI definition; `s7`'s FINRA 2027 activity-records sentence and the
  SEC's 2019 duty of care, with the step to keeping the quoted source labelled the
  lesson's inference; `s5`'s prompt-injection sentence.
- Not asked: Case 4's Illinois chip, which Pass F lowered to M (D-251). Browser read
  B31 read 815 ILCS 530/10(a) and (e)(2) on ilga.gov on 2026-12-08 and found both
  verbatim ("Record H confirmed"); after Pass K merges, the integrator restores
  `src-il-pipa` to H with B31's retrieval note and moves the chip with it (DW-245).
- The four still unverified: the two negatives (no SEC notice; no 24-hour clock for a
  chief compliance officer), which rest on absence in the text; the five-year and
  three-year retention sentence under Rule 204-2, FINRA Rule 4511 and Rule 17a-4 in
  `s7`; the Rule 206(4)-7 sentence in `s9`; the Marketing Rule attribution of the two
  AI-washing settlements.
- Options for each unverified sentence: sourced, or cut. Browser read A22 holds the
  current eCFR text of 206(4)-7; P5 batch 2 read Rule 4511 and 17 CFR 240.17a-4.
- Pass K changed more (its list "for instructor review"): every 72-hour quotation on
  both pages, now what the firm's policies must secure; the section 02 hint; the
  feedback of cards 1 and 3; the lane 1 reveal; card 5, which now opens with the
  Colorado clause's first words; `s9`'s policy clause 4; the `s0` zoom line; D2's
  personal-plan line; and, on Case 4, the vendor clock's bar labels, lane 2 of the
  basis sort and row 3 of 2b. Each is quoted there with the text it relies on. Its
  list of sentences still to verify has three of the four above (not the Marketing Rule attribution) and adds the Illinois sentence on Case 4.
- Record: Pass F legal list (`64dd94b`); Pass K legal list (`cd09ab6`).

**4.8 Session 4's Live API note: may the next fence edit say §02?** (DW-230)
- Question, as Pass K put it: "The Live API box (`LMBOX-S4`, a live-console fence):
  its note says 'the clean Prompt D from §03'; Prompt D is now in section 02. May the
  next fence edit, with its version bumped, change it?"
- Options: yes; or no, and the note stays as it is.
- Evidence: Pass K did not edit the fence, since live-console fences were outside the
  pass; the code comment outside it now says §02 (D-368). DW-230 holds the other
  wording in the console fences that no pass could change.
- Record: Pass K call 11 and open item 6 (`cd09ab6`).

**4.9 Session 4's discussion: a figure for a reader alone?**
- Question, as walkthrough C put it: "The discussion's 15 minutes are the room's;
  alone it takes about 5 to 7. Should the page print a figure for a reader alone, as
  Session 5 does (DW-262)?"
- Options: print a second figure for a reader alone; or keep the room's figure only.
- Evidence: working alone, the walk took about 5 of the discussion's 15 minutes.
  Session 5's page states 12 minutes for a reader working alone and its run sheet
  keeps 15 for the room; which to keep there is question 5.3.
- Record: `findings/P9-walk-C.md`, "Minutes as a learner" and question 6.

Tasks, not questions. Pass K asks for `session-4-rule-key.pdf`,
`session-4-teaching-aid.pdf` and both `.htm` files to be re-exported from the
rewritten text before printing (open item 8; DW-244, checklist item 21).

### Session 5 and Case 5

**5.1 Re-chip the Session 5 core, or cut the bridge?** (DW-261)
- Question, as Pass G put it: `s0` measures 6.7 minutes against a 5-minute chip and
  `sE5` 16.4 against 15, with `sCase` at 5.8 against 10: "Move a minute or two of
  chip from sCase to s0, or cut the bridge to three items?"
- Options: (a) re-chip as the Phase 7 review proposes, `s0` 7, `sCase` 7, `s1` 4,
  `s5` 6, `s7` 5, `sE5` 16, still 45 (it also finds `s5` at 6.1 against 5); (b) cut
  the bridge to three items; (c) leave the chips.
- Record: Pass G call 3 and open item 3 (`cee49d9`); `findings/P7-session-5.md`
  P7-S5-08.

**5.2 The Session 5 bridge's minutes and reach.** (DW-265)
- Question: the bridge is four items in 4 minutes, one from each of Sessions 1 to 4;
  PEDAGOGY section 4 says 7 minutes and section 3.4 says two sessions back. Which
  gives?
- Options: (a) amend PEDAGOGY for the closing session; (b) rebuild the bridge to the
  rows. The Phase 7 review: at 7 minutes `s0` measures about 9.7 "and the core cannot
  stay at 45 without a cut elsewhere".
- Record: Pass G call 1 and open item 2 (`cee49d9`); D-262.

**5.3 The discussion: 12 minutes or 15?** (DW-262)
- Question, as Pass G put it: "The run sheet keeps a 15-minute discussion; the page
  states 12 for a reader working alone. One figure or two?"
- Evidence: the Phase 7 review measures about 14.6 with the case text that opens after
  the first vote, under PEDAGOGY section 4's 15 to 20.
- Record: Pass G call 2 and open item 4 (`cee49d9`).

**5.4 One objective for Session 5.** (P7-S5-06)
- Question: the printed objective ends "what change you can defend, and which written
  test will notice when the model under it changes"; the four-verbs bullet, the
  spoken objective and the teaching aid end "say what no tool can do" or "say what
  stays yours". Which one?
- Options: the printed one, which the core was rebuilt around (the gate and the
  scorecard); or the spoken one, and the printed line follows.
- Record: `findings/P7-session-5.md` P7-S5-06 ("Let the instructor choose").

**5.5 Should `s0`'s "Part 2" panel open by default?**
- Question: the closed panel holds how the final talk runs, in the session where the
  talk happens.
- Options: open it; or keep it closed as reference.
- Record: `findings/P7-session-5.md`, minutes notes ("One judgment remains for the
  instructor").

**5.6 Add a record for ChatGPT's client-linked assistant?** (DW-263)
- Question: E10 names one vendor's client-linked assistant because the second has no
  record. Add it?
- Evidence: browser read A03 read OpenAI's pages on Finances in ChatGPT and Tax
  Checkup and proposes the FACTS record.
- Record: Pass G call 15 and open item 5 (`cee49d9`).

**5.7 E7's third slot ("done"): build it, or drop it from the design?** (DW-264)
- Record: Pass G call 15 and open item 9 (`cee49d9`).

### Across the course and the hub

**6.1 Raise these source records from M to H, with every chip?** (DW-245)
- Records: `src-secure2-107` (Pass D: "P5 says H is earned"); `src-gemini-privacy`,
  `src-gemini-workspace`, `src-openai-data`, `src-claude-privacy-training` (Pass F;
  Pass B asked for the last one's confidence review); `src-metr-2025`,
  `src-cfp-psychology`, `src-kitces-aisearch` and the T3 survey record (Pass G; the
  t3 chips already say H with `data-fact`).
- Options: yes or no per record; on yes, the letter and the chips on every page move
  in one commit.
- Record: Pass D call 12 and open item 10; Pass F call 14 and open item 8; Pass G
  calls 13 and 15 and open item 6.

**6.2 One left-hand top-bar label on every lesson?** (DW-292; cohesion E-07)
- Question: the six lessons use four top-bar forms; the cohesion read proposes one
  left label, "BUS ADM X433.4 · Session N", linked to the hub, and one override label.
  Decision 2 (D-261) settled the override label: Shift+U one-way, labelled in the top
  bar, in Pass G's wording (standing rule 2). The left-hand label is still open: at
  `4476b2e` Session 0.1 prints "Start here · setup and click-along", Session 1
  "Session 1 · Cole household", Session 2 "BUS ADM X433.4 · Session 2", and Sessions 3
  to 5 the generated outline bar. Pass I asks it from Session 2's side (open item 7):
  "Session 2's top-bar label reads 'BUS ADM X433.4 · Session 2' and is not a link;
  the hub link is in the footer (P6 D1). Is the footer link enough, or should the
  top-bar label link to the hub on every lesson?"
- Options: confirm the one left label; or keep the per-page forms.
- Record: `findings/P7-cohesion.md` E-07 ("Instructor to confirm (P6 spec D1)");
  `designs/P6-hub-and-shared.md` D1 and F4. Pass S left Part D to the page passes,
  and its open item 13 counts "top-bar label, one form" among the spec items Decision
  2 and standing rule 2 decided, which holds for the override label only; Pass H left
  E-07 for the instructor (`findings/P9-verify-H.md`); Pass I open item 7
  (`299ae02`).

**6.3 The two PEDAGOGY amendments.** (DW-266) Part 2.

**6.4 Which base measures the room left in the 24% bracket?** (DW-279)
- Question, as Pass S put it: "Is the room left in the 24% bracket for a 2026
  conversion measured from the Coles' taxable income ($240,870, leaving $162,680, as
  `CASE.md` prints) or from their ordinary income ($236,770, leaving $166,780, the
  base `CASE.md` §E.3 uses to place them in the bracket)? The difference is the $4,100
  of qualified dividends."
- Options: (a) taxable income, and the printed $162,680 stands; (b) ordinary income,
  and `CASE.md` §E.3 and the generated Facts tab on all twelve pages move to $166,780.
- Evidence: `CASE.md` §E.3: "24% on the next $25,370 of ordinary income ($6,089); 15%
  on $4,100 of qualified dividends ($615). Marginal rate **24%**; the 24% bracket has
  $162,680 of room above them"; Part M: "the 24% bracket starts at $211,400 and
  $236,770 of ordinary income lands $25,370 inside it". It is a tax characterisation,
  so Pass S changed no figure.
- Record: Pass S open item 1 and proposed row 3 (`f160635`); P1 hub finding H-09.

**6.5 The household map's three lines to the bottom row: keep or delete?** (DW-281)
- Question, as Pass S put it: "On the household map, three lines run from Meg's Roth
  IRA, David's rollover IRA and the house down to the row of Emma, Ryan and Ruth. The
  legend now says 'Lines do not show who inherits.' Keep the three lines, or delete
  them?"
- Options: keep them, under the present legend; or delete them in `CASE.md` Part L
  (`M135 226 L135 330`, `M585 288 L585 330`, `M360 288 L360 330`) and regenerate the
  CASE fence on all twelve pages.
- Evidence: the spec's legend, "Lines group the accounts by owner; who each account
  passes to is written in its box", misdescribed these three lines, so Pass S wrote
  the present one; each box already names who the account passes to (D-308).
- Record: Pass S call 5, open item 2 and proposed row 5 (`f160635`).

**6.6 PEDAGOGY 1.8(b): one live-console host, or two?** (DW-280)
- Question, as Pass S put it: "PEDAGOGY 1.8(b) ratifies one live-console host,
  `generativelanguage.googleapis.com`; README, MAINTAINING and Sessions 1 and 4 also
  send to `api.anthropic.com` with a Claude key. Amend 1.8(b) to name both hosts, or
  take the Claude key path out of the two consoles?"
- Options: (a) amend 1.8(b) to name both hosts, in the form Part 2 follows; (b) take
  the Claude key path out of the two consoles (the `LM` fences, byte-paired between
  Sessions 1 and 4) and out of README and MAINTAINING.
- Evidence: PEDAGOGY 1.8: "Two ratified exceptions, and no others", of which "(b) the
  optional live-model console (`generativelanguage.googleapis.com`), runtime only,
  only in the sessions MAINTAINING.md names, only after a reader pastes their own
  key". MAINTAINING's table of hosts lists `api.anthropic.com` for Sessions 1 and 4,
  "Runtime only, and only after a reader pastes their own Claude API key".
- Record: Pass S open item 3 and proposed row 4 (`f160635`);
  `designs/P6-hub-and-shared.md` F4.

**6.7 Does the per-section commit floor reach the hub?** (DW-282)
- Question, as Pass S put it: "The hub is an index and carries no commit-then-reveal
  task (P6 spec C9). Confirm that the per-section commit floor (D-160) applies to
  lessons and case pages and not to the hub?"
- Options: confirm, and the confirmation is recorded in `DECISIONS.md`; or ask for a
  hub task.
- Evidence: the first review of the hub: "The hub is an index page, so the per-section
  floor in PEDAGOGY §4 may not be meant to apply; that is a call for the instructor."
  D-160 sets the floor "in every section". Pass S left the hub an index (D-319): every
  page it lists carries the floor, and a hub task would repeat a lesson's opener.
- Record: Pass S open item 4 (`f160635`); `findings/P1-hub.md`.

**6.8 The hub's Case facts button from 481 to 1099 px: the band at every width under 1100?** (DW-302)
- Question, as Pass RS put it, with its verifier's figures (RS-V01): "On a phone the
  hub's Case facts button now sits in a band of page colour across the top, and no
  text passes under it. From 481 to 1099 px wide (a phone held sideways, a tablet, a
  narrow laptop window) it still floats at the top right. While the page scrolls,
  text passes under it at about one scroll position in seven (22 of 155 at 1024 px,
  26 of 170 on a phone held sideways), one in five at 600 to 667 px, and about two in
  three just above phone width (104 of 162 at 481 px). From 1100 px it never does.
  Should the band reach every width under 1100 px, or should the button keep floating
  at those widths?"
- Options: (a) the band under 1100 px, one media query (`max-width:1099px` in place
  of 480), then a re-measure; (b) the button keeps floating from 481 to 1099 px.
- Evidence: under 480 px the button sits in the band since Pass RS, with text under it
  at 0 of 189 scroll positions at 390 x 844 (D-376); between 481 and 1099 px it
  floats at 85 x 25; at load it covers nothing, it hides while the panel is open, and
  it does not print (DW-302). At every width the page's top padding puts the eyebrow
  below a 52 px strip at load.
- Record: Pass RS judgment call 4, open item 1 and proposed row 1 (`482ac2c`);
  `findings/P9-verify-RS.md` RS-V01.

**6.9 Where should a case page's link land in its session?**
- Question, as walkthrough C put it: "Every case page's button and header link go to
  the session's `#sCase`, past the session's core retrieval bridge. Does PEDAGOGY
  3.12's 'Each session begins on its case opener' mean the case page should skip the
  bridge? 3.4 says a skipped callback is worth nothing. Or should the links land at
  the top of the session?"
- Options: (a) the links stay on `#sCase`; (b) they land at the top of the session,
  and each case page's "The lesson opens on these same ..." line names the bridge
  first, for example on Case 4: "The lesson opens with four questions on Session 3,
  then these same three questions, and then teaches the method...".
- (Note of 2026-12-25: Case 1 already named the four recall questions first and Case 5 worded it its own way, so three pages needed the edit, not five. All links now open the top of the session.)
- Evidence: all five case pages link to `#sCase`, and each says "The lesson opens on
  these same ..." (WC-01, at `8832580`). A learner who follows Case 4's button lands
  below Session 4's bridge and four-stop frame, and nothing on screen says they were
  skipped; Session 3's hand-off promises "It opens with four questions on this
  session, then Case 4". PEDAGOGY 3.4: "A designed callback that is skipped is worth
  nothing; it belongs in core, not appendix."
- Record: `findings/P9-walk-C.md` WC-01 and question 1.

**6.10 Should each closing pointer send the learner to the next case page first?**
- Question, as walkthrough C put it: "Closing pointers name the next session, not the
  next case page, though the hub says 'Case N · Open before Session N'. A learner who
  follows page links skips the case page. Should each closing pointer send the
  learner to the case page first?"
- Options: each closing pointer names and links the next case page first; or the
  pointers stay as they are, and the hub carries the order.
- Evidence: Session 3 never points at the Case 4 page the hub says to open first, and
  Session 4's pointer names Session 5 and not the Case 5 page (walkthrough C,
  "Continuity").
- Record: `findings/P9-walk-C.md`, "Continuity" and question 2.

**6.11 How far back do the bridges of Sessions 3 and 4 reach?**
- Question, as walkthrough C put it: "Session 4's bridge reaches back one session
  (four items on Session 3). PEDAGOGY 3.4 says Sessions 3 onward reach back two;
  D-283 says 'that session's core'. Which governs Session 4?"
- Options: D-283, so each bridge rests on the previous session's core; or PEDAGOGY
  3.4, so the bridges of Sessions 3 and 4 reach back two sessions.
- Evidence: PEDAGOGY 3.4: "Session 2 reaches back one session across the 14-day gap;
  Sessions 3 onward reach back two." Session 3's bridge is also four items on the
  session before it, Session 2's core (Pass J), as Session 4's are on Session 3's
  (Pass K call 10). Session 5's reach is question 5.2.
- Record: `findings/P9-walk-C.md`, "Continuity" and question 3; D-283.

**6.12 A session's opener for a learner who did its case page first?**
- Question, as the two walkthroughs put it. Walkthrough A: "The repeated commitment
  (Case 1 section 2 and Session 1 section 01): may Session 1 add an 'answer again
  from memory, or show the key' line for learners who did Case 1 first?" Walkthrough
  C: "For a learner who did Case 4 first, Session 4's opener is a repeat. Should the
  session say so (as retrieval) and keep the prediction framing for those who come
  straight in?"
- Options: (a) one line on each such opener, for example "Did this on the Case 1
  page? Answer again from memory and compare, or use Show the key." (WA-18) and "Done
  Case 4 already? Answer from memory; the reveal adds the rule's words." (WC-05),
  with Session 4's after-lock line changed to "If you have not opened the Case 4 page
  yet, it shows how this file was built."; (b) the openers stay as they are.
- Evidence: the hub, README and Session 0.1 section 11 send the learner to Case 1
  before Session 1, and Session 1 section 01 then repeats the same commitment; Case 1
  warns "the lesson asks again". Walkthrough A calls this by design under section 5.6
  (v2.1), with the friction falling on the learner alone (WA-18). On Session 4 the
  learner locks the same three answers again under "Lock before the finished file
  opens · guessing wrong is the design", and the after-lock line sends them back to
  the page they came from: "Open the Case 4 page and compare its finished file, its
  vendor paragraph and its timeline with these three answers" (WC-05).
- Record: `findings/P9-walk-A.md` WA-18 and question 5; `findings/P9-walk-C.md` WC-05
  and question 4.

## Part 2. Proposed PEDAGOGY amendments (drafted, not applied)

`PEDAGOGY.md` section 0: "When I change a parameter: update the §4 table, append a
dated entry to §13, bump the version." Both drafts follow that form. The current text
is quoted from version 2.1.

### A. The break and allocation rows

Current, section 4:

```
| Mid-session break | 10 min, posted as a clock time | Break spent on 1:1 tech support in S2; protect it |
| Allocated instructional minutes | 150 | 15 break, 15 reserve for transition, failure, overrun |
```

What was decided: "Break: 10 minutes on every page and every note" (Instructor
answers, item 1; D-282). The correction to the allocation row's rationale was to be
proposed at handback.

Why the rows need it: the two rows disagree (10 against 15). The pages' generated
budget tables printed 15 while the Session 2 notes said 10 (Pass D, "Break length");
Pass E asked which (open item 4); Pass F moved Session 4's notes to 15 to match the
table (call 15); the Phase 7 review found Session 5 at 15 against the answer
(P7-S5-05). Pass H then set the generator's break row to 10 (`8b03e1f`); the budget
tables on Sessions 2 to 5 now print "Break ... 10" and "Reserve ... Transitions and
overrun, inside the 180-minute block ... 15", and the generator's map template (on no
page today) gives "Break, plus transition and overrun reserve" as 25 and the block as
180. The block is fixed at 180 minutes and the allocated minutes at 150, so a 10-minute
break leaves 20 for the reserve, and 10 plus 15 leaves 5 minutes unassigned.

Draft A1, the reserve takes the 5 minutes (the Phase 7 review's first suggestion,
"Give the 5 minutes to the reserve (20)", P7-S5-05):

```
| Mid-session break | 10 min, posted as a clock time | Break spent on 1:1 tech support in S2; protect it |
| Allocated instructional minutes | 150 | 10 break, 20 reserve for transition, failure, overrun (v2.2) |
```

Draft A2, the reserve stays at 15 and the 5 minutes are named:

```
| Allocated instructional minutes | 150 | 10 break, 15 reserve for transition, failure, overrun, 5 unassigned (v2.2) |
```

Section 13.1 entry, either draft:

```
| <date adopted> | **Break 10 minutes on every page and every note; the allocation row's rationale agrees** (§4) | Section 4 carried 10 in the break row and 15 in the allocation row, and the pages printed 15 against notes that said 10; instructor answer of 2026-12-10 |
```

What follows in the repository if adopted: the reserve row and the map line in
`scripts/build-appendix.mjs` (15 and 25 now) are set to the adopted figures and the
budget tables regenerated on Sessions 2 to 5. Only the reserve figures wait on the
draft. The break does not: answer 1 already requires "10 minutes on every page and
every note" (D-282), and since `8b03e1f` the minutes table on every session page
prints 10. The run sheets and teaching aids that still print or budget 15 move to 10
now, in the passes that hold them (J, K and L). At `4476b2e` they are
`instructor-notes/session-3.md` and `session-3-teaching-aid.md`, which say the page
budgets 15 and ask you to choose; `session-4.md`, whose "the page's minutes table adds
a 15-minute break" has been false since `8b03e1f`; `session-4-teaching-aid.md`;
`session-4-rule-key.md` (line 17; Pass K moved it to 10 in `2c981c4`);
`session-5.md`; and `session-5-teaching-aid.md` (verifier residuals P9-D-08 and
RD-01). At `0fdd345` the Session 3 and Session 4 notes print 10 (Passes J and K);
Session 5's are Pass L's, still running.

### B. The interaction band

Current, section 4:

```
| Distinct student-completed interactions | 13 to 15 per session file; **at least 6 in core (v2.0)** | Count includes core and appendix; core floor added so a core-only run still produces |
| Minimum per section | 1 | No section at zero |
```

What was decided: "keep one commit-then-reveal task per section. Do not merge or
remove tasks to reach PEDAGOGY section 4's 13 to 15 band; the coordinator proposes the
band amendment at handback" (Instructor answers, item 3; D-284).

Why the row needs it: with a task in every section, core and appendix, the lessons
hold 14 to 22 (Pass D, 22, open item 7; Pass E, open item 7; Pass F, 18, open item
11; Pass G, 17, call 19). MAINTAINING already records the skill validator's band line
(V6) as red by design on every lesson.

Draft B1, the band gives way to the per-section rule (no upper bound):

```
| Distinct student-completed interactions | One commit-then-reveal task in every section, core and appendix; **at least 6 in core (v2.0)**; no upper band (v2.2) | Count includes core and appendix. The 13 to 15 band assumed a 150-minute flat page; with a task in every section the 2027 lessons hold 14 to 22 |
| Minimum per section | 1 | No section at zero |
```

Draft B2, a floor kept and the cap dropped:

```
| Distinct student-completed interactions | At least 13 per session file; **at least 6 in core (v2.0)**; at least one in every section (v2.2) | Count includes core and appendix; the 15 cap dropped when every section gained a task |
```

Section 13.1 entry, either draft (it amends the 2026-08 parity entry, which stays):

```
| <date adopted> | **One commit-then-reveal task in every section; the 13 to 15 band dropped** (§4). Amends the 2026-08 interaction parity target (amended 2026-10-11) | Instructor answer of 2026-12-10: no task merged or removed to reach the band; the lessons hold 14 to 22 |
```

Section 15 item 4 (interaction count as the parity metric) is untouched by either
draft.

### Version line and changelog

Version line: "Version 2.2 · <date adopted>", with the author as in 2.1. Section 14
row:

```
| 2.2 | <date adopted> | §4: the break and allocation rows agree on a 10-minute break (reserve as adopted); the interaction band gives way to one task per section with the core floor of 6. Two §13.1 entries. No section renumbered. |
```

A third amendment may follow question 5.2 (the Session 5 bridge's minutes and reach);
it is not drafted here because the instructor has not chosen between amending the
bridge row and rebuilding the bridge. Question 6.11 (how far back the bridges of
Sessions 3 and 4 reach) bears on the same section 3.4. Question 6.6 (the console
hosts in section 1.8(b)) may lead to another; neither is drafted, for the same
reason.
