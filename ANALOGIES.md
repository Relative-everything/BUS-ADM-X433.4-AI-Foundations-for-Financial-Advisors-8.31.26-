# ANALOGIES.md

The through-line of the course: one familiar thing for each AI idea, worked by hand. `LESSON-DESIGN.md` says how to choose and build one. This file says which, so no comparison is reused by accident and each session can call back to an earlier one.

**Status.** *Built* is in the page. *Accepted* is approved and not yet built. *Proposed* is a starting point for the instructor, not a decision: write three alternatives before building it.

**Rules.** One row per core section. No two rows share a world unless the second extends the first, and then it says so. Every row names where the comparison breaks. Update the row in the same commit as the scene.

## Session 1

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s1` Opening scene | A river taking the easiest way down | Word likelihood, and what temperature does to it | Heats or cools the land, then adds a source | A river has one bed; a model scores again after every word | Built |
| `s2` Candidate rankings | The same river, from a canoe | A model writes one word at a time and cannot go back | Picks a channel at each of six forks, or lets the current pick | A canoeist can see the bank; a model has no file to look at | Built |
| `s1` Setup questions | A hotel stay: room, front desk file, notebook, own studio | New chat, custom instructions, project, memory | Leaves belongings where they will still be tomorrow | A concierge forgets by accident; memory has a switch | Built |
| `sCase` Intake summary | Packing one car for a move | A summary is a choice about what to leave behind | Loads three facts, shuts the trunk on an empty curb, then opens it on what was left out | A mover knows what was left; a summary does not say | Built |
| `s9` Same question three times | An exam hall of 100 students | Guessing pays when silence scores zero | Changes what a wrong answer costs; hands rise and fall | Students know when they are guessing | Built |
| `s13` What never enters a tool | A postcard, not a sealed letter | What you type can be read by a third party | Blacks out lines, then turns the card over | A contract can add an envelope; firm policy decides | Built |
| `s14b` Your own account | A new assistant's desk under one lamp | Context: it works from what is in front of it | Moves papers and instructions into the light | A person would ask for the missing page | Built |
| `s14c` Disclosure | Stage helpers, calculator to ghostwriter, behind a curtain | When using a tool becomes something to tell the client | Draws the curtain, argues, draws it again | A person can be asked what they did | Built |
| `s15` Closing check | The day's objects on one shelf | Fluent is not the same as true | Matches each object to its idea and its breaking point | The shelf is the check | Built |

What each scene is about since 2026-12-28 (client: Frances Doyle, `CLIENTS.md`):

| Scene | Its question | Why this one |
|---|---|---|
| River | Was the estate tax exemption cut in half in 2026? | Older text said it was coming, so the usual answer is confident and false |
| Car | Which three of eight facts set her tax bill? | The IRA form stays on the curb: right for this question, and still worth raising |
| Canoe | Who does her IRA form name? | Her children are the likely word; the form says her sister Joan |
| Postcard | Which of eight lines may go to a tool? | Four public tax figures, four confidences, one of which names nobody |
| Desk lamp | The same IRA question, answered from the papers in the light | The will alone gives a sourced, wrong answer; will and form together show the conflict |
| Curtain | Which helpers would you name to Frances? | The seven helpers are unchanged |

## Session 0.1 (self-paced setup)

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s0` Opening scene | To choose: the session's strongest row below, moved up | That row's idea | That row's action | That row's limit | Proposed: the big scene opens the lesson (`LESSON-DESIGN.md` §4) |
| `s1` New chat | A freshly made hotel room (Session 1 extends it) | A new chat starts empty | Checks out and back in | Housekeeping is thorough; settings still follow you | Proposed |
| `s2` Projects | A workshop with its own tools on the wall | Files and instructions scoped to one job | Hangs a tool in one shop and looks for it in another | A workshop holds more as it grows; context does not | Proposed |
| `s3` Custom instructions | A standing order at a cafe | Rules applied to every chat | Edits the order and sees every cup change | A barista can use judgment about it | Proposed |
| `s4` Search and research | Asking a friend, or sending them to the library | Answering from memory or from a search | Slides how far the friend may go | The friend remembers the trip | Proposed |
| `s5` Connectors | A spare key to the house | A login opens every room it fits | Cuts the key's teeth and tries the doors | A house key cannot be read-only | Proposed |
| `s6` Skills | A recipe card | Reusable steps loaded when needed | Swaps a card and tastes the result | A cook improvises around a bad card | Proposed |
| `s7` Incognito | Paying cash | Less is kept, not nothing | Follows the receipt trail | The shop can still see you | Proposed |
| `s8` Memory | A diary someone else keeps about you | Saved notes outlive the chat | Tears out a page and finds the copy | You can read and edit this diary | Proposed |

## The clients since 2026-12-28

Sessions 2 to 5 have a new client in `sCase` and the sections that use one. The scenes and the rows below did not change; only what they carry did.

| Session | Client and question | The mistake the session turns on |
|---|---|---|
| 2 | Anita Rao: should I move some to Roth this year? | An email gives 73 as the age her withdrawals begin. The section it cites is real, and the age is not hers |
| 3 | Dana Ruiz: which one do I pay off first? | A 2024 letter says the card charges 12%. The December statement says 26% |
| 4 | Luis Ortega: what would you do? | The file carries no name and still points to him: one trade, one town |
| 5 | Ellen and James Park: do we have enough? | The words read well. The years depend on one number nobody stated |

