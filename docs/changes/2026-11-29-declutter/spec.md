# Spec: lesson declutter and one-tab teaching
From: intent.md. Date: 2026-11-29. Status: accepted.

## Requirements
R1. No served page shows a repository file name, script name or build description to a reader, except where the file is the subject taught (SKILL.md, readme.txt).
R2. No served page carries a line addressed to the instructor; the 4 found (Session 2 x2, Session 3, Session 4) are moved to `instructor-notes/`.
R3. Lesson openings carry title, summary, objective, the pacing tiles with the depth control, and the work-along; the paragraphs explaining the page's architecture are removed.
R4. Appendix contents is one closed row placed after the case opener; its cards are inside it.
R5. The footer minute table is inside a closed row (PEDAGOGY 7 keeps it on the page); the footer disclaimers are merged to two lines per page, keeping the synthetic and deliberately-defective labels (PEDAGOGY 1.4, 1.5).
R6. Case pages show model and capture date on captured outputs; the prompt hash moves to hover, except on Case 5.
R7 (Phase 2). The case facts open in a docked, non-modal panel with Facts, Map and Terms tabs; the glossary is the Terms tab.
R8 (Phase 3). The finished deliverable appears behind the reveal of each lesson's case opener, generated from the case page, with a check that the two agree.

## Design
Decisions made by the instructor on 2026-11-29 through the question tool: heavy cut; layout B (one tab); instructor lines to notes; glossary to panel tab, fold minute table, hide prompt hashes, merge footer disclaimers. Mockups: https://claude.ai/artifact/S3VaLgs8WJPLuGsjJJaRZv

## Flagged concerns
1. Important. `scripts/editorial-baseline.json` and `verify-stamps` may encode the current stamp or intro wording. If a baseline would move, stop and ask.
2. Important, Phase 3. PEDAGOGY 5.6 and 9.0/9.1 assume a separate case tab; the amended sentences and a section 13 entry need the instructor's approval of the text.
3. Nit. The glossary stays in place until Phase 2, because the panel tab does not exist before then.
4. Not yet verified at acceptance: that the lesson-builder skill's validators run in this container, and whether `recapture.mjs` depends on the visible hash label format.
