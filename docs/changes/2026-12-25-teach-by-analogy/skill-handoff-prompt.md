# Handoff prompt: update the interactive-lesson-builder skill

Start a new Claude Code session on `Relative-everything/Projects-IN-working`, add the course repository to it as a second, read-only source, and paste everything below the line.

---

Update the skill `skills/interactive-lesson-builder/` so it builds lessons to the standard my course repository adopted on 2026-12-25. Use the `skill-conventions` skill for house rules and `sdlc-loop` for the process: read, present a plan, wait for me to accept it, then edit. No pull request and no merge. Ask me questions only through the clickable question tool.

**Why.** For months lessons came back as cards, tiles and text, and pictures I asked for were taken out again in later rounds. The course repository now has a standard and a check that stop that. The skill still builds to the old one, so it would undo the work.

**Read first, in this order.** Course repository `Relative-everything/BUS-ADM-X433.4-AI-Foundations-for-Financial-Advisors-8.31.26-`, branch `claude/blissful-hypatia-71y1op` unless it has been merged to `main`:
1. `LESSON-DESIGN.md` in full, then `ANALOGIES.md`.
2. `PEDAGOGY.md` v3.0: sections 3.15 to 3.17, 4, 8 and 13.
3. `MAINTAINING.md`: "The lesson frames", "The shared scenes", and the table under "What the skill validator says that this repository does not act on".
4. `docs/design/meridian/DESIGN.md`, "The scene frame"; `docs/design/meridian/assets/frame.js` (header) and `frame.css`.
5. `session-1/index.html`, the nine `.fr` frames, as the worked example. Open it in a browser and play all nine before planning.
6. `docs/changes/2026-12-25-teach-by-analogy/handback.md`.

Then the skill: `SKILL.md`, everything in `references/`, `assets/`, `scripts/`, `evals/`, and its rows in `docs/IMPROVEMENT_LOG.md`.

**The idea the skill must carry, above every other rule.** Each interaction ties one AI concept to one thing the student already knows (a river for temperature, a desk lamp for context). The student's own action proves the link, and the scene says where the likeness stops. It runs through the whole course.

**What must change**
- `SKILL.md` and `references/pedagogy.md`: the analogy contract becomes a non-negotiable, and the section map (Phase 2) gains columns for the familiar thing, what the learner steers, and where it breaks. Three alternatives per scene before one is built.
- The host repository wins. When it has its own `PEDAGOGY.md` or `LESSON-DESIGN.md`, the skill reads and follows it. Course parameters (13 to 15 interactions, the 150-minute sum) become defaults a repository can override, not failures.
- `references/component-bank.md`: 18 families, mostly quiz, sorter and reveal. Demote those to supporting parts and lead with steerable scenes, one full-width signature scene plus one in every core section.
- The frame, the lift and the optional three.js subset ship with the skill as assets, taken from the course repository's `assets/` and not rewritten. The template opens with an empty working frame.
- The palette in `assets/tokens.css` predates Meridian. Bring the Meridian sheets in as the default.
- Never remove or hide a scene, or raise the words in view, without my word. Port `verify-scenes.mjs` and its baseline file as a script the skill sets up in a new repository.
- `references/build-checklist.md`: play every scene by mouse, touch and keyboard; look at screenshots at 1366 and 390 px, twice; say what is still weak.
- The validator lines the course repository lists as red by design: fix the ones marked "skill".
- `evals/evals.json`: add cases that fail on today's skill. Suggested: "build a section on context windows" must yield a steerable familiar scene and not cards; "trim this lesson" must leave every scene in place; "add a fact" must not raise words in view.

**Constraints**
- Do not edit the course repository. If something there needs to change, tell me.
- Keep `SKILL.md` a dispatcher: rules live in `references/`, one place each, and the course documents are pointed to, not copied, where a repository has them.
- `make check` passes. Bump the version and update `docs/IMPROVEMENT_LOG.md` as the conventions say.
- The eval gate (`docs/scout/EVAL_GATE.md`) costs money to run. Tell me the expected cost and ask before running it outside its schedule.
- Synthetic household only. No em dashes in new text. No model names in commits.

**Done when** a fresh session using the updated skill, asked for one new section, proposes three familiar things, builds the chosen one in a frame with a lift, and passes the scene check, with no reminder from me. Show me that run.

Start with the reads and the plan.
