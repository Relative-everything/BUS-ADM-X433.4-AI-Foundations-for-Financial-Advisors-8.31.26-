# Plan

Status: accepted 2026-12-25. Branch: `claude/blissful-hypatia-71y1op`, now level with main (`4c529d5`). No PR, no merge.

## Files
| File | Change |
|---|---|
| `LESSON-DESIGN.md` (new, repo root) | The design document: governing idea, analogy contract, two tests, section pattern, scene craft (2D or 3D, light, motion, touch, type), the lift, word budget, banned defaults, build loop, evidence, worked examples, review checklist. Target: under 3,000 words, so it does get read |
| `ANALOGIES.md` (new, repo root) | Course register: one row per core section in all six lessons. Session 1 final; the rest marked proposed, for your review |
| `PEDAGOGY.md` to v3.0 | New 3.15 (teach the new through the known) and 3.16 (steer it or cut it); amend 2, 3.12, 4, 6, 7, 8, 9.1, 9.2, 9.6; log in 13.1, 13.2 and 14. No renumbering |
| `docs/design/meridian/DESIGN.md` | Scene frame, the exemption inside it, the lift |
| `MAINTAINING.md`, `EDITORIAL.md`, `CLAUDE.md` | Reading order, engine build step, new check, word budget; the pointer that makes LESSON-DESIGN.md required reading |
| `docs/design/meridian/assets/` | `frame.css` and `frame.js` (frame, lift, keyboard, reduced motion); `three.min.js` (pinned 0.186.0 subset) |
| `scripts/build-scene.mjs`, `verify-scenes.mjs` (new), `test-lesson-scenes.mjs` (new), `scenes-baseline.json` (new) | Write the shared code into pages; protect scenes; drive every Session 1 scene |
| `scripts/test-play.mjs`, `scripts/test-scene.mjs` | Only the three Session 1 entries named in F4 |
| `session-1/index.html` | Eight core scenes and lifts, new opening |
| `docs/content-bank/session-1.md` (new) | Every cut line, by section |
| `instructor-notes/session-1.md`, `session-1-polls.md`, `handouts.json` | Match the new tasks |
| `SOURCES.md` | The analogy studies, `last_verified` left for you |
| `CHANGELOG.md`, `changelog/index.html`, `docs/next-term/DECISIONS.md`, `docs/deferred-work.md` | Records; the other five lessons as open rows |

If a named check needs another file to change (an editorial baseline, a generated region), that is a halt and a question to you, unless it is a regenerated output of a file above.

## Order
1. Commit these three documents. Read the analogy papers in full.
2. LESSON-DESIGN.md, ANALOGIES.md, then PEDAGOGY and the other governing files. Push. **This is the priority; it stands even if the lesson runs long.**
3. Shared frame, lift, engine build and the protection check.
4. Session 1, one scene at a time: build, play with mouse, touch and keyboard, look at screenshots, fix the weakest thing, then the next.
5. A second full pass on the whole lesson, then the complete gate.
6. Self-review, handback, push.
7. The handoff prompt for the skill.

## Proof
Every scene driven by mouse, touch and keyboard, and with reduced motion. Screenshots at 390 and 1366 px. Words in view before and after, per section. Every answer key compared with today's. Every gate script, with anything red shown.

## Risks
- **Riskiest step: 4.** Eight distinct scenes is more than any earlier change. If quality slips, I finish fewer to standard and say which are left.
- **What it could break:** the outline ticks, Shift+U, the live console and handouts all hook into Session 1 sections. The gate covers each.
- **Not testable here:** a real iPhone, and a real class.

## Rejected
- Rebuilding all six lessons now: you asked to review the first in detail.
- One shared look for all scenes: you chose own world, same frame.
- A presenter mode: rejected 2026-11-29.
- The staircase mockup as a lesson scene: it failed the steering test.
- Loading the 3D engine from the web: breaks offline use.
