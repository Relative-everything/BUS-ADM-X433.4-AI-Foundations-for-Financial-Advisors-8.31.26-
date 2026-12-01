#!/usr/bin/env python3
"""Render CHANGELOG.md into changelog/index.html so the live site serves a
styled page rather than raw markdown. No dependencies, no build step: run it
whenever CHANGELOG.md changes, then commit both files.

    python3 scripts/build-changelog.py           # write the page, then sweep its style fence
    python3 scripts/build-changelog.py --check   # exit 1 if the page is stale; writes nothing

Without the skill, a write carries the committed page's style fence over, and
refuses (exit 2) when there is none to carry. scripts/test-build-changelog.py
tests all of this.

Handles the subset of markdown the changelog actually uses: h1/h2/h3, hr,
bullet lists, tables, bold, inline code, and links.
"""
import html
import pathlib
import re
import os
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "CHANGELOG.md"
OUT = ROOT / "changelog" / "index.html"


def inline(text):
    text = html.escape(text, quote=False)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', text)
    return text


def render(md):
    out, i, lines = [], 0, md.split("\n")
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("### "):
            out.append(f"<h3>{inline(ln[4:])}</h3>")
        elif ln.startswith("## "):
            out.append(f"<h2>{inline(ln[3:])}</h2>")
        elif ln.startswith("# "):
            out.append(f"<h1>{inline(ln[2:])}</h1>")
        elif ln.strip() == "---":
            out.append("<hr>")
        elif ln.lstrip().startswith("|"):
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                rows.append(lines[i].strip())
                i += 1
            cells = [[c.strip() for c in r.strip("|").split("|")] for r in rows]
            body = [r for r in cells if not all(set(c) <= set("-: ") for c in r)]
            if body:
                head, rest = body[0], body[1:]
                t = ["<table><thead><tr>"]
                t += [f"<th>{inline(c)}</th>" for c in head]
                t.append("</tr></thead><tbody>")
                for r in rest:
                    t.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
                t.append("</tbody></table>")
                out.append("".join(t))
            continue
        elif ln.lstrip().startswith("- "):
            items = []
            while i < len(lines) and (lines[i].lstrip().startswith("- ") or
                                      (lines[i].startswith("  ") and lines[i].strip() and items)):
                if lines[i].lstrip().startswith("- "):
                    items.append(lines[i].lstrip()[2:])
                else:
                    items[-1] += " " + lines[i].strip()
                i += 1
            out.append("<ul>" + "".join(f"<li>{inline(x)}</li>" for x in items) + "</ul>")
            continue
        elif re.match(r"\s*\d+\.\s", ln):
            # Ordered lists. Same shape as the bullet branch above: a numbered
            # line opens an item, an indented continuation line extends it.
            # Without this branch every numbered line falls through to the
            # paragraph case and a "do these in order" list renders as a wall
            # of paragraphs with the numbers stranded inside the prose.
            items = []
            while i < len(lines) and (re.match(r"\s*\d+\.\s", lines[i]) or
                                      (lines[i].startswith("  ") and lines[i].strip() and items)):
                if re.match(r"\s*\d+\.\s", lines[i]):
                    items.append(re.sub(r"^\s*\d+\.\s+", "", lines[i]))
                else:
                    items[-1] += " " + lines[i].strip()
                i += 1
            out.append("<ol>" + "".join(f"<li>{inline(x)}</li>" for x in items) + "</ol>")
            continue
        elif ln.strip():
            para = [ln]
            i += 1
            while i < len(lines) and lines[i].strip() and not re.match(r"\s*([-#|]|\d+\.)", lines[i]):
                para.append(lines[i])
                i += 1
            out.append(f"<p>{inline(' '.join(x.strip() for x in para))}</p>")
            continue
        i += 1
    return "\n".join(out)


TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Changelog · BUS ADM X433.4</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
/* STYLE:BEGIN managed-by=restyle_sweep.py */
/* STYLE:END */
</style>
<style>
*{box-sizing:border-box}
body{margin:0;background:var(--page);color:var(--ink);font-family:"Source Serif 4",Georgia,serif;font-size:17px;line-height:1.6}
.wrap{max-width:840px;margin:0 auto;padding:clamp(40px,6vw,72px) clamp(20px,5vw,48px) 72px}
h1,h2,h3{font-family:"Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.022em;margin:0}
h1{font-size:clamp(30px,5vw,46px);font-weight:700;line-height:1.05}
h2{font-size:clamp(20px,2.6vw,26px);font-weight:600;margin:46px 0 4px;padding-top:14px}
h3{font-size:17px;font-weight:600;margin:26px 0 2px;color:var(--on)}
p{margin:12px 0;max-width:68ch}
ul,ol{margin:10px 0;padding-left:22px;max-width:68ch}
ol li{padding-left:4px}
li{margin:7px 0}
hr{border:none;border-top:1px solid var(--line);margin:40px 0 0}
code{font-family:"JetBrains Mono",monospace;font-size:.87em;background:var(--off-bg);padding:2px 5px;border-radius:4px}
a{color:var(--on)}
table{border-collapse:collapse;margin:16px 0;font-size:14.5px;width:100%;display:block;overflow-x:auto}
th{text-align:left;font-family:"JetBrains Mono",monospace;font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:var(--muted);border-bottom:1.5px solid var(--line);padding:7px 10px}
td{padding:7px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.eyebrow{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.17em;text-transform:uppercase;color:var(--on);font-weight:500;margin-bottom:12px}
.back{display:inline-block;margin-bottom:26px;font-family:"JetBrains Mono",monospace;font-size:11.5px;letter-spacing:.05em;text-decoration:none;color:var(--on)}
.back:hover{text-decoration:underline}
footer{border-top:1px solid var(--line);margin-top:56px;padding-top:22px;font-size:13.5px;color:var(--muted)}
@media (prefers-reduced-motion:reduce){*{animation-duration:.001ms!important;transition-duration:.001ms!important}}
:focus-visible{outline:2.5px solid var(--on);outline-offset:3px;border-radius:4px}
</style>
</head>
<body>
<div class="wrap">
<a class="back" href="../">&larr; Course hub</a>
<div class="eyebrow">BUS ADM X433.4 &middot; UC Berkeley Extension</div>
__BODY__
<footer>
<p>Generated from <code>CHANGELOG.md</code> by <code>scripts/build-changelog.py</code>. Regenerate and commit both files whenever the changelog changes.</p>
</footer>
</div>
</body>
</html>
"""


ASSETS = ROOT / "docs" / "design" / "meridian" / "assets"


def find_sweep():
    """Locate the skill's restyle_sweep.py, or None if the skill is not installed.

    The same order as scripts/verify-style.mjs, so the two scripts cannot
    disagree about which copy of the skill they ran (DW-080). First match wins,
    and a candidate counts only if it is a file:

      1. RESTYLE_SWEEP          a direct path to restyle_sweep.py
      2. LESSON_BUILDER_SKILL   the skill root; scripts/restyle_sweep.py under it
      3. ~/.claude/skills/synced/interactive-lesson-builder/scripts/restyle_sweep.py
      4. ~/.claude/skills/interactive-lesson-builder/scripts/restyle_sweep.py

    Keep this list in step with CANDIDATES in verify-style.mjs.

    Every candidate is normalised the same way verify-style.mjs normalises its
    (DW-169): a trailing slash is stripped, and the path given is resolved to
    its REAL path before anything is joined under it. pathlib accepted a
    trailing slash that Node's statSync rejected, and a ".." after a symlinked
    component resolved physically here and lexically there, so the two scripts
    could run two copies of the skill. A path that does not exist keeps its
    stripped spelling.
    """
    P = pathlib.Path

    def real(p):
        q = p.rstrip("/") or p
        return P(os.path.realpath(q)) if os.path.exists(q) else P(q)

    candidates = []
    sweep = os.environ.get("RESTYLE_SWEEP")
    if sweep:
        candidates.append(real(sweep))
    skill = os.environ.get("LESSON_BUILDER_SKILL")
    if skill:
        candidates.append(real(str(real(skill) / "scripts" / "restyle_sweep.py")))
    candidates += [
        real(str(P.home() / ".claude/skills/synced/interactive-lesson-builder/scripts/restyle_sweep.py")),
        real(str(P.home() / ".claude/skills/interactive-lesson-builder/scripts/restyle_sweep.py")),
    ]
    for c in candidates:
        if c.is_file():
            return c
    return None


FENCE_OPEN = "/* STYLE:BEGIN managed-by=restyle_sweep.py */\n"
FENCE_CLOSE = "/* STYLE:END */"
FENCE_RE = re.compile(re.escape(FENCE_OPEN) + r"(.*?)" + re.escape(FENCE_CLOSE), re.S)


def committed_fence():
    """The STYLE fence content of the page as it stands on disk, or "" if none."""
    if not OUT.exists():
        return ""
    m = FENCE_RE.search(OUT.read_text(encoding="utf-8"))
    return m.group(1) if m else ""


def page_with_fence(fence):
    """The page CHANGELOG.md renders to, with the given STYLE fence content."""
    body = TEMPLATE.replace("__BODY__", render(SRC.read_text(encoding="utf-8")))
    return body.replace(FENCE_OPEN + FENCE_CLOSE, FENCE_OPEN + fence + FENCE_CLOSE, 1)


def check():
    """--check: does the served page match CHANGELOG.md? Writes nothing, never sweeps.

    The fence is taken from the committed page, so this checks the body against
    its source with or without the skill; verify-style.mjs checks the fence.
    Exit 0 on a match, 1 on a difference.
    """
    want = page_with_fence(committed_fence())
    have = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    if have == want:
        print(f"OK    {OUT.relative_to(ROOT)} matches {SRC.name}")
        return 0
    print(f"STALE {OUT.relative_to(ROOT)} does not match {SRC.name}; run python3 scripts/build-changelog.py")
    return 1


def main():
    if not SRC.exists():
        sys.exit(f"missing {SRC}")
    if "--check" in sys.argv[1:]:
        sys.exit(check())
    OUT.parent.mkdir(parents=True, exist_ok=True)

    # The template carries an EMPTY managed fence, which only restyle_sweep.py can
    # fill. Regenerating without sweeping would leave the fence stale and turn
    # verify-style.mjs red on a page whose source is perfectly correct. With the
    # skill, write and sweep. Without it, carry the committed page's fence over
    # (D-062, D-155) rather than write an empty one, and refuse when there is no
    # fence content to carry.
    sweep = find_sweep()
    if sweep is None:
        kept = committed_fence()
        if not kept.strip():
            print(f"ERROR  restyle_sweep.py was not found and {OUT.relative_to(ROOT)} has no style")
            print("       fence to carry over, so nothing was written. Install the")
            print("       interactive-lesson-builder skill, or set RESTYLE_SWEEP (the path of")
            print("       restyle_sweep.py) or LESSON_BUILDER_SKILL (the skill root), and rerun.")
            sys.exit(2)
        OUT.write_text(page_with_fence(kept), encoding="utf-8")
        print(f"wrote {OUT.relative_to(ROOT)} from {SRC.name}")
        print("NOTE   restyle_sweep.py was not found, so the style fence was carried over")
        print("       from the committed page unchanged. It is current unless the style sheets")
        print("       in docs/design/meridian/assets changed; verify-style.mjs checks that.")
        return

    OUT.write_text(page_with_fence(""), encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)} from {SRC.name}")
    # The style sheets the sweep inlines are the REPOSITORY's copy, not the skill's
    # (D-120, the Meridian restyle): the restyle lands here first and the skill is
    # brought into line afterwards. scripts/verify-style.mjs passes the same
    # --assets path; keep the two in step. Remove the override from both when the
    # skill's assets/ match docs/design/meridian/assets again.
    r = subprocess.run([sys.executable, str(sweep), str(ROOT), "--assets", str(ASSETS)],
                       capture_output=True, text=True)
    tail = [l for l in r.stdout.splitlines() if l.startswith(("WROTE", "summary"))]
    for l in tail:
        print(f"  sweep: {l}")
    if r.returncode not in (0, 1):
        print(f"WARNING  restyle_sweep.py exited {r.returncode}; check the fence by hand")
    # exit 1 from the sweep is EXPECTED here: it reports the two generated
    # fragments that must stay fenceless. verify-style.mjs is the wrapper that
    # knows that and is the check to trust.


if __name__ == "__main__":
    main()
