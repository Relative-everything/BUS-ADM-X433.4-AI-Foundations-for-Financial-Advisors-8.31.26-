# Meridian: the visual system

Meridian is the visual system for the BUS ADM X433.4 course site: eight self-contained pages (the home page, the changelog and six lessons) whose five class lessons are taught live over a Zoom screen share and then used by students as reference. Build every page from these rules.

## Principles

- **One view.** The page the instructor shares is the page students work in. There is no separate presenter page and no dark theme. A **class view** button switches the same page to larger type, large answer tiles and fewer small notes (instructor decision, 2026-12-28). Dark text on a light ground is the more legible polarity, so `ink` on `page` is the only reading surface.
- **Color is a cue, so ration it.** Each role color has one job. Everything else is `ink`, `muted` and `chart-context`.
- **Text is dark, color is in fills.** Shared screens compress color detail. Set prose, labels and chart values in `ink` or `muted`. Put role color in backgrounds, bars and glyphs. Role text colors appear only on their own tint.
- **Never hue alone.** Every state has a shape or a letter as well as a color: the EvidenceChip dot, the EarnedCheck glyph, a bold lead-in on a callout.
- **Structure is orientation.** Every section has a title in the outline, minutes, and one stated finding.
- **Same software, different modules.** A student should always know they are in this course and never confuse one scene with another. The shell does the first job and the scene does the second.

## The scene frame

Every core section holds one scene in a frame, except one `ANALOGIES.md` marks "No comparison". `LESSON-DESIGN.md` at the repo root governs what goes in it; this section governs the edge.

- **Outside the frame, Meridian. Inside, the scene's own world.** The rules on this page for color, dark grounds, shadow and borders stop at the frame's edge and nowhere else. A page never takes a scene's palette.
- The frame spans the content area, past the 64-character prose column, and is at least 60% of the window's height on a desktop. On a phone it runs edge to edge and is taller than it is wide.
- Corners are `radius-md`. No border, no caption bar, no card around it.
- The section title, the finding, the real task and its buttons sit outside, in Meridian type and color. Text inside a frame is at least 16px and holds 4.5:1 on its own ground.
- **The lift** is part of the frame. It opens to its natural height below the scene. The scene shrinks by under half and stays pinned under the top bar while the lift is read, so the two are seen together and nothing scrolls inside a box.
- The focus ring inside a frame is 3px and must be visible on that scene's ground.

## Color

| Role | Tokens | Use for | Never use for |
|---|---|---|---|
| Teaching voice and action | `primary`, `primary-bg`, `on-primary` | Primary buttons, the current outline item, section badges, the emphasized marks in a figure, earned checks, H chips | Decoration, long passages of text |
| Work-along | `attention`, `attention-bg`, `attention-fill` | Timed "do this now" callouts, M chips | Emphasis, warnings, chart series |
| Caution | `caution`, `caution-bg` | Deliberately defective artifacts, failure states, compliance warnings, L chips | Timers, ordinary notes |
| Frame | `chrome`, `on-chrome`, `chrome-muted` | The app bar only | Cards, callouts, section backgrounds |
| Neutral | `page`, `surface`, `line`, `ink`, `muted` | Everything else | |
| Data | `chart-context`, `chart-1` to `chart-4` | Figures only | Interface states |

Every text token holds at least 5.3:1 on the grounds its usage note names. `chart-context` is 2.18:1 on `surface` by intent and always carries a value label in `ink`. The focus ring is a solid 2px `primary` outline with a 2px offset (5.86:1 on `page`, 6.36:1 on `surface`).

Teal means both "the teaching voice" and "done". That is deliberate: the check's shape carries completion, and one fewer hue is on screen.

## Type

Three hosted families, loaded from Google Fonts in one request, with local fallbacks so an offline page degrades instead of breaking.

- `display` and `ui` are Bricolage Grotesque. Headings use it at 26px and up; labels, buttons, chips, captions and the outline use it at 12.5 to 16px.
- `reading` is Source Serif 4. All prose is `body` (18px, 1.6) with a 64-character measure. The section finding is `finding` (21px).
- `code` is JetBrains Mono. Use it only for prompts, model output and code. It is never a label face.
- Eight sizes exist: 12.5, 14, 16, 18, 21, 26, 34, 46. Nothing is smaller than 12.5px. Write sizes in rem so browser zoom scales the whole page. Text inside an SVG drawing is the exception: its size is in the drawing's own units, set for where the labels are placed, and it scales with the figure.
- Capitals with letter-spacing are allowed only on `label` text in table headers and margin-note headings. Buttons, tabs and chips are sentence case.

## Space, radius, borders

- Spacing steps are 4, 8, 12, 16, 24, 32, 48, 72. Sections are `space-8` apart, cards pad `space-5`, controls sit `space-2` apart.
- Radii are `radius-sm` (chips, badges, callouts, bar ends), `radius-md` (cards, figures, buttons) and `radius-pill` (round glyphs).
- Borders are 1px `line`. There are no shadows.
- Callouts are full tints. Do not add a colored stripe down one side.

## Layout

- App bar across the top, outline sidebar at the left, a prose column capped at 64 characters, and a 200px margin column for sources and definitions.
- Below 1100 CSS px the outline becomes a drawer and the margin notes fold under their paragraph. A 1440px window zoomed to about 130% crosses that line, which is the intended behavior when zooming in for a class.
- At 320px everything is one column with no horizontal scroll.

## Figures

Follow the Figure component: the title is the finding, gray is context, `primary` is the subject, values are labeled in `ink`, one axis, sources with chips underneath.

## Progress

Checks are earned by committing answers, shown per section in the outline, held in memory only and labeled "this sitting". They never gate scrolling.

## Content rules that the visual system depends on

- Every factual claim carries an EvidenceChip and a footer source.
- Synthetic case material and deliberately defective artifacts are labeled where they appear.
- Served pages carry no grading, due-date, submission or LMS language, and nothing addressed to the instructor.
- No new em dashes (EDITORIAL D1).

## Mapping from the current tokens

| Current token | Current value | Meridian token | Meridian value |
|---|---|---|---|
| `--page` | #F4F4F1 | `page` | #F6F6F3 |
| `--card` | #FFF | `surface` | #FFFFFF |
| `--ink` | #16211F | `ink` | #13203A |
| `--muted` | #6F7B78 | `muted` | #535F73 |
| `--line` | #D8DAD4 | `line` | #D9DCE2 |
| `--on` | #0E5A55 | `primary` | #0B6B66 |
| `--on-bg` | #E2EDEB | `primary-bg` | #E0EFED |
| `--gold` | #8A6A12 | `attention` | #7A4E00 |
| `--gold-bg` | #F3EEDF | `attention-bg` | #FBF0D2 |
| `--warn` | #9A4B22 | `caution` | #9A3A1E |
| `--warn-bg` | #F6EAE2 | `caution-bg` | #F8E9E3 |
| `--off` | #B9BDB9 | `chart-context` | #A9B0BD |
| `--off-bg` | #E7E8E4 | `line` | #D9DCE2 |

## Where the source of truth lives

This reference describes the system. The values that ship are `tokens.css`, `typography.css` and `components.css` in `docs/design/meridian/assets/`, swept into each page's style fence by the lesson-builder skill's `restyle_sweep.py` with `--assets docs/design/meridian/assets`. Change those files and sweep; never edit inside a fence. When the skill's own `assets/` match them, the override comes out (MAINTAINING, *Shared styling*).
