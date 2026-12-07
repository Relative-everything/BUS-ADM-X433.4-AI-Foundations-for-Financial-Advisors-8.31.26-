# Semester overhaul: progress

| When | Phase | State |
|---|---|---|
| 2026-12-07 | 0 | Baseline read on `ac034d1`: 23 in-repo checks exit 0; `verify-facts --as-of 2027-01-25` 15 failures. Plan written; decisions D-157 to D-161 taken by question tool. |
| 2026-12-07 | 1, 2 | Read-only sweeps launched: 12 page agents, 6 research agents. Findings land in `findings/`. |
| 2026-12-07 | 0 | `verify-browser` 0 failures. Skill `validate_lesson.py` on Sessions 1 to 4: only V2 (footer links) and V6 (count band) lines, both red by design per MAINTAINING. |

Next step: read `findings/`, write `strategy.md` (Phase 3), ask the checkpoint question.

## Pass A: facts and sources registry

| What | Where | Commit |
|---|---|---|
| FACTS refresh from the Phase 2 findings: 34 records re-dated to 2026-12-07 on a page read, 13 raised to H, 12 values rewritten (model retirements, OpenAI rates and family, provenance, index definition, AA snapshot, LiveBench release, FINRA 24-09, Reg S-P wording, Colorado, CFP guide, EU Article 50, Kitces attribution); 9 new records (Opus 4.5 retirement, OpenAI lineup and deprecations, FINRA 2027 report, usage policy, Claude for Financial Advisors, two December chart records, T3 notetaker shares); `applies_to` gaps closed; four primaries read directly once their hosts were allowed (EU Official Journal via the Publications Office, CFP Board, Rev. Proc. 2022-32, Gemini plans). No retired string registered: every old value still sits on a page or note. | `facts/FACTS.json`, `facts/FACTS.md` | see log: "Pass A: facts registry" |
