# Unsourced claims

**Generated from the markers in the corpus by `scripts/build-unsourced.mjs`.
Do not edit: the next run overwrites it.** To add an entry, mark the claim in
the lesson. To remove one, attach the source and delete the marker.

## The markers

| Marker | What it asserts |
|---|---|
| **`[UNCONFIRMED]`** | **No source corroborates it. The claim itself is in question.** |
| **`[NEEDS SOURCE]`** | **The claim is right; a citation has not been attached.** |
| `[UNVERIFIED, needs source]` | The pre-existing form, older than the two above: the page prints the marker rather than invent a figure. D23 introduced the two above for new marks on 2026-08-25. |

`[NEEDS SOURCE]` is the **stronger** claim, because it asserts that somebody
checked. A wrong `[UNCONFIRMED]` gets read and downgraded; a wrong
`[NEEDS SOURCE]` gets read and believed. **The default is `[UNCONFIRMED]`**,
and moving an entry the other way is a decision with evidence behind it.

All three forms are declared in `EDITORIAL.md` A16 and enforced by
`scripts/verify-editorial.mjs` in `session-0.1`, `session-1`, `session-2`, `session-3`, `session-4`, `session-5`; a marker
in any other form is a hard failure. This register reads the regions A16
reads (body prose, script, footer source entries and source notes: R1, R2, R7
and R8) in those six lessons, and `index.html` as well, which A16
does not read. The totals count the two apart: A16's population reconciles
with the marker count A16 prints, and the rest is extra. In `index.html` this
script fails a marker in an undeclared form itself, since A16 never sees it.

## Totals

| | |
|---|---|
| Marked claims | **5** |
| `[UNCONFIRMED]` | **0** |
| `[NEEDS SOURCE]` | 0 |
| `[UNVERIFIED, needs source]` | 5 |
| weight `answer` | 1: An answer key or the correctness of an exercise depends on it. A student is marked right or wrong by it. |
| weight `exercise` | 1: A work-along gate or an interaction is built on it. The room does something because of it. |
| weight `claim` | 2: A standalone factual claim in prose. A reader could repeat it to a client. |
| weight `aside` | 1: A passing remark. Nothing else on the page leans on it. |
| Markers that are not claims | 0 |
| **A16's population** | **5**: the markers in `session-0.1`, `session-1`, `session-2`, `session-3`, `session-4`, `session-5`, the count A16 prints |
| `index.html` | 0: read here, not by A16 |
| **All markers read** | **5**: 5 marked claim(s) and 0 marker(s) that are not claims |

## The order

**Sorted by how much depends on the claim, not by file order.** A claim an
answer key rests on is worth resolving before a passing remark, and file
order tells you nothing about which is which. `weight` is the only field
typed by hand; file, line, section, region and the claim text are read out of
the corpus on every run.

---

## weight `answer`

*An answer key or the correctness of an exercise depends on it. A student is marked right or wrong by it.*

### 1. `session-2/index.html:4198` · script · **[UNVERIFIED, needs source]**

> <b>B</b> matches the case file and the plan description, and nobody has read its two sections against their text, so it is unverified, not shown wrong and not shown right: [UNVERIFIED, needs source].

| | |
|---|---|
| File and line | `session-2/index.html:4198` |
| Section | *not derivable: a script literal renders wherever the code puts it* |
| Region | R2: script string literal |
| Marker | **[UNVERIFIED, needs source]** |
| What would resolve it | Do IRC sections 408A(d)(3) and 402A(c)(4) state that an in-plan Roth conversion is taxable in the year of conversion and cannot be undone, or is another provision the authority? Read both sections and record the text. |
| Candidate source | *none* |

## weight `exercise`

*A work-along gate or an interaction is built on it. The room does something because of it.*

### 2. `session-2/index.html:1805` · `#sCase` · **[UNVERIFIED, needs source]**

> Neither section has been read against its text: [UNVERIFIED, needs source].

| | |
|---|---|
| File and line | `session-2/index.html:1805` |
| Section | `#sCase` (`core`) |
| Region | R1: body prose |
| Marker | **[UNVERIFIED, needs source]** |
| What would resolve it | Do IRC sections 408A(d)(3) and 402A(c)(4) state that an in-plan Roth conversion is taxable in the year of conversion and cannot be undone, or is another provision the authority? Read both sections and record the text. |
| Candidate source | *none* |

## weight `claim`

*A standalone factual claim in prose. A reader could repeat it to a client.*

### 3. `session-3/index.html:2320` · `#sPol` · **[UNVERIFIED, needs source]**

> Whether the SEC&rsquo;s books-and-records rule for registered investment advisers treats a note-taker&rsquo;s transcript or summary as a required record was not read for this page [UNVERIFIED, needs source].

| | |
|---|---|
| File and line | `session-3/index.html:2320` |
| Section | `#sPol` (`standard`) |
| Region | R1: body prose |
| Marker | **[UNVERIFIED, needs source]** |
| What would resolve it | Does SEC Rule 204-2 under the Advisers Act (17 CFR 275.204-2), or any SEC staff statement, say whether an AI note-taker's transcript or summary of a client meeting is a record a registered investment adviser must keep, and for how long? Read the rule text and any staff FAQ or risk alert and record the wording. |
| Candidate source | *none* |

### 4. `session-4/index.html:4250` · `#s3` · **[UNVERIFIED, needs source]**

> The app available since 18 August 2026 gives no keeping period on the pages read: [UNVERIFIED, needs source].

| | |
|---|---|
| File and line | `session-4/index.html:4250` |
| Section | `#s3` (`standard`) |
| Region | R1: body prose |
| Marker | **[UNVERIFIED, needs source]** |
| What would resolve it | For the Microsoft Copilot app released 18 August 2026, used with a personal Microsoft account: how long does Microsoft keep a conversation by default? Read 'Microsoft Copilot for individuals: your data, privacy, and responsible AI' and the activity-history page on support.microsoft.com and record the sentence that gives a period, or record that none is given. |
| Candidate source | 18 months, the older app's FAQ figure, confidence **low** |

## weight `aside`

*A passing remark. Nothing else on the page leans on it.*

### 5. `session-0.1/index.html:1618` · `#s0` · **[UNVERIFIED, needs source]**

> H What a usage credit is, and whether it is bought, is not in this course&rsquo;s records: [UNVERIFIED, needs source].

| | |
|---|---|
| File and line | `session-0.1/index.html:1618` |
| Section | `#s0` (`core`) |
| Region | R1: body prose |
| Marker | **[UNVERIFIED, needs source]** |
| What would resolve it | one clause from claude.com/pricing or a Claude Help Center article saying what a usage credit is and whether it is bought, then into FACTS claude-plans |
| Candidate source | claude.com/pricing, confidence **low** |

