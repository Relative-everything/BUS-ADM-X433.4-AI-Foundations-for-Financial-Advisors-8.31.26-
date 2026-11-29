# Intent: lesson declutter and one-tab teaching
Author: Jared Winkers (instruction in chat, 2026-11-29). Date: 2026-11-29. Status: accepted.

## Problem
The served pages are taught live, and they carry text that describes the repository or explains the page's own mechanics (for example the case dialog's "Generated from CASE.md ... by scripts/build-case.mjs" notice, on 9 of 12 pages). In Session 1, 2,782 px of setup sits above the case opener, and teaching the case needs three surfaces: the lesson tab, the case tab and a dialog that covers the lesson.

## Proposed outcome
A lesson is taught from one tab, top to bottom. No visible text describes the repository or the page's mechanics. The case facts sit in a docked side panel beside the lesson. Section bodies, interactions, sources and case facts do not change.

## Affected users and systems
Learners in the live room and reading alone; the instructor presenting. The 12 served pages, `scripts/inject-case.mjs`, `scripts/build-appendix.mjs`, the case-viewer tests, `instructor-notes/`.

## Constraints
PEDAGOGY section 1 non-negotiables. Generated and versioned regions are changed at their source. Baselines move only on the instructor's instruction, asked each time (answer of 2026-11-29). Single-threaded. No PR, no merge.

## Out of scope
Merging or retiring the case pages. Rewording section bodies. Sources, chips, the live-console regions.

## Open questions
None blocking Phase 1. The wording of the PEDAGOGY 5.6 and 9.1 amendments is decided in Phase 3.