Since 2026-12-29 the core sections of Sessions 1 and 2 also build the client's answer in steps (PEDAGOGY 5.8). The steps sit under the scenes and change no familiar thing: Session 1 in `sCase`, `s9` and `s15`; Session 2 in `sCase`, `s6b`, `sDel` and `s10`.

## Session 2

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s0` Opening scene | To choose: the session's strongest row below, moved up | That row's idea | That row's action | That row's limit | Proposed: the big scene opens the lesson (`LESSON-DESIGN.md` §4) |
| `sCase` Anita's email | A coin that rings true or dull | A citation can look right and be false | Drops each coin and listens | Real checking means opening the source | Proposed |
| `s6b` Building prompts | Directions to a stranger in your town | Persona, task, context, format | Removes a direction and watches where they end up | A stranger can phone you | Proposed |
| `s9` Seven steps | Railway signals | Where a person must say go | Sets signals and runs the train | A train cannot run a red; software can | Proposed: extends the built train |
| `sDel` Delegation brief | A dimmer, not a switch | How much to hand over | Turns it per task | Trust in a person grows by itself | Proposed |
| `s10` Citation failures | Gold pans and sieves | Four checks catch four kinds of error | Shakes one citation through each | A sieve never needs judgment | Proposed: extends the built sieves |
| `s12d` Specification cost | A tailor: fittings against remakes | Time spent on the brief saves rework | Adds fittings and watches the total | A second draft is nearly free | Proposed |

## Session 3

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s1` Opening scene | To choose: the session's strongest row below, moved up | That row's idea | That row's action | That row's limit | Proposed: the big scene opens the lesson (`LESSON-DESIGN.md` §4) |
| `sCase` Dana's meeting | A relay: the baton is a task | Notes only work if the next person can run with them | Hands off with parts missing | A runner sees a dropped baton | Proposed |
| `s4` Retrieval | A librarian who brings three pages | Passages, indexing, ranking | Rewrites the request; the pages change | A librarian knows the book is out of date | Proposed: carries the built date map |
| `s6` Grounding | A tent and its pegs | Sources hold an answer down in places | Pulls pegs and adds wind | Pegs hold or they do not; a source can half-support | Proposed |
| `s10` Note-taker | A water filter | Each prompt line stops one kind of fault | Fits filters in a pipe | Filters clog; prompts are ignored | Proposed: extends the built filters |
| `sOff` Files you already have | An editor with a red pen | Give it the source, and ask for changes marked, not silent | Switches the pen between red and invisible ink, then hunts the change | An editor signs the edit; a tool can say it changed nothing | Proposed |
| `s15` Verification effort | Airport screening lanes | Check hardest where a miss costs most | Moves staff between lanes | Bags do not argue convincingly | Proposed |

## Session 4

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s0` Opening scene | To choose: the session's strongest row below, moved up | That row's idea | That row's action | That row's limit | Proposed: the big scene opens the lesson (`LESSON-DESIGN.md` §4) |
| `sCase` Luis's file | A masquerade: the mask and the guest list | Pseudonymized is not anonymous | Swaps masks, then finds the list | Guests recognize a walk; so does data | Proposed |
| `s1` The rules | A shared kitchen with three owners | Several rules cover one act | Cooks one meal and sees whose rules it touched | Owners can settle it by talking | Proposed |
| `sRSP` Breach clocks | Two egg timers | 30 days and 72 hours start differently | Turns each timer at the right event | Verify every clock before class | Proposed |
| `s7` The record | A recipe another cook can repeat | Prompt, model, date, output | Hands the card over with a line missing | The same recipe still varies a little here | Proposed |
| `s5` Hidden instructions | A forged note in a stack of mail | Text the model reads can command it | Holds a page to the light | A mail clerk would find it odd | Proposed: carries the built hidden sheet |
| `s9` Firm policy | A fence with a loose board | A clause holds only if it can be checked | Leans on each board | A fence does not need reading | Proposed: extends the built clauses |

## Session 5

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s0` Opening scene | To choose: the session's strongest row below, moved up | That row's idea | That row's action | That row's limit | Proposed: the big scene opens the lesson (`LESSON-DESIGN.md` §4) |
| `sCase` The Parks' page | A favorite recipe after the oven is replaced | A model change shifts results quietly | Swaps the oven and tastes again | An oven change is something you notice | Proposed |
| `s1` Retirement | A lease with an end date | Models are retired on a schedule | Moves in and out along a calendar | A lease can be renewed | Proposed |
| `s5` Felt faster | A back road that feels quicker | Felt speed is not measured speed | Drives both and reads the clock | Traffic changes; so do tools | Proposed: carries the built race |
| `s7` Eight moments | A duet | Which part is yours and which is the tool's | Takes or gives each phrase | A duet partner listens | Proposed |

Discussions, polls, worksheets and administrative sections need no scene unless one makes the argument sharper. As of 2026-12-25 those are Session 0.1 `s9` to `s11`, Session 2 `s12`, Session 3 `s16`, Session 4 `sD` and Session 5 `sE5`. Every other core section has a row above.
