# ANALOGIES.md

The through-line of the course: one familiar thing for each AI idea, worked by hand. `LESSON-DESIGN.md` says how to choose and build one. This file says which, so no comparison is reused by accident and each session can call back to an earlier one.

**Status.** *Built* is in the page. *Accepted* is approved and not yet built. *Proposed* is a starting point for the instructor, not a decision: write three alternatives before building it. The instructor chose all 30 sections of Sessions 0.1 and 2 to 5 on 2026-12-29. The six that carry no comparison are plain or live by that choice; a build specification exists for each section (DW-367).

**Rules.** One row per core section. No two rows share a world unless the second extends the first, and then it says so. Every row names where the comparison breaks. Update the row in the same commit as the scene.

## Session 1

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s1` Opening scene | A river taking the easiest way down | Word likelihood, and what temperature does to it | Heats or cools the land, then adds a source | A river has one bed; a model scores again after every word | Built |
| `s2` Candidate rankings | The same river, from a canoe | A model writes one word at a time and cannot go back | Picks a channel at each of six forks, or lets the current pick | A canoeist can see the bank; a model has no file to look at | Built |
| `s1` Setup questions | A hotel stay: room, front desk file, notebook, own studio | New chat, custom instructions, project, memory | Leaves belongings where they will still be tomorrow | A concierge forgets by accident; memory has a switch | Built |
| `sCase` Intake summary | Packing one car for a move | A summary is a choice about what to leave behind | Loads three facts, shuts the trunk on an empty curb, then opens it on what was left out | A mover knows what was left; a summary does not say | Built |
| `s9` Same question three times | An exam hall of 100 students | Guessing pays when silence scores zero | Changes what a wrong answer costs; hands rise and fall | Students know when they are guessing | Built |
| `s13` What never enters a tool | A postcard, not a sealed letter | What you type can be read by a third party | Taps a line to black it out, taps again to undo, then turns the card over | A contract can add an envelope; firm policy decides | Built |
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
| `s0` Opening scene | One of the rows below, moved to the top | That row's idea | That row's action | That row's limit | Settled when the lesson's rebuild is planned (DW-367) |
| `s1` New chat | No comparison: shown live | A new chat starts empty | Tells Claude a fact, opens a new chat, asks for it back | Not a comparison | Accepted |
| `s2` Projects | No comparison: shown live | What is in a project stays in it | Asks the same question inside the project and outside it | Not a comparison | Accepted |
| `s3` Custom instructions | Your email signature | Written once, applied everywhere, including where it should not be | Writes a signature and finds the email it should not be on | A signature is pasted word for word; an instruction is interpreted | Accepted |
| `s4` Search and research | Pantry, corner shop, big shop | Answering from memory, a quick search, or research | Chooses one for each of three dinners | You can read the date on a tin; a model does not flag what has gone stale | Accepted |
| `s5` Connectors | One key, or the whole key ring | A connector opens whatever its login can reach | Hands over a key or the ring, then taps every door it opens | A key opens or it does not; a connector can be allowed to look and not touch | Accepted |
| `s6` Skills | No comparison: shown live | Saved steps, loaded only when needed | Runs one task without the skill and with it, side by side | Not a comparison | Accepted |
| `s7` Incognito | Paying cash | Less is kept, not nothing | Pays cash, then taps what still exists afterwards | A shop's footage is the shop's; here the retention period is published | Accepted |
| `s8` Memory | The doctor's chart, with no medical content | Notes kept about you between chats, which you can read and correct | Asks to see the chart and has a wrong line corrected | A doctor writes with care and a duty to you; memory is automatic and can be wrong | Accepted |

## The clients since 2026-12-28

Sessions 2 to 5 have a new client in `sCase` and the sections that use one. The scenes and the rows below did not change; only what they carry did.

| Session | Client and question | The mistake the session turns on |
|---|---|---|
| 2 | Anita Rao: should I move some to Roth this year? | An email gives 73 as the age her withdrawals begin. The section it cites is real, and the age is not hers |
| 3 | Dana Ruiz: which one do I pay off first? | A 2024 letter says the card charges 12%. The December statement says 26% |
| 4 | Luis Ortega: what would you do? | The file carries no name and still points to him: one trade, one town |
| 5 | Ellen and James Park: do we have enough? | The words read well. The years depend on one number nobody stated |

Since 2026-12-29 the core sections of Sessions 1 and 2 also build the client's answer in steps (PEDAGOGY 5.8). The steps sit under the scenes and change no familiar thing: Session 1 in `sCase`, `s9` and `s15`; Session 2 in `sCase`, `s6b`, `s9`, `sDel`, `s10` and the close.

## Session 2

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `sCase` Anita's email (the opening scene) | A prescription bottle with someone else's name on it | A real rule can be the wrong one for this client | Turns four bottles to read the side of each label, and finds the one that is not theirs | A pharmacist checks the name; nothing checks a citation unless you do | Built |
| `s6b` Building prompts | Directions to a stranger in your town | A prompt is four things the model would otherwise guess, plus what counts as done | Sets five parts of the note and watches where the stranger ends up | A lost stranger phones you; a model guesses and sounds sure | Built |
| `s9` Seven steps | Someone else books your vacation; the learner is the traveler | Some steps wait for a person: what the client wants, the judgment, the act that cannot be undone | Tags seven jobs: they do it, they draft it, or it stays with you | A travel agent is liable for a wrong booking; software is not | Built |
| `sDel` Delegation brief | Someone sent to the corner store with a note | A brief has six parts; the one people skip is when to stop and ask | Fills six slots and sees what comes home | The person you send learns your household; a tool starts from the brief every time | Built |
| `s10` Citation failures | Four checks at the boarding gate | Four checks catch four kinds of bad citation; the last asks if it fits this client | Runs each check and sees which passenger it stops | A scanner is certain; reading a source takes judgment | Built |
| `s12d` Specification cost | The flat-pack manual | Time on the brief can save rework, or be wasted | Builds a shelf and a wardrobe, reading the manual first or not; shown after the first vote, with no right answer | Taking a wardrobe apart costs an hour; a second draft costs seconds | Built |

The bottle is the lesson's first screen, so it is also the opening scene. The four look-back questions come straight after it, and its Claude step closes section 01.

## Session 3

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s1` Opening scene | One of the rows below, moved to the top | That row's idea | That row's action | That row's limit | Settled when the lesson's rebuild is planned (DW-367) |
| `sCase` Dana's meeting | Pass it down the line | Each hand-off keeps the general and drops the specific | Sets the number of hands and reads what arrives; every hand drops the same kind of detail | The party game mishears at random; a summary's loss is systematic | Accepted |
| `s4` Retrieval | The dog that fetches by smell | Search returns what is worded alike, not what is current or right | Rewords the question; the dog brings different papers | A person could read the date on the letter; neither the dog nor similarity can | Accepted |
| `s6` Grounding | The sat-nav with an old map | Two failures remain: an old source, and a good source misread | Sets the date of the map and drives, then drives again on a current one | A sat-nav follows its map; a model can add a road that is on no map | Accepted |
| `s10` Note-taker | Autocorrect | A note-taker writes the likely thing, not the said thing; each rule stops one kind of fault | Switches on three of five rules and types again | Autocorrect obeys a switch; a model can ignore a rule | Accepted |
| `sOff` Files you already have | Spot the difference, with the real letter | A silent edit is nearly impossible to find; ask for changes marked | Hunts three edits by eye, then marks them; one was never asked for | The page holds both versions; with a real file you have that only if you asked | Accepted |
| `s15` Verification effort | The blind-spot light in the side mirror | A citation is a handle to pull, and it also reads as finished work | Chooses "glance" or "go on the light" six times; shown after the first vote, with both safety figures | It is flipped: a dark light feels safe, a present footnote feels safe. And the light makes driving safer overall | Accepted |

