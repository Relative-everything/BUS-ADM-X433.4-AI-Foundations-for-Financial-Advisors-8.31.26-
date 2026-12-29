# Plan: each confidence tag opens its source

From: the instructor's message of 29 December 2026. Tier: Lite. Status: accepted 29 December 2026, "Accept for all six lessons".

## What you get

- Click an H, M or L tag and the Sources panel opens beside the lesson, scrolled to that tag's source, which is highlighted. The source's own web link is there.
- "Back to the tag" returns you to where you were. On a phone, where the panel covers the lesson, it also closes the panel.
- Tags are underlined so they read as links. Enter works from the keyboard. It works in class view, wherever a tag is showing.
- All six lessons: 0.1 and 1 to 5. No text is added to the page in view.

"The sources at the end" now sit in the side panel in every lesson, so that is where the tags lead.

## What I found

| | Count |
|---|---|
| Tags on the six pages when they load, legends left out | 674 |
| Already carry the key of a listed source | 672 |
| Have no listed source | 2, both Session 2: the zero-shot, one-shot and few-shot definitions |

A working copy opened the right source for all 672, at desktop and phone size. Tags that appear after an answer use the same code.

**General knowledge.** Your exception is not needed today: every tag except those two already has a source, model facts included, so all of them get links. A tag with no source would stay a plain label. PEDAGOGY section 1.2 says every tagged claim must have a source, so I recommend leaving that rule as it is: general knowledge that needs no source needs no tag.

## The work

1. Add `source-links.js` and its styles to `docs/design/meridian/assets/`. `scripts/build-outline.mjs` writes the script into all six lessons, beside the outline. The styles go in `components.css`. It reads the keys already on the tags, so a rebuilt lesson gets working links with nothing typed by hand.
2. Session 2: add a source record for Brown et al. (2020), *Language Models are Few-Shot Learners*, arXiv 2005.14165, after I read it again, and key both tags to it.
3. Add `scripts/test-source-links.mjs`: clicks every tag on every lesson and fails if one opens the wrong source, or none.
4. Records: MAINTAINING, EDITORIAL (A15 note), CHANGELOG and its page, DECISIONS, the work list, the generated source reports, and the change folder.
5. Full checks, screenshots at desktop and phone width, one fresh reviewer, then a pushed branch. No merge.

**Files:** the six `session-*/index.html`; `docs/design/meridian/assets/source-links.js` and `components.css`; `docs/design/meridian/test-outline.mjs` if its region version is pinned; `scripts/build-outline.mjs`; `scripts/test-source-links.mjs`; `SOURCES.md`, `BIBLIOGRAPHY.md` and other generated source files; the records above; `index.html` and `changelog/index.html` only where the shared style sheet is copied into them.

**Order:** "Add live Claude practice to modules" is editing the repository. I start from its finished branch, so the two do not collide.

## Limits and risks

- **A link shows which source a tag names. It does not prove that the source says what the sentence says.** I have not checked the 672 claims against their sources. The links make a wrong pairing easier to spot.
- **Some tags and sources show different letters.** 38 tags are rated differently from their source, usually M against a source marked H. That can be right: the tag rates the claim, the list rates the source. Students will now see both. I would leave the ratings alone and give you the list.
- **14 tags on Session 4's flip cards** open by mouse or touch only, because a link cannot sit inside a button. Fix at that lesson's rebuild.
- **Riskiest step:** the shared style sheet reaches every page. The style check and screenshots cover it.
- **Not chosen:** a jump to the foot of the page (the list is no longer there, and you would lose your place); a pop-up on each tag (a second copy of each source); links typed by hand (lost at each rebuild).
