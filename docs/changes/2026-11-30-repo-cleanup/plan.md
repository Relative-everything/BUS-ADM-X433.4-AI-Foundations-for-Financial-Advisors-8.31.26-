# Plan: repository cleanup, phases 1 and 2

Status: accepted (2026-11-30, instructor, "Accept as written").
Branch: `claude/loving-tesla-ylzht1`. Tier: Lite for phases 1 and 2. Phase 3 (the changelog
split) is Full tier: its intent and spec are drafted after phases 1 and 2 are pushed, and nothing
is edited for it before the instructor accepts them.

Source: the historical audit of 2026-11-30 found 12 commits on 7 branches that never reached
`main`, and found that `scripts/build-changelog.py` has no `--check` mode and writes an empty
STYLE fence when the lesson-builder skill is absent.

## Premise correction

"Recover all" cannot mean cherry-picking the 12 commits onto `main`. A dry run against `cad937b`
in a throwaway worktree: 10 of 12 conflict, and main has superseded what they touched.

- Session 4 aid: the orphan is the Fall copy headed "Monday 2026-09-28"; main's
  `instructor-notes/session-4-teaching-aid.md` is the "2027 term" rewrite (`174690a`, 10-13).
  Restoring it would overwrite the 2027 aid.
- Register: orphan rows reuse DW-105 to DW-116 with other meanings (orphan DW-111 is
  "Audit 2026-09-09"; main's DW-111 is "Pre-flight 2026-09-12"). Picking them duplicates IDs. The
  register was audited and emptied on 2026-10-27.
- The Session 3 aid and the Session 2 profile JSON were rewritten or regenerated on main since.

So recovery means: keep the commits in main's history without changing any live file, so the
branches can be deleted with nothing lost.

The 7 branches and 12 commits:

| Branch | Commits |
|---|---|
| `claude/session-1-feedback-inventory-ykmpyh` | `61ee748` |
| `claude/ref-reconciliation-and-register-rows` | `8aafac9` |
| `claude/session-1-pass-2-deletions-snfy37` | `7d8ffeb` |
| `claude/session-2-page-audit-vlrqj2` | `7707f6e`, `74691c1` |
| `claude/beautiful-maxwell-1bqad4` | `f3115c9` |
| `claude/tender-feynman-p5r3xo` | `845d502`, `4033811` |
| `claude/sharp-pascal-iqg3yi` | `ecf0314`, `bc8283a`, `02bf9e2` |

## Reads (Gate 0)

| Path | Established |
|---|---|
| `CLAUDE.md` | Precedence; the gate; record in CHANGELOG plus page, DECISIONS, register |
| `MAINTAINING.md` 140 to 180, 843 to 856, 1020 to 1040 | The builder's skill lookup; its empty-fence behaviour without the skill; changelog history exempt from the purge |
| `PEDAGOGY.md` §0, §14, §15 | Changelog is not a §1 matter; nothing here governs the builder |
| `docs/next-term/DECISIONS.md` D-062, D-119, D-120 | D-062 chose to refill the fence from the committed copy when the skill is absent; the builder never got that behaviour |
| `scripts/build-changelog.py` | No argument parsing; always writes; empty fence without the skill |
| `docs/changes/2026-11-29-sources-tab/handback.md`, `gate.sh` | Status complete, nothing to resume; `gate.sh` is the full gate and needs `LESSON_BUILDER_SKILL` |
| `docs/deferred-work.md` | Last id DW-223; the 10-27 audit; the id collision above |
| The 7 branch tips, dry run | 2 apply, 10 conflict, files as above |
| Skill location | `restyle_sweep.py` exists under the synced plugin path, so the full gate can run here |
| Tests for the builder | None exist |

## Phase 1: record the stranded commits (`docs/changes/2026-11-30-repo-cleanup/`)

1. One record-only merge (`git merge -s ours`) of all 7 branch tips onto
   `claude/loving-tesla-ylzht1`. All 12 commits become reachable from main once merged; no file
   changes. The commit message lists each hash, what it held, and what superseded it.
2. A new top entry in `CHANGELOG.md` (2026-11-30), then `changelog/index.html` rebuilt. It carries
   a "Corrections to earlier entries" block, in the file's correct-don't-edit convention:
   - PR #22 had no entry: one line on what it landed, and the hash of its never-merged draft
     entry (`74691c1`).
   - The 2026-09-18 entry's "PR #31 merged on 2026-09-19" should read 2026-09-18.
   - The 2026-08-16 entry sits above 2026-08-17. Recorded, not moved.
   - The Fall 2026 Session 4 aid lives at `02bf9e2`.
3. `docs/next-term/DECISIONS.md` D-154: record-only merge over cherry-pick, with the evidence.

## Phase 2: a real `--check` for `build-changelog.py`

4. `--check`: render from `CHANGELOG.md`, take the STYLE fence from the committed page, compare;
   exit 0 on a match, 1 on a difference; never writes, never sweeps.
5. Write mode without the skill: carry the committed page's fence over (D-062's choice) instead
   of writing an empty one. If there is no committed fence content to carry, exit 2 and write
   nothing.
6. New `scripts/test-build-changelog.py`. It copies the builder and the two files into a temp
   tree, with `HOME` and `RESTYLE_SWEEP` pointed away from the skill, and asserts:
   (a) `--check` exits 0 on the current tree;
   (b) `--check` exits 1 after one added line in `CHANGELOG.md`, and the page is unchanged;
   (c) write mode without the skill keeps the fence byte for byte;
   (d) with no fence content to keep, it exits 2 and leaves the file untouched.
7. `MAINTAINING.md`: the paragraph at line 165 edited in two sentences to state the new
   behaviour. D-155.
8. Gate: `gate.sh` with `LESSON_BUILDER_SKILL` set, before and after; every line must match the
   baseline, plus the new test passing. Handback, commit, push. No PR.

## Golden values (Gate 2)

None sourced. All four assertions are exit codes or byte equality, checkable by inspection.

## Risks

- A squash merge of this branch drops the record-only merge, and Phase 1 with it. Merge with
  "Create a merge commit".
- Step 4 could report a false mismatch if the committed page was built from another template.
  Assertion (a) catches that on the current tree.
- Riskiest step: 5, because it writes the served page.

## Chose not to

Restore any Fall-era file content; renumber register rows; move the 08-16 entry; delete branches
(the instructor deletes the 7 stranded and 50 merged branches once this merges).

## Departures from plan

All inside named files, each needed to complete a named step.

- Step 1: the merge commit's message was amended before any push, to say the Fall aid is
  "headed Monday 2026-09-28" rather than "as taught", which this session cannot verify.
- Step 2: the changelog heading names the builder change too ("; the changelog builder gains a
  check"), and the entry gained a Tooling section in the Phase 2 commit, so the two phases share
  one dated entry.
- Step 4: the builder's docstring usage lines now show `--check` and the no-skill behaviour.
- Step 8: `gate.sh` (the 2026-11-29 copy) does not run the two new checks, so `gate/after.txt`
  appends their two lines. No gate script was edited.

Status at handback: complete for phases 1 and 2.
