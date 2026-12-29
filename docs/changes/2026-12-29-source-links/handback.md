# Handback: each confidence tag opens its source
Branch: `claude/project-thread-pync6x`. Change: `docs/changes/2026-12-29-source-links/`. Tier: Lite. Status: verified.

## Summary
Every H, M and L tag that names a source, in all six lessons, now opens that source in the side panel: highlighted, with its web link and a "Back to the tag" button. The links come from the key each tag already carried, so a rebuilt lesson keeps them. Session 2's two tags with no source now name their paper. A new test clicks every tag in every lesson at three widths. No pull request, no merge.

## What changed
- Click, tap or press Enter on a tag: the Sources panel opens at that tag's source. It works in class view, after a reset and on tags drawn after an answer.
- "Back to the tag" returns to the sentence. Under 1280 px, where the panel lies over the lesson, it also closes the panel. A tag among the terms comes back to the Terms tab.
- The panel's Close button and Escape leave the lesson where it was and take the highlight away.
- Tags are underlined. The samples in the legends are not links.
- Session 2, Appendix B6: the definitions of zero-shot, one-shot and few-shot cite Brown and others (2020), read 2026-12-29. Both tags go from M to H.

## What to watch for
- Click a tag beside a figure you know. The source that opens should be the one you would cite for it. If not, the tag was keyed wrongly before this change, and it is now easy to see.
- Open a source from section 04, scroll on, and press Close. The page should not move.

## How to read the result
A link shows which source a tag names. It does not show that the source supports the sentence. The tag rates the claim and the list rates the source, so the two letters may differ: 38 do, listed in `letters-that-differ.md`.

## Verification output
Run 2026-12-29 on the branch with the Session 1 scroll fix merged in.

```
GATE
```

`verify-stamps` first reported 5 stale page dates; `--fix` wrote them and it then passed. An earlier full run, with four browser tests at once, failed one frame check ("keys curtain: the picture did not change"). The same tests passed in the two runs since. The page's scene code was not touched.

The new test was broken on purpose three ways, in copies: a tag opening the next source, a tag opening nothing, and a tap area that reaches the next line. It failed each time.

## Self-review findings
One fresh reviewer that did not build it read the first version. It had no browser. Three Important findings, all confirmed and fixed: the way back did nothing for tags among the terms; Close and Escape could scroll the lesson back to an earlier tag; from 701 to 1279 px the way back could leave the tag under the panel. Its nits were fixed too: the highlight outlived Close, the focus ring was faint on dark scenes, the test was narrower than it said, some records were ahead of the facts, and the tap area reached the next line (measured: seven tags would have opened a neighbour, and two reading links were partly covered).

Security: no request, no storage, no text from a learner is read. Looked for and did not find: a flip card turning or an outline check earned when a tag is clicked; a tag that stops being a link after a reset.

## Rejected options
A jump to the foot of the page; a pop-up on each tag; links typed by hand (reasons in `plan.md`). Changing the panel's own scripts to fix Close: the same result was reached inside the new script.

## Flags
### Blocking
None.

### Non-blocking
- 14 tags on Session 4's flip cards open by mouse or touch only, because they sit inside buttons (DW-363).
- `README.md` still says a tag may point to "a source named in the same section". No tag does now. The plan did not name README, so it was left; the clause can go.
- Departure from the plan: Session 2's two tags were raised from M to H when they gained their source (D-599).
- Departure from the plan: the plan's `test-outline.mjs` change was not needed.

## Not checked
Whether each source supports its sentence. A real phone, a Zoom screen share, a live class, a screen reader.

## Next session should
Start from this branch's head. Write new tags as before, `class="conf h"` with a `data-src` key that `SOURCES.md` lists for the lesson, and keep them out of buttons.
