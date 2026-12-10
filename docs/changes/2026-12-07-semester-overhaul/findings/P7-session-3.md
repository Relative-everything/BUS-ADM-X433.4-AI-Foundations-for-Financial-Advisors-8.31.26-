# P7 independent review: Session 3 and Case 3 (Pass E)

IN PROGRESS. This file is appended to as the review runs; the summary is written last.

Reviewed at head e9c6931, 2026-12-10. Pages: `session-3/index.html`, `cases/case-3.html`,
`instructor-notes/session-3*.md`. Read-only; nothing else in the repository was changed.

## Findings (working list, numbered as found)

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| S3-P7-01 | 2 | `session-3/index.html` C9 `#sPol`, "Two more, owed for a different reason" (line ~2322); `facts/FACTS.json` `reg-sp-compliance` value | The 72-hour passage is printed inside quotation marks and is not the rule's wording. Page: "as soon as possible, but no later than 72 hours after becoming aware of a breach in security". The rule text as recorded: "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider". | Rule text quoted the same way in three records: `SOURCES.md` `src-regsp` scope (line 316), `findings/P2-regulation.md` line 50, `findings/P5-batch-4.md` lines 85 to 89. The page copies the FACTS `reg-sp-compliance` value (line 605), which closes the quotation mark after "a breach in security"; that string appears in no record of the rule text. | Quote to the last word the rule and the page share: "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred", then the paraphrase. Correct the FACTS value the same way (Session 4 reads the same record). |
