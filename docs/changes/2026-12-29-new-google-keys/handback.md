# Handback: a new Google key gets an answer in Sessions 1 and 4
Branch: claude/project-thread-dh1t9x, on top of claude/project-thread-o35xj6 at `f4fad06`. Change: docs/changes/2026-12-29-new-google-keys/. Tier: Lite. Status: verified with mocked Google replies; the real-key check is the instructor's (DW-384).

## Summary
A brand new Google key could connect in the live-model box and then fail on every prompt, because the box chose a 2.5 model that Google keeps for earlier users. The box now prefers Gemini 3.5 Flash-Lite and puts 2.5 last. If Google refuses the chosen model, it moves once to the next. The new tests failed on the old code (32 of 167 checks) and all 167 pass now. The change is the same bytes in both sessions.

## What changed
- A Google key connects to Gemini 3.5 Flash-Lite, then 3.6 Flash, 3.8 Flash, 3.1 Flash-Lite, any other Flash model, and 2.5 last.
- If Google refuses the chosen model, the box moves once, sends the prompt again and says: "Google does not offer [model] to this key. Now using [model]."
- A 401 from Google says a new key can take a minute to start working.
- Models that think before answering get at least 2,048 tokens, so the birthday exercise does not come back empty.
- The box asks Google for its whole model list, not the first page, and leaves out the Omni video model.
- Session 1, Appendix A6: a changed temperature goes to an older Flash-Lite, named on the row, because newer Gemini models ignore the setting.
- The Claude key path and the captured outputs are unchanged.

## What to watch for: the real-key check
Do this on the live site after the merge, and before the first class.
1. Open https://aistudio.google.com/apikey and sign in with a Google account that has never used Gemini's API. An account that used a 2.5 model before would not test the fault.
2. Accept the terms. Google makes a first project and key for a new user; otherwise press **Create API key**. Copy the key. Do not set up billing.
3. Session 1, section 03: in **Live model, optional**, press **Set up**, paste the key, press **Connect**. Expect "Connected · gemini-3.5-flash-lite". If it says a new key can take a minute, wait and connect again.
4. Under **Send your own prompt**, type "Say hello." and press **Send**. Expect an answer, with the model's name below it.
5. In the birthday task just below, press the run button three times. Expect rows marked live.
6. Press **Advanced** in the top bar and go to Appendix A6. Set the live temperature to 0 and press **Generate**. Expect the row to name gemini-3.1-flash-lite.
7. Session 4, top of the page: press **Set up**, paste the key, **Connect**, **1 · See the request**, **2 · Send**. Expect an answer, and the same model in the request.
8. Press **Forget the key** in both.
If a step fails, send the exact words on the page, never the key.

## How to read the result
A mocked reply shows what the page does with an answer, not what Google will answer. Google's rules were read on its own pages on 2026-12-29; `plan.md` holds the links and confidence tags.

## Verification output
- `node scripts/test_live_console.js`: tests on the old code `135 passed, 32 failed`; now `167 passed, 0 failed`.
- `LM` and `LMSTYLE` fences: each md5 pair matches between Sessions 1 and 4.
- The in-repo battery in MAINTAINING.md: every script exited 0, among them `test-lesson-scenes` 373 of 373 and 102 of 102 on phone, `test-reference` 160 of 160, `test-marks` 2476 of 2476, `verify-browser` 0 failures.
- `validate_lesson.py` and `validate_dom.js` (with jsdom): pass on all six lessons.
- No storage call in any page; the two model hosts appear only in Sessions 1 and 4.
- Screenshots of the box after a refused model, both sessions, at 1366 and 390 px: nothing cut off or overlapping.
- Not run: a real Google key, a real phone, a Zoom share.

## Self-review findings
Important: none.
Nits (2 of 2):
- The line "up to 700 tokens back" is loose when a thinking model answers, whose ceiling is 2,048 including its thinking. It was already so for some Claude models. Lesson wording was out of scope.
- In Appendix A6 a temperature of exactly 1.0 goes to the selected model and any other value to the older one, as with a Claude key. Each row names its model.
Looked for and did not find: a retry loop (one move per connection, tested), a retry after the key is forgotten or replaced (guarded by a key comparison, not tested), a key in the page or in an address, any request to the other vendor.

## Rejected options
- Gemini Helium as the default: it thinks at "high" by default, and the exercises have short limits.
- Hiding the 2.5 models: earlier users may still call 2.5 Flash-Lite.

## Flags
### Blocking
None.

### Non-blocking
- Departure from the plan: the existing model-list check also gained a clause that Omni is left out. The plan said only the two default-model checks would change.
- Google does not say whether a new key's request to 2.5 Flash is refused or routed since 1 December 2026. The fix works either way.
- DW-339, the birthday result's wording after one failed live call, is untouched.

## Next session should
1. Merge the Session 1 branch first, then this one; if this pull request still points at that branch, change its base to `main`.
2. After the instructor's check, close DW-384.
3. Before the term, do term-start checklist item 41.