## Session 4

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s0` Opening scene | One of the rows below, moved to the top | That row's idea | That row's action | That row's limit | Settled when the lesson's rebuild is planned (DW-367) |
| `sCase` Luis's file | Who in a small town is Client A? Faces turn away as clues are left in | A file with the name replaced can still point to one person | Chooses which details stay and watches how many faces are left | The board has a few faces; real data narrows millions, with lists you cannot see | Accepted |
| `s1` The rules | One party, three rulebooks | Several existing rules can cover one act | Taps what happened and predicts which rulebooks it touches | Neighbours settle things by talking; a regulator reads the record | Accepted |
| `sRSP` Two clocks | A lost bank card, as a short opener only | Two clocks bind two parties, and each starts on becoming aware | Chooses when to phone the bank, then marks the two real clocks on a plain timeline | The lost card has one person and one clock | Accepted |
| `s7` The record | The receipt at the returns desk | A record needs the prompt, the model, the date and the output | Taps the missing part that gets the return refused | A return goes through or it does not; a full record makes a re-run possible, not identical | Accepted |
| `s5` Injection | A fake message from "your boss", read by the assistant | Whoever writes a document can try to command the assistant that reads it | Sets what the assistant may do, then asks it to summarize the inbox | You would phone your boss; the assistant has nobody to phone | Accepted |
| `s9` Firm policy | No comparison, by the instructor's choice | A clause holds only if someone could check it | Reads six clauses beside what an examiner could check: a plain module with one graphic | Not a comparison | Accepted |

## Session 5

| Section | Familiar thing | AI idea | The learner | Breaks at | Status |
|---|---|---|---|---|---|
| `s0` Opening scene | One of the rows below, moved to the top | That row's idea | That row's action | That row's limit | Settled when the lesson's rebuild is planned (DW-367) |
| `sCase` The Parks' page | Your phone updated overnight | The tool you use may change with none of your steps changed; a saved test shows it | Runs three daily tasks before and after, and finds what changed | A phone tells you it updated; a chat product may not | Accepted |
| `s1` Retirement | No comparison, by the instructor's choice | Every model has an end date | Marks which of a firm's tools are hit, and when, on a plain calendar | Not a comparison | Accepted |
| `s5` Measure it | Two shelves, with and without the instructions | A tool is sometimes faster and sometimes a waste of time, so time it | Guesses the time, builds a shelf and a wardrobe each way, reads the clock | Instructions do not improve each year; the tools do | Accepted |
| `s7` Eight moments | No comparison, by the instructor's choice | Which part a tool can draft, and which is only yours | Sorts eight moments of the Parks' meeting | Not a comparison | Accepted |

Discussions, polls, worksheets and administrative sections need no scene unless one makes the argument sharper. As of 2026-12-25 those are Session 0.1 `s9` to `s11`, Session 2 `s12`, Session 3 `s16`, Session 4 `sD` and Session 5 `sE5`. Every other core section has a row above.
