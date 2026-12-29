# WHY.md

Why the lessons are built the way they are. Each row is a choice the instructor made in December 2026, with the reason in the instructor's words (spelling tidied), what it replaced, where the rule lives and how far it reaches. Read it before proposing to change one. The rule itself is in the file named; this page holds only the reason.

**Reach.** *All*: a rule for every lesson. *At rebuild*: a rule for every lesson, applied to each when it is rebuilt; today only Session 1 has it. *Now*: already on all six pages.

Session 1 was brought to the reference standard on 2026-12-29. Whether it is signed off as the lesson to copy is the instructor's word, and this file does not record one.

## Teaching

| Choice | Why | Replaced | Lives in | Reach |
|---|---|---|---|---|
| One familiar thing per AI idea, worked by hand | Chosen after trying three working mockups: the two that are steered were kept, the one that is watched was dropped. Lessons kept drifting back to text | Choosing a component type first | LESSON-DESIGN 1 to 3; `ANALOGIES.md` | All |
| Everyday life first, then planner examples, then the occasional famous demonstration. No spectacle | "If they have to comprehend vacuum chambers, that takes cognitive effort away from the topic at hand" | An idea bank led by famous demonstrations | LESSON-DESIGN 2 | All |
| The comparison must be accurate; simplifying is fine. Each chosen scene is red-teamed against research before it is final | "I do not want to entirely sacrifice accuracy for understanding" | Choosing on appeal | LESSON-DESIGN 2; REFERENCE rules 10 and 11 | All |
| A tap or a pick counts as steering when each one changes what the learner is watching and can be undone | The instructor's answer on 2026-12-29, after choosing a click on the trunk over a slider | "Continuously" as the only test | LESSON-DESIGN 3 | All |
| A section may have no comparison | The firm policy "doesn't need the teaching comparison: just make that a factual module with a graphic" | A scene in every section | LESSON-DESIGN 4; `ANALOGIES.md` | All |
| No unproven claim on a page | "If it is not proven why even include it" | Session 5's "felt faster is not faster" | DW-374 | All |
| Scenes are never locked. The main scene opens the lesson and the client follows | "I want them to be interactive and draw people in; a lock stops that" | Scenes that opened after an answer; the client file first | LESSON-DESIGN 4 | All |
| How to work a scene is obvious from the object | The trunk slider was "confusing": "make it obvious you have to click on the trunk" | A slider moved to Shut and back | Session 1's car scene; REFERENCE rule 5 | All |
| Scenes and words in view are protected; cut text is banked | Earlier trims removed pictures by accident (Session 4 fell from 18 to 5) | No protection | LESSON-DESIGN 7 and 8; `scripts/scenes-baseline.json` | All |
| No sound in scenes for now | "Audio is just too risky in a live class through Zoom"; and "don't rule out sound, just not yet" | A tune-tapping scene | LESSON-DESIGN 6 | All |

## Live Claude

| Choice | Why | Replaced | Lives in | Reach |
|---|---|---|---|---|
| No mini games. Every core section with a scene ends in a Try it out | "Make sure that this repo does not turn into mini games"; class feedback asked for more live Claude time | Live Claude in 2 of 7 Session 1 sections | LESSON-DESIGN 4; PEDAGOGY 3.18 | All |
| Predict, send, check, in the learner's own Claude | Accepted as a plan; the instructor asked that it be "simple to do" and fit the look of the page | The page's key console; a chat box in the page | MAINTAINING, *The lesson kit* | All |
| The reason for each Try it out is written down with its sources | The instructor asked for "the rationale behind every single try it out along with sources" | Nothing | `TRY-IT-OUT.md` | All |
| Session 1's core runs about 70 minutes | The instructor chose all eight in class over four in class and four alone | A 60-minute core | PEDAGOGY 4 | Session 1. The other sessions' minutes are set in their rebuild plans |

## Feedback and control

| Choice | Why | Replaced | Lives in | Reach |
|---|---|---|---|---|
| Right, wrong and why on the answer itself, behind an *i*, for right answers too | "Ideally without text on the page"; the *i* "rewards curiosity" | A line of text naming one mistake | LESSON-DESIGN 5 | At rebuild |
| Amber for a choice that works, with a catch | Red would teach something false and green would hide the catch (the session's reason, accepted) | Red and green only | LESSON-DESIGN 5 | At rebuild |
| Everything resets, with a bare circular arrow | "In a real class it would be bad if I couldn't go back" | No reset on most activities | LESSON-DESIGN 4 | At rebuild |

## The page

| Choice | Why | Replaced | Lives in | Reach |
|---|---|---|---|---|
| One uniform, app-like page; each scene its own world in its own frame | The text "looks old and sloppy, too much like plain text on a page, not like real professional-grade educational software" | The earlier text look | LESSON-DESIGN 6; the lesson kit | At rebuild |
| Class view on the same page | The instructor wanted a simpler, larger style "when I am doing the live presentation in class" | A separate presenter page | LESSON-DESIGN 4 | At rebuild |
| Built for a Zoom screen share run by the instructor first, a learner alone second. No projector | "I would rather have it work best in class and second best on their own" | Projector checks | LESSON-DESIGN 10; REFERENCE rule 2 | All (the setup page is worked alone) |
| Core, Standard and Advanced buttons, an Add button per appendix section, drag to reorder. No toggle switches | The old control could not be found; switches "seem too old fashioned" | A depth row far down the page | PEDAGOGY 3.13 | At rebuild |
| Every H, M or L tag opens its source | "To be able to know what source is referencing which confidence tag" | A source list with no link from the tag | MAINTAINING | Now |
| American spelling | The instructor's choice between two rules that disagreed | British spelling | EDITORIAL B8 | At rebuild for pages; now for guidance files |

## Clients

| Choice | Why | Replaced | Lives in | Reach |
|---|---|---|---|---|
| One short client per session: about ten lines, one question | The case files were "way too much text and too complex"; students new to planning "will never remember one family of any complexity" | One family across the course | `CLIENTS.md`; PEDAGOGY 5 | Now |
| The core sections build the client's answer in steps; the full answer opens at the last | Each module, or two to four of them, should be "skills that are used to solve the client problem" | The full answer in section 01 | PEDAGOGY 5.8 | All. Built in Sessions 1 and 2 |

## How the lessons fit together

| Choice | Why | Replaced | Lives in | Reach |
|---|---|---|---|---|
| Cohesion comes first: Sessions 1 to 5 build one line, each section leads to the next, and inside a section the scene leads to the detail and then to the Try it out | "Each module cannot just be good"; the setup page stands alone | Sections judged one at a time | The rebuild plan; a check is being designed (DW-386) | All |
| A new feature reaches an older lesson when that lesson is rebuilt | "I don't like how it is a mix of old and updates" | Partial retrofits | `docs/deferred-work.md`, *Start here* | All |
