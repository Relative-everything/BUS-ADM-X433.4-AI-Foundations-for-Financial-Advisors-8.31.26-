# P2 findings: model benchmarks, leaderboards and cost-per-task data

Read date for every item below: 2026-12-07. Read-only research; no other file changed.

## 0. How each host was read

| Host | Result | Method |
|---|---|---|
| artificialanalysis.ai (`/leaderboards/models`, `/models`, `/methodology/intelligence-benchmarking`, `/indexes/finance-and-accounting`) | HTTP 200, read in full | Plain fetch of the page; rendered table text plus the page's own embedded data records (which carry unrounded scores, per-variant cost per task and token prices). The embedded figures agree with every rendered cell checked. |
| livebench.ai | HTTP 200 | The page is a script application. Read the site's own script bundle (`/static/js/main.c4466d1c.js`) and its own data files (`/data/20261106/table.csv`, `categories.json`, `notes.json`, `cost.csv`). The rendered board was not seen in a browser. |
| arena.ai `/blog/lmarena-is-now-arena`, `/blog`, `/company/leaderboard-changelog` | HTTP 200, read | Plain fetch. |
| arena.ai `/leaderboard/text`, `/leaderboard/chat/text`, `/leaderboard`, `/leaderboard/overview` | **HTTP 403, refused** | Not read. Figures below are search-result snippets of arena.ai's own pages (primary domain, snippet only). |
| metr.org | **Not reachable** (host outside this session's allowed network) | Figures below are search-result snippets of metr.org's own pages. `raw.githubusercontent.com/METR/eval-analysis-public` README and params were read. |
| github.com/vectara/hallucination-leaderboard | README read in full via `raw.githubusercontent.com` | Primary. |
| vals.ai, unite.ai | Not reachable (host outside allowed network) | GAP. |

Confidence labels: H = primary read in full; M = primary snippet or one credible source; L = weak.

---

## A. Re-verification of FACTS.json records

Tally: **HELD 1, MOVED 6, COULD NOT CONFIRM 0** (two of the MOVED verdicts rest partly on snippets; flagged).

### A1. `aa-index-definition`: MOVED (v5.0.1 -> v5.0.2; one constituent renamed; structure held)

- Claim: the Intelligence Index is now v5.0.2, still 9 evaluations in four 25% categories; Terminal-Bench 4.0 was replaced by Terminal-Bench 4.1.
- Quote: "Artificial Analysis Intelligence Index v5.0.2 incorporates 9 evaluations: AA-Briefcase v1.1, AutomationBench-AA, GDP.pdf, FrontierCode-AA 2.0, Terminal-Bench 4.1, AA-Omniscience v1.1, HLE-Diamond, CritPt v2 (Hard Subset), and Terminal-Bench-Science 0.1.0."
- Quote: "The Intelligence Index is calculated as a weighted average across four categories: Knowledge Work (25%), Coding (25%), Science (25%), and General (25%)."
- Quote (version history): "Version 5.0.2 / November 2026 to current / Replaced Terminal-Bench 4.0 with Terminal-Bench 4.1: the same 66 tasks, scored with updated verifiers that improve reliability and resistance to reward hacking / Adopted Cognition's updated trajectory scanner and LLM judge review for FrontierCode-AA 2.0, and regraded all models on their existing attempts". "Version 5.0.1 / November 2026". "Version 5.0 / October 2026 to November 2026".
- Per-evaluation weights read from the table: AA-Briefcase v1.1 15%, AutomationBench-AA 5%, GDP.pdf 5%, FrontierCode-AA 2.0 15%, Terminal-Bench 4.1 10%, Terminal-Bench-Science 0.1 15%, CritPt v2 (Hard Subset) 10%, AA-Omniscience v1.1 15% ("Accuracy (10%) and 1 - Hallucination Rate (5%) as separate components"), HLE-Diamond 10%.
- URL: https://artificialanalysis.ai/methodology/intelligence-benchmarking . Page read in full. Confidence H.
- LiveBench half of the record: HELD and now readable in more detail. Site meta description: "LiveBench 2.0 — a challenging, contamination-free long-horizon AI benchmark. Models do real work (decks, research reports, bug fixes, apps that run for hours) and we grade what they hand back." (the dash is in the quoted source). The board has seven suites: Long Agentic, Reasoning, Coding, Browser, Data Analysis, Research, Design (`categories.json`). `notes.json`: "Each cell is the model's mean task score for the suite, 0–100, from a single run." Overall weights in the current release: Long Agentic 2.0, Coding 1.5, Design 1.5, the rest 1 (`categories.json` `_overall_weights`; the bundle says "Releases up to 2026-10-14 weight every suite equally"). URL https://livebench.ai/ . Confidence H for the description, M for the weighting (read from data files, not the rendered page).
- Arena half of the record: not re-read (403). The description "human pairwise preference votes converted to a Bradley-Terry (Elo-style) score" stands unverified this run. GAP: needs a browser read of arena.ai's methodology page.
- Page defect found while reading: session-1 line 2068 says "one is a weighted composite of **ten** evaluations"; the table two rows above and the source both say 9.

### A2. `leaderboard-snapshot-aa`: MOVED (version and third place; first place and its score held)

- Old: "Index v5.0.1 (2026-11-14): Claude Fable 5.2 (Max) 65, Claude Fable 5.2 (Xhigh) 62, Claude Fable 5.2 (High) 62, Gemini 4 Carbon (High) 60, Claude Opus 5.5 (Max) 59".
- New (v5.0.2, read 2026-12-07), quote from the leaderboard FAQ: "The top models by Intelligence Index are: 1. Claude Fable 5.2 (Max, Default Fallback) (65), 2. Claude Fable 5.2 (Xhigh, Default Fallback) (62), 3. GPT-6.2 Astra (Max) (62), 4. Claude Fable 5.2 (High, Default Fallback) (62), 5. GPT-6.2 Astra (Xhigh) (62)."
- Quote (summary sentence): "Claude Fable 5.2 (max) and Claude Fable 5.2 (xhigh) are the highest intelligence models, followed by GPT-6.2 Astra (max) and Claude Fable 5.2 (high)."
- Quote: "Claude Fable 5.2 (Max, Default Fallback) currently ranks #1 on the Artificial Analysis LLM Leaderboard with an Intelligence Index score of 65, out of 128 models ranked."
- One row per model (the board's default view, highest-scoring variant), top ten, rendered cells: Claude Fable 5.2 (Max) 65; GPT-6.2 Astra (Max) 62; Gemini 4 Neon (Xhigh) 62; Gemini 4 Carbon (High) 60; Claude Opus 5.5 (Max) 59; GPT-6.2 Sol (Max) 57; Claude Sonnet 5.5 (Max) 55; Gemini 4 Hydrogen (Xhigh) 54; GPT-6.1 Terra (Max) 51; Gemini 4 Argon (High) 51.
- New entrants since 14 November: GPT-6.2 Astra and GPT-6.2 Sol (embedded release date 2026-11-17), Gemini 4 Neon (2026-11-18), Gemini 4 Hydrogen (2026-11-12).
- The page's own effort example is stale: session-1 says "Claude Opus 5.5 scores 54 at High against 58 at Max". On v5.0.2 the embedded records give Claude Opus 5.5 (High) 51.8 and (Max) 59.1, i.e. 52 against 59. The same data gives a starker example: Claude Sonnet 5.5 (High) 41.5 against (Max) 54.7.
- URL: https://artificialanalysis.ai/leaderboards/models . Page read in full. Confidence H.

### A3. `aa-frontier-scatter-2026-07`: MOVED (every one of the eight rows is gone from the board; unit rescaled)

- None of GPT-5.6 Luna, Muse Spark 1.1, Grok 4.5, GLM-5.2, Kimi K3, GPT-5.6 Sol, Claude Opus 4.8 or Claude Fable 5 appears among the current scored models. The July values cannot be re-read; as a dated July snapshot they are history, not confirmable.
- The cost unit has the same name but a different scale. Quote (`/models`): "Cost per Intelligence Index Task / Weighted average cost per Intelligence Index task. Each evaluation's cost is calculated from input, cache hit, cache write, reasoning, and answer token prices, divided by task count, and weighted by its Intelligence Index weight." Under v5.0.2 (agentic, multi-hour tasks) the top model costs $26.54 per task; in July the top model was $2.75. A July dollar figure must not sit on the same axis as a December one.
- Replacement rows: section C1.

### A4. `aa-cost-frontier-2026-08`: MOVED (same reason)

- None of Claude Opus 5, Claude Fable 5, GPT-5.6 Sol, Claude Opus 4.8, Claude Sonnet 5, GPT-5.6 Terra, GPT-5.6 Luna is on the current board. Index is v5.0.2, not v4.1.1.
- The August chart's Terra and Luna costs were derived, not read. Today every row has a published cost per task, so no derivation is needed.
- Replacement rows: section C2.

### A5. `leaderboard-snapshot-arena`: MOVED (snippet evidence only; live board still refuses)

- Old: "Gemini 4 Argon 1,525 (preliminary) first, Claude Opus 5.5 1,507 second, snapshot dated 2026-10-08 (secondary roundup)".
- New, from search-result snippets of arena.ai's own text leaderboard page (https://arena.ai/leaderboard/chat/text), snapshot described as 22 November 2026 with 9,241,799 votes: 1 Gemini 4 Carbon (High) 1,527; 2 Gemini 4 Argon (High) 1,520; 3 Gemini 4 Neon (xHigh) 1,512; 4 Muse Wonder (Max) 1,512; 5 Claude Opus 5.5 (High) 1,507; 6 Claude Fable 5 (High) 1,504; 7 Claude Opus 4.6 (High) 1,503; 8 Claude Fable 5.2 (Max) 1,502; 9 Claude Fable 5.1 (Max) 1,502; 10 Claude Opus 4.7 (High) 1,501.
- Caveats: I did not read the page (HTTP 403 on four URLs). The snippet text was summarised by the search tool, so no line above is a verbatim quote. Two snippets disagree slightly (an 18 November snapshot gave Carbon 1,526, Argon 1,521, Neon 1,518, Muse Wonder 1,511, Opus 5.5 1,507). Ranks 6 to 10 came from a single snippet whose capture date is unstated. Confidence: M for first place (Gemini 4 Carbon (High), about 1,527) and for Claude Opus 5.5 (High) 1,507 in fifth, which three snippets agree on; L for ranks 6 to 10.
- Corroboration from a page that was read: Arena's leaderboard changelog (https://arena.ai/company/leaderboard-changelog) records that on 19 November 2026 Claude Fable 5.2 (Max), GPT-6.2 Astra (Max) and GPT-6.1 Terra (Max) were added to the Text Arena (tool summary of the page, not verbatim).
- What would verify: a person opening arena.ai/leaderboard/text in a browser the week before Session 1.

### A6. `livebench-last-release`: MOVED (LiveBench-2026-06-25 -> 2026-11-06)

- Quote (site script bundle, release list for the 2.0 board): `Yt=["20261014","20261025","20261106"]`; and `Zt="11 November 2026"` used in the string "Last updated ... the latest release."
- The earlier board's release list in the same bundle ends at "2026-06-25", and the nav labels it "LiveBench 1.0" (link `./#/release/2026-06-25`). So 2026-06-25 is the last LiveBench 1.0 release and 2026-11-06 is the latest LiveBench 2.0 release, last updated 11 November 2026.
- Top of the 2026-11-06 release. Per-suite scores are verbatim from `table.csv`; Overall is **computed by me** from those scores and the `_overall_weights`, and reproduces the one Overall the site states in prose (`notes.json`: "Claude Fable 5.2 is shown at xhigh because its max-effort run scored lower overall (84.2 at max against 84.9)"):
  1. gemini-4-neon 87.4
  2. claude-fable-5.2 (xhigh) 84.9
  3. gpt-6.2-astra 84.9
  4. gpt-6-astra 84.3
  5. claude-fable-5.1 84.0
  6. claude-opus-5.5 83.4
  7. gemini-4-carbon 83.3
  8. gpt-6.1-sol 81.2
  9. gpt-6.2-sol 80.3
  10. gpt-6.1-terra 78.6
  (45 models in the file.)
- URL: https://livebench.ai/ (data at https://livebench.ai/data/20261106/table.csv). Confidence H for the release date, M for the ranking (computed, rendered board unseen). The stale GitHub README is no longer needed as a source.

### A7. `arena-rename`: HELD

- Quote: "Published on 28 Jan 2026 / Last updated on 28 Jan 2026 / LMArena is now Arena"; "That evolution is why we are now Arena. Now available at: arena.ai."; "When we developed Chatbot Arena three years ago, we coined the term "Arena" for a place where models compete to be judged by real users. Now that our platform has become the de facto Arena, we have outgrown the "LM," and it's time to drop it."
- URL: https://arena.ai/blog/lmarena-is-now-arena . Page read in full. Confidence can rise from M to H; the note "arena.ai is unreachable ... the date comes from the blog post's search metadata" is obsolete for this URL (the blog is readable; only the leaderboard paths refuse).

---

## C. The two charts: rows at today's values

Source for every row: https://artificialanalysis.ai/leaderboards/models , read 2026-12-07, Intelligence Index v5.0.2.
Score unit: Intelligence Index points (0 to 100), shown rounded as the board shows them; unrounded value from the page's embedded record in brackets.
Cost unit: USD per Intelligence Index task ("Weighted average cost (USD) per Intelligence Index task").
"Quoted line" is the rendered table row: model, index, cost per task, time per task (minutes), first answer token (s), context window.
Token prices (USD per million input / output tokens) are the `price1mInputTokens` / `price1mOutputTokens` fields of the same page's embedded records. They are Artificial Analysis's record of the vendor price, not the vendor page; the four Claude pairs match the course's first-party FACTS records.

### Master table (one row per model, the board's default highest-scoring variant)

| Model (effort) | Index | Cost per task | In / out per Mtok | Quoted line | On frontier? |
|---|---|---|---|---|---|
| Claude Fable 5.2 (Max) | 65 [64.8] | $26.54 | $8 / $40 | "Claude Fable 5.2 Max, Default Fallback 65 $26.54 41.2 218.63 1M" | yes |
| GPT-6.2 Astra (Max) | 62 [62.2] | $4.00 | $8 / $40 | "GPT-6.2 Astra Max 62 $4.00 17.2 207.05 1M" | yes |
| Gemini 4 Neon (Xhigh) | 62 [61.5] | $6.44 | $3 / $15 | "Gemini 4 Neon Xhigh 62 $6.44 24.3 60.52 1M" | no |
| Gemini 4 Carbon (High) | 60 [60.1] | $7.76 | $4 / $20 | "Gemini 4 Carbon High 60 $7.76 36.9 78.19 1M" | no |
| Claude Opus 5.5 (Max) | 59 [59.1] | $10.04 | $4 / $20 | "Claude Opus 5.5 Max, Default Fallback 59 $10.04 24.8 315.01 1M" | no |
| GPT-6.2 Sol (Max) | 57 [57.3] | $1.01 | $2 / $10 | "GPT-6.2 Sol Max 57 $1.01 10.9 114.05 1M" | yes |
| Claude Sonnet 5.5 (Max) | 55 [54.7] | $10.02 | $2 / $10 | "Claude Sonnet 5.5 Max, Default Fallback 55 $10.02 33.6 254.88 1M" | no |
| Gemini 4 Hydrogen (Xhigh) | 54 [54.1] | $3.16 | $1.50 / $7.50 | "Gemini 4 Hydrogen Xhigh 54 $3.16 15.2 43.42 1M" | no |
| GPT-6.1 Terra (Max) | 51 [51.4] | $0.96 | $1 / $5 | "GPT-6.1 Terra Max 51 $0.96 16.4 206.61 1M" | yes |
| Gemini 4 Argon (High) | 51 [50.5] | $7.06 | $4 / $20 | "Gemini 4 Argon High 51 $7.06 27.4 44.21 1M" | no |
| MiniMax-M4 | 47 [46.7] | $1.74 | $0.80 / $3.10 | "MiniMax-M4 47 $1.74 16.6 55.82 1M" | no |
| Kimi K3.1 Pro | 47 [46.6] | $3.68 | $2 / $10 | "Kimi K3.1 Pro 47 $3.68 37.5 159.21 1M" | no |
| Muse Wonder (Max) | 44 [43.7] | $6.95 | $4 / $20 | "Muse Wonder Max 44 $6.95 19.1 28.67 1M" | no |
| GLM-5.4 (Max) | 42 [41.7] | $5.08 | $1.40 / $4.40 | "GLM-5.4 Max 42 $5.08 13.3 37.40 1M" | no |
| Claude Haiku 5.5 (Max) | 37 [36.5] | $0.41 | $0.10 / $0.50 | "Claude Haiku 5.5 Max 37 $0.41 14.8 182.89 1M" | yes |
| Muse Ember (Max) | 36 [36.1] | $0.14 | $0.10 / $0.50 | "Muse Ember Max 36 $0.14 4.1 7.35 1M" | yes |
| Grok 4.7 (Xhigh) | 35 [35.4] | $7.77 | $2 / $6 | "Grok 4.7 Xhigh 35 $7.77 20.4 50.61 500k" | no |
| GPT-6 Luna (Max) | 28 [27.9] | $0.15 | $0.10 / $0.50 | "GPT-6 Luna Max 28 $0.15 8.1 45.94 1M" | no (Muse Ember beats it) |

"Muse Wonder Full (Max)" scores 50 with no published cost ("-- -- --"); omit it, as Opus 5 and Terra were omitted in July.

Frontier among these rows (computed by me from the table: cheapest first, each must beat every cheaper model's score): Muse Ember (Max) 36 at $0.14 -> Claude Haiku 5.5 (Max) 37 at $0.41 -> GPT-6.1 Terra (Max) 51 at $0.96 -> GPT-6.2 Sol (Max) 57 at $1.01 -> GPT-6.2 Astra (Max) 62 at $4.00 -> Claude Fable 5.2 (Max) 65 at $26.54.

Lower-effort variants (from the page's embedded per-variant records, not rendered in the default view) that matter for teaching:

| Variant | Index | Cost per task |
|---|---|---|
| Claude Fable 5.2 (Xhigh) | 62.2 | $14.83 |
| Claude Fable 5.2 (High) | 61.9 | $9.08 |
| Claude Fable 5.2 (Medium) | 56.3 | $3.80 |
| Claude Fable 5.2 (Low) | 53.9 | $3.10 |
| GPT-6.2 Astra (Xhigh) | 61.8 | $2.52 |
| GPT-6.2 Astra (High) | 60.3 | $2.07 |
| Claude Opus 5.5 (Xhigh) | 57.5 | $6.05 |
| Claude Opus 5.5 (High) | 51.8 | $3.46 |
| Claude Opus 5.5 (Medium) | 48.3 | $2.45 |
| Claude Sonnet 5.5 (Xhigh) | 49.9 | $4.09 |
| Claude Sonnet 5.5 (High) | 41.5 | $1.64 |
| GPT-6.2 Sol (Xhigh) | 55.6 | $0.65 |
| GPT-6.2 Sol (High) | 54.8 | $0.56 |
| GPT-6.2 Sol (Medium) | 52.4 | $0.41 |
| Claude Haiku 5.5 (High) | 30.0 | $0.16 |

With every variant admitted, the frontier above $1 is entirely OpenAI until the last two points: GPT-6.2 Sol (Max) 57.3 at $1.01, GPT-6.2 Astra (High) 60.3 at $2.07, (Xhigh) 61.8 at $2.52, (Max) 62.2 at $4.00, then Claude Fable 5.2 (Xhigh) 62.2 at $14.83 and (Max) 64.8 at $26.54.

### C1. Session 1, Appendix A7 (`MODELS` in session-1/index.html, fields `n`, `c`, `i`, `f`, `a`)

Suggested eight rows, keeping the current mix of frontier and dominated points and both Anthropic flags (`a:1`). The array must stay sorted so the last element is the top model, because the readout uses `MODELS[MODELS.length-1]` as "top":

```
{n:'Muse Ember (max)',c:.14,i:36,f:1},
{n:'Claude Haiku 5.5 (max)',c:.41,i:37,f:1,a:1},
{n:'GPT-6.1 Terra (max)',c:.96,i:51,f:1},
{n:'GPT-6.2 Sol (max)',c:1.01,i:57,f:1},
{n:'Gemini 4 Hydrogen (xhigh)',c:3.16,i:54,f:0},
{n:'GPT-6.2 Astra (max)',c:4.00,i:62,f:1},
{n:'Claude Opus 5.5 (max)',c:10.04,i:59,f:0,a:1},
{n:'Claude Fable 5.2 (max)',c:26.54,i:65,f:1,a:1}
```

(Gemini 4 Neon (xhigh) 62 at $6.44 and Gemini 4 Carbon (high) 60 at $7.76 are the natural ninth and tenth points if Google should appear above the mid tier.)

Chart mechanics that break at these values, for whoever rebuilds: the x scale is `log(.15)` to `log(3.5)` and the tick list `[.2,.5,1,2,3]`; the y scale is fixed at 48 to 62 (`fy` uses 62 as the top, so 65 plots off the chart, and 36 off the bottom); the label-flip threshold is `m.c>1.5`; the slider labels read "$0.15 $0.40 $1.00 $3.00" and "Maximum you will pay per task $3.00". All need a range of roughly $0.10 to $30 and 30 to 68.

Do the stated findings hold?

| Statement on the page | Verdict | Today's version |
|---|---|---|
| "Artificial Analysis Intelligence Index against cost per index task, July 2026 pull" | Replace | December 2026 pull, Index v5.0.2, read 7 December 2026. |
| "The dashed line connects models no other model beats on capability and price at once." | HOLDS (definition) | Unchanged. |
| "Going from $2.75 to $1.04 per task costs one index point; going to $0.31 costs six." | NUMBERS DO NOT HOLD; the shape holds and is steeper at the top | Going from $26.54 to $4.00 per task costs three index points (65 to 62); going to $1.01 costs eight (65 to 57); going to $0.96 costs fourteen (51). The last three index points cost about 85% of the bill. |
| "Paying for the top of the leaderboard is a decision, not a default." | HOLDS, more strongly | The top model costs 6.6 times the runner-up for three points. |
| "Index scores from different versions of the index are not comparable, and the current version is v5.0.1" | Version MOVED | v5.0.2. Once the scatter is re-pulled the "do not read a July score against the table below" caution can go, because chart and table will share a version. |
| Work along: "Set the budget below $1.00 and identify the best model still available." | HOLDS as a task; answer changes | GPT-6.1 Terra (max), 51 at $0.96, in the suggested eight; it sits five cents under GPT-6.2 Sol (max), 57 at $1.01, which makes the $1.00 line a sharp teaching point. |
| Footer: "In that pull Opus 5 and GPT-5.6 Terra were omitted: cost per index task unpublished" | Obsolete | The only top-20 model without a published cost today is Muse Wonder Full (Max). |
| "The effort setting moves a score too: Claude Opus 5.5 scores 54 at High against 58 at Max." | NUMBERS MOVED | 52 at High against 59 at Max on v5.0.2, and $3.46 against $10.04 per task. |

A new finding the July chart could not show: the cheapest Anthropic point that reaches the frontier in the default view is Haiku 5.5; Opus 5.5 (max) and Sonnet 5.5 (max) are both dominated by GPT-6.2 Astra (max) (higher score, under half the cost). The page currently flags Anthropic points with `a:1`; the instructor should know the picture is less flattering to the course's house vendor than in July, where Fable 5 anchored the frontier and only Opus 4.8 was dominated.

### C2. Session 2, Appendix B8 (`MODELS` in session-2/index.html, fields `n`, `idx`, `task`, `i`, `o`, `fam`)

Suggested seven rows, keeping the Anthropic-versus-OpenAI design (`fam:'a'` / `fam:'b'`):

```
{n:'Claude Fable 5.2',  idx:65, task:26.54, i:8,   o:40,  fam:'a'},
{n:'GPT-6.2 Astra',     idx:62, task:4.00,  i:8,   o:40,  fam:'b'},
{n:'Claude Opus 5.5',   idx:59, task:10.04, i:4,   o:20,  fam:'a'},
{n:'GPT-6.2 Sol',       idx:57, task:1.01,  i:2,   o:10,  fam:'b'},
{n:'Claude Sonnet 5.5', idx:55, task:10.02, i:2,   o:10,  fam:'a'},
{n:'GPT-6.1 Terra',     idx:51, task:0.96,  i:1,   o:5,   fam:'b'},
{n:'Claude Haiku 5.5',  idx:37, task:0.41,  i:0.1, o:0.5, fam:'a'}
```

All at max reasoning effort, as the current chart states. Every cost is read, none derived. `front` becomes `['Claude Haiku 5.5','GPT-6.1 Terra','GPT-6.2 Sol','GPT-6.2 Astra','Claude Fable 5.2']`. The axis is linear `xmax=3.0`, `ymin=48`, `ymax=63`, ticks to $3.00, and the axis label reads "INTELLIGENCE INDEX v4.1.1": all must change (a log x axis is now needed; $0.41 to $26.54 is a 65-fold range). Haiku 5.5's $0.10 / $0.50 is the up-to-100K-token rate (FACTS `claude-api-price-haiku-5-5`).

Do the stated findings hold?

| Statement on the page | Verdict | Today's version |
|---|---|---|
| "Dollars per million tokens measures the wrong thing. Two models two dollars apart per million tokens can differ fourfold in what a finished piece of work costs" | HOLDS, and understates it | Two models at the **same** token price differ about tenfold: GPT-6.2 Sol and Claude Sonnet 5.5 are both $2 / $10 per million tokens, and cost $1.01 against $10.02 per index task. GPT-6.2 Astra and Claude Fable 5.2 are both $8 / $40, and cost $4.00 against $26.54 (6.6 times). |
| "Plotted together, they scramble the price-sheet ranking." | HOLDS | See slopegraph row. |
| "Every model gets the same questions, at its highest reasoning setting ... One pass through the whole set is the task" | NEEDS REWORDING | The published unit is now a weighted average cost **per task**, not one pass through the set: "Each evaluation's cost is calculated from input, cache hit, cache write, reasoning, and answer token prices, divided by task count, and weighted by its Intelligence Index weight." Cache reads and writes are now priced in. |
| The six "kinds" of benchmark question (knowledge question, instruction-following, needle in eighty pages, code that runs, tool job, professional deliverable) | PARTLY OBSOLETE | Instruction-following (IFBench) left the index in v4.1 and long-context reasoning (AA-LCR) left in v5.0. Of the nine v5.0.2 evaluations six are agentic with tools (AA-Briefcase, AutomationBench-AA, FrontierCode-AA, Terminal-Bench, Terminal-Bench-Science, CritPt v2) and three are answer-only (GDP.pdf, AA-Omniscience, HLE-Diamond). Kinds 02 and 03 no longer describe the set; Kind 06 (professional deliverable) is now the largest single weight via AA-Briefcase at 15%: "Models are evaluated on multi-week knowledge work projects, each with many linked tasks and thousands of input source files." |
| Frontier is Luna, Terra, Sol, Opus 5 | MOVED | Haiku 5.5, Terra, Sol, Astra, Fable 5.2 in the suggested seven. An Anthropic model still tops it, but Opus 5.5 and Sonnet 5.5 are dominated. |
| "Hollow points are dominated: another model is both smarter and cheaper." | HOLDS | Opus 5.5 and Sonnet 5.5 are hollow. |
| Slopegraph caption "SONNET 5 FALLS FOUR PLACES · SOL RISES THREE" | DOES NOT HOLD | With the seven rows above and the page's own blend `(3*i+o)/4`: token-price order Haiku $0.20, Terra $2.00, Sol and Sonnet 5.5 tied $4.00, Opus 5.5 $8.00, Astra and Fable 5.2 tied $16.00. Cost-per-task order: Haiku $0.41, Terra $0.96, Sol $1.01, Astra $4.00, Sonnet 5.5 $10.02, Opus 5.5 $10.04, Fable 5.2 $26.54. Astra rises from tied-last to fourth: three places if the tie is broken in the array order above (the sort is stable, so Fable 5.2 ranks sixth and Astra seventh by token price), two if broken the other way. Sonnet 5.5 falls one (or two), Opus 5.5 and Fable 5.2 one at most. So no Sonnet line is highlighted, and whether the `d>=3` highlight fires for Astra depends on a tie-break, which is too fragile to caption. The honest caption is about ties breaking: "SAME PRICE SHEET, TEN TIMES THE BILL: SOL $1.01, SONNET 5.5 $10.02". |
| Source line "Artificial Analysis Intelligence Index v4.1.1, max reasoning effort, retrieved August 2026 ... Terra and Luna per-task costs derived ... The four Claude models current in October 2026 are Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5 ... none of them is plotted here." | Replace entirely | v5.0.2, 7 December 2026, all costs read; the current Claude lineup is plotted. |

---

## B. What is new since August 2026, ranked by relevance to advisors and CFP candidates

1. **A published finance-and-accounting benchmark with a cost axis now exists.** Artificial Analysis Finance & Accounting Index. Quote: "Assesses model performance across the finance and accounting domain. Capabilities evaluated include domain-specific knowledge (accounting, investments, corporate and markets), financial analysis and reporting, compliance and audit, market research, and more." Weights: "Agentic Knowledge Work (30%), Business Knowledge (25%), Reasoning (15%), Non-Hallucination (15%), Agentic Tool Use (10%), and Long-Context (5%)". Leaders: "Gemini 4 Neon (Xhigh) (65), Claude Fable 5.2 (Max, Default Fallback) (65), and Gemini 4 Neon (High) (63)". From the `/models` embedded records: Gemini 4 Carbon (High) 62.6, GPT-6.2 Astra (Max) 60.9, Claude Opus 5.5 (Max) 59.4, Gemini 4 Hydrogen (Xhigh) 58.1, GPT-6.2 Sol (Max) 57.2, Claude Sonnet 5.5 (Max) 55.8, Claude Haiku 5.5 (Max) 43.6. URL https://artificialanalysis.ai/indexes/finance-and-accounting , read in full, H. Sessions 1 (A7 leaderboard table: a fourth row, the one closest to the learner's work) and 2 (B8, Kind 06). It replaces nothing; it fills the gap the brief names. Caveat to teach: it is corporate finance and accounting (EBITDA bridges, SOX audit trails), not personal financial planning; no benchmark of CFP-style planning work was found. vals.ai (finance and tax benchmarks) could not be opened: GAP.

2. **Cost per task has risen about tenfold at the top because the benchmark became agentic, and effort level now moves cost more than model choice does.** Claude Fable 5.2 runs from $3.10 (Low, 54) to $26.54 (Max, 65) per index task on one price sheet. Source: AA leaderboard embedded records, H. Sessions 1 and 2. Replaces the July and August charts and the sentence about one index point; adds the lesson that the effort dial is a budget decision. This is the single most practical point for an advisor paying per seat or per token.

3. **On knowledge questions, the strongest models differ enormously in how often they answer wrongly instead of declining.** AA-Omniscience v1.1 non-hallucination rate ("calculated as 1 minus the hallucination rate"), from the leaderboard's embedded records: Gemini 4 Carbon (Medium) 0.958, Gemini 4 Hydrogen (Xhigh) 0.915, Gemini 4 Carbon (High) 0.886, Gemini 4 Neon (Xhigh) 0.856; against Claude Opus 5.5 (Max) 0.497, GPT-6.2 Sol (Max) 0.446, GPT-6.2 Astra (Max) 0.409, Claude Fable 5.2 (Max) 0.407. Fable 5.2 has the highest accuracy (0.791) and the lowest non-hallucination rate of the eight models named here. H for the figures, but I did not open a page that defines the hallucination-rate denominator in this run, so the classroom wording needs that definition read first. Session 1 (the abstention scoring-rule section, `SC` binary versus credit) and Session 4. It gives the scoring-rule argument a live, vendor-neutral number.

4. **Vectara's summarisation hallucination leaderboard was rebuilt on a harder dataset, and frontier reasoning models do worse on it than small ones.** "Last updated on November 30, 2026". "This leaderboard uses HHEM-2.3, Vectara's commercial hallucination evaluation model". Rows: "antgroup/finix_s1_32b|1.8 %", "openai/gpt-6-sol|6.5 %", "openai/gpt-6-astra|8.7 %", "anthropic/claude-opus-5-5|9.9 %", "google/gemini-4-argon|12.1 %". No Fable 5.x, Sonnet 5.5, GPT-6.2 or other Gemini 4 row is present. The dataset description (over 7,700 articles, up to about 24K words, not public) is the fetch tool's paraphrase of the README, not a verbatim quote. URL https://github.com/vectara/hallucination-leaderboard , H. Session 3 (notetakers and document summaries) and Session 4. It is new to the course (no current mention) and directly on point: summarising a client document is the advisor's most common task, and "about one summary in ten contains an unsupported statement at the frontier" is the number to check against.

5. **METR's time-horizon measure moved from hours to a day-plus, with a doubling time near 110 days.** From search snippets of metr.org (host unreachable; M): the 20 November 2026 post "AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure" (https://metr.org/blog/2026-11-20-q4-2026-capability-update/) reports doubling roughly every 3.61 months (95% CI 2.08 to 4.94) across the TH1.1 and TH2 suites, and "Current public frontier models have an estimated time horizon of up to 27 hours on the verifiable subset of our TH2 tasks." METR's February to March 2026 risk report put the frontier TH1.1 50% horizon at about 12 hours. The public repo README still states the older headline: "AI agent time horizons have been doubling approximately every 7 months." Per-model figures for Fable 5.2, GPT-6.2 or Gemini 4: GAP (metr.org/time-horizons/ needs a browser). Session 1 (what "agentic" means) and Session 5 (maintenance: why the course's snapshots age). Session 5 already cites METR's 2025 developer study, which METR itself now says no longer reflects current models (SOURCES.md src-metr-2025 audit note); the time-horizon series is the better METR citation. Caveat for advisors: the tasks are software tasks.

6. **LiveBench is now a long-horizon work benchmark with a design, research and browser suite, and it ranks a mid-priced model first.** gemini-4-neon 87.4 overall, ahead of claude-fable-5.2 and gpt-6.2-astra at 84.9 (computed, see A6). The Research suite ("open-ended research briefs producing a written report. Graded against a rubric.") has claude-fable-5.2 and gemini-4-neon tied at 94.5; the Design suite ("layout and design tasks across presentations, PDFs and documents") has claude-fable-5.2 first at 85.1. Session 1 A7 table. Replaces "Relaunched as LiveBench 2.0 by 14 November 2026; LiveBench-2026-06-25 was the last question release read on the earlier board" with a real snapshot.

7. **The three boards now disagree at the top, which is the lesson the A7 paragraph already wants to teach.** AA Index: Claude Fable 5.2 (Max). LiveBench 2.0: Gemini 4 Neon. Arena text (snippet): Gemini 4 Carbon (High), with Claude Fable 5.2 (Max) eighth. AA Finance & Accounting: Gemini 4 Neon (Xhigh) and Fable 5.2 (Max) level at 65. Session 1. Replaces the abstract sentence "they can rank the same models differently" with four concrete first places.

8. **Arena published a Safety Leaderboard preview (3 December 2026) and an Agent Arena Index (18 November 2026).** Blog index, read: "Today we are launching the Arena Safety Leaderboard, ranking how often models assist with real-world harm across 15 open-weight models and 700+ requests from real-world agentic sessions on Arena. In 15.0% of runs overall, models meaningfully helped with the h[arm]" (truncated on the index page). https://arena.ai/blog , H for existence, article bodies not read. Session 4, low priority; mention only.

9. **Model lineup turnover the pages must absorb** (from AA embedded release dates, H as AA's record, not vendor-confirmed here): GPT-6.2 Astra and GPT-6.2 Sol 2026-11-17; Gemini 4 Neon 2026-11-18; Gemini 4 Hydrogen 2026-11-12; Claude Fable 5.2 2026-11-09; Gemini 4 Carbon 2026-10-28; GPT-6.1 Terra 2026-10-26; Claude Haiku 5.5 2026-10-07. The session-1 "other assistants" row for ChatGPT ("The GPT-6 family (Astra, Sol, Luna) and GPT-6.1 Sol") predates GPT-6.2; that row belongs to another topic's FACTS record (`openai-models-and-plans`) and is flagged here only.

---

## D. Sources of record going forward

| Source | Why trustworthy | Access note |
|---|---|---|
| artificialanalysis.ai/leaderboards/models | Independent runs of every model on one harness; states index version; publishes cost per task and per-variant effort results. The page's embedded records give unrounded values. | Readable by plain fetch. |
| artificialanalysis.ai/methodology/intelligence-benchmarking | Carries a dated version history back to v2.1; the only place the version string and weights are authoritative. | Readable. Check the version string at every pull. |
| artificialanalysis.ai/indexes/finance-and-accounting | The only finance-domain composite found with published weights and a cost axis. | Readable. |
| livebench.ai, specifically `/data/<release>/table.csv`, `categories.json`, `notes.json` | The site's own data files; release list is in the script bundle. Contamination-limited by design; published releases "never change". | Page needs JavaScript; the data files read by plain fetch. The bundle filename changes per deploy; find it from the homepage HTML. |
| arena.ai/leaderboard/text | The only large human-preference board. | Leaderboard paths return 403 to automated reads; needs a human in a browser. Blog and changelog paths are readable. |
| arena.ai/company/leaderboard-changelog | Dated record of which models entered which arena; lets a snippet score be sanity-checked. | Readable. |
| github.com/vectara/hallucination-leaderboard (README via raw.githubusercontent.com) | Dated, versioned grader (HHEM-2.3), full table in plain text, previous datasets kept on branches. | Readable. |
| metr.org/time-horizons/ and metr.org/blog/ | The originator of the time-horizon measure; publishes confidence intervals and its own limitations note. | Host not on this session's allowlist; needs allowing or a human read. |
| github.com/METR/eval-analysis-public | Analysis code and run data behind the time-horizon numbers. | README readable via raw; the repo's model list stops at early 2026, so it lags the blog. |

Not verified this run and not recommended until read: vals.ai (finance and tax benchmarks), any secondary roundup of Arena scores.

## E. Open gaps

- Arena text top ten: read the live board in a browser (snippet-only today).
- Arena methodology sentence (Bradley-Terry): not re-read.
- METR per-model time horizons and the exact wording of the 20 November post: metr.org must be allowed or read by a person.
- AA-Omniscience hallucination-rate denominator: read the evaluation's own section before quoting item B3 in class.
- LiveBench rendered ranking: confirm the computed Overall order against the page in a browser.
- Token prices in C2 are Artificial Analysis's record; the OpenAI and Google pairs were not checked against vendor pricing pages in this topic.
