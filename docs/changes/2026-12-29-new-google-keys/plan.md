# Plan: a new Google key gets an answer in Sessions 1 and 4 (version 1, 2026-12-29)

Status: ACCEPTED by the instructor on 2026-12-29, on a decision card. Built on f4fad06, after the Session 1 work. Tier: Lite. Read against main cd4d847; code is found by its fence markers, not line numbers.

## What is wrong
Reproduced on today's pages, both sessions, with mocked Google replies (the check that ran it is now section X of `scripts/test_live_console.js`):

| Google's model list for the key | Page connects to | First prompt |
|---|---|---|
| Lists 2.5 Flash, refuses its use | gemini-2.5-flash | "That model is not available to this key" |
| No longer lists 2.5 Flash | gemini-2.5-flash-lite (first in the alphabet) | The same refusal |

## What Google says (its own pages, read live 2026-12-29)
| Fact | Tag | Page |
|---|---|---|
| Since 18 Sep 2026 the 2.5 models are limited to "users who have actively used them in the past" | H | [Release notes](https://aistudio.google.com/docs/changelog) |
| That note sends new projects to 3.5 Flash-Lite or 3.8 Flash. The models page now says Gemini Helium or 3.5 Flash-Lite | H | [Release notes](https://aistudio.google.com/docs/changelog), [Models](https://aistudio.google.com/docs/models) |
| 2.5 Flash was retired on 1 Dec 2026; requests to it route to gemini-3.5-flash-lite | H | [Deprecations](https://aistudio.google.com/docs/deprecations) |
| 2.5 Flash-Lite still runs, but needs earlier use of a 2.5 model | H | [Deprecations](https://aistudio.google.com/docs/deprecations) |
| 3.5 Flash-Lite, 3.6 Flash and 3.8 Flash have a free tier and no announced shutdown date | H | [Pricing](https://aistudio.google.com/docs/pricing), [Deprecations](https://aistudio.google.com/docs/deprecations) |
| Thinking counts against the reply's token limit. Default is minimal on 3.5 Flash-Lite, medium on 3.6 and 3.8 Flash | H | [Thinking](https://aistudio.google.com/docs/thinking) |
| From 3.5 Flash-Lite on, temperature is deprecated; normal values are silently ignored | H for the newer Interactions API; INF 85-95% for the older call this page makes, which the Deprecations page says of 3.6 Flash | [What's new in 3.6](https://aistudio.google.com/docs/whats-new-gemini-3.6), [Deprecations](https://aistudio.google.com/docs/deprecations) |
| A key made in AI Studio can answer 401 for up to a minute | H | [API keys](https://aistudio.google.com/docs/api-key) |
| The model list returns 50 models a page unless asked for more | M (search snapshot of Google's reference) | [Models API](https://aistudio.google.com/api-reference/models) |

GAP: whether a new key's request to 2.5 Flash is refused or routed since 1 December. Google says new projects cannot call the retired Gemini 4 Argon, but does not say either way for 2.5 Flash. Your real-key check settles it; the fix works in both cases.

## The change
In the shared call layer, byte-identical in both sessions:
1. **Preferred order by name:** gemini-3.5-flash-lite, 3.6-flash, 3.8-flash, 3.1-flash-lite, then any other listed Flash model, and every 2.5 model last. The dropdown and starting state use the first.
2. **One fallback.** If a Google call returns 404, move once to the next model in that order, send the same prompt again, and update the dropdown, the status and Session 4's shown request. Message: "Google does not offer [model] to this key. Now using [model]." A second refusal shows the captured output, as today.
3. **Room for thinking.** For Google models other than Flash-Lite, raise the reply limit to at least 2,048 tokens, the rule Claude models already have. Otherwise the birthday exercise, capped at 64, could come back empty.
4. **Ask for the full model list** (pageSize=1000), and leave out Omni, a paid video model with "flash" in its name.
5. **Key too new:** a 401 from Google says to wait a minute and press Connect again.
6. **Temperature panel, Session 1 Appendix A6.** On 3.5 Flash-Lite the slider would do nothing. Send varied temperatures to gemini-3.1-flash-lite when the key lists it, and name it on the row, as the page already does for Claude. Google gives 7 May 2027 as its earliest shutdown. That it still obeys temperature is INF 75-90%: it is absent from Google's list of models that deprecate it.

Why 3.5 Flash-Lite and not Helium, Google's newest: it is the replacement Google names for 2.5 Flash, it is free, and it barely thinks by default, so short answers fit the exercises' limits. Helium thinks at "high" by default.

## Tests (scripts/test_live_console.js)
Written and committed first, and shown failing on today's code, in both sessions:
- Lists 2.5 Flash, refuses it: the first prompt gets a live answer.
- Does not list 2.5 Flash: the same.
- Preferred model refused: one retry, a live answer, the plain message, and in Session 4 the shown request matches the one sent.
- Every model refused: two calls at most, then the captured output.
Also: the longer limit, the full-list request, the 401 message, and A6's model.

Expected values that change on your acceptance: "default model is gemini-2.5-flash" (sections D and U) becomes gemini-3.5-flash-lite, and the mocked list gains today's models. No other existing assertion changes. The no-key sections stay as they are.

## Files
session-1/index.html and session-4/index.html (call layer to LM v4; the dropdown line in LMBOX to v3 and LMBOX-S4 to v4); scripts/test_live_console.js; MAINTAINING.md (console section and the pairing command's version); instructor-notes/term-start-checklist.md (re-check the model order before class); docs/deferred-work.md (your real-key check); docs/next-term/DECISIONS.md; CHANGELOG.md and changelog/index.html; docs/changes/<date>-new-google-keys/; other files the repository's own generators rewrite.

## Not touched
The Claude key path (no fault found), the captured outputs, scenes, lesson wording, other sessions, DW-339 (the birthday result's wording after one failed live call).

## Risk and proof
Riskiest step: the fallback, because it sends a second request. It is limited to one per connection, only on a 404, and counts toward the page's 40 calls. Proof: the console suite, the full gate, the byte-pair check, and screenshots at desktop and phone width. Then a pull request; you say when to merge. Undo: one revert.

Weakest assumption: that 3.5 Flash-Lite stays open to new keys until class. If it closes, the order and the fallback cover it.
