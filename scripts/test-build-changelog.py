#!/usr/bin/env python3
"""Tests for scripts/build-changelog.py: its --check mode, and what it does
when the lesson-builder skill (restyle_sweep.py) cannot be found.

    python3 scripts/test-build-changelog.py

Each case copies the builder, CHANGELOG.md and changelog/index.html into a
fresh temporary tree and runs the copy there, with HOME and RESTYLE_SWEEP
pointed away from any installed skill, so the repository is never written.

  A  --check on the committed tree exits 0 and writes nothing
  B  --check after one added CHANGELOG.md line exits 1 and writes nothing
  C  a write without the skill keeps the committed STYLE fence byte for byte
  D  a write without the skill, when the committed fence is empty, exits 2
     and writes nothing

Exit 0 when all four pass, 1 otherwise.
"""
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
FENCE = re.compile(r"/\* STYLE:BEGIN managed-by=restyle_sweep\.py \*/\n(.*?)/\* STYLE:END \*/", re.S)


def tree():
    d = pathlib.Path(tempfile.mkdtemp(prefix="test-build-changelog-"))
    (d / "scripts").mkdir()
    (d / "changelog").mkdir()
    shutil.copy2(ROOT / "scripts" / "build-changelog.py", d / "scripts")
    shutil.copy2(ROOT / "CHANGELOG.md", d)
    shutil.copy2(ROOT / "changelog" / "index.html", d / "changelog")
    return d


def run(d, *args):
    env = {k: v for k, v in os.environ.items() if k not in ("RESTYLE_SWEEP", "LESSON_BUILDER_SKILL")}
    env["HOME"] = str(d / "no-home")
    env["RESTYLE_SWEEP"] = str(d / "no-such-restyle_sweep.py")
    r = subprocess.run([sys.executable, str(d / "scripts" / "build-changelog.py"), *args],
                       capture_output=True, text=True, env=env)
    return r.returncode


def page(d):
    return (d / "changelog" / "index.html").read_bytes()


def fence(b):
    m = FENCE.search(b.decode("utf-8"))
    return m.group(1) if m else None


results = []


def case(name, ok, detail):
    results.append(ok)
    print(f"{'PASS' if ok else 'FAIL'}  {name}: {detail}")


# A
d = tree(); before = page(d); rc = run(d, "--check")
case("A check on the committed tree", rc == 0 and page(d) == before,
     f"exit {rc} (want 0), page {'unchanged' if page(d) == before else 'WRITTEN'}")
shutil.rmtree(d)

# B
d = tree(); before = page(d)
with open(d / "CHANGELOG.md", "a", encoding="utf-8") as f:
    f.write("\nA line the served page does not have.\n")
rc = run(d, "--check")
case("B check after a source edit", rc == 1 and page(d) == before,
     f"exit {rc} (want 1), page {'unchanged' if page(d) == before else 'WRITTEN'}")
shutil.rmtree(d)

# C
d = tree(); kept = fence(page(d)); rc = run(d)
after = fence(page(d))
case("C write without the skill keeps the fence", rc == 0 and kept and after == kept,
     f"exit {rc} (want 0), fence {len(kept or '')} chars before, {len(after or '')} after")
shutil.rmtree(d)

# D
d = tree()
p = d / "changelog" / "index.html"
p.write_bytes(FENCE.sub("/* STYLE:BEGIN managed-by=restyle_sweep.py */\n/* STYLE:END */",
                        p.read_text(encoding="utf-8"), count=1).encode("utf-8"))
before = page(d); rc = run(d)
case("D write without the skill and no fence to keep", rc == 2 and page(d) == before,
     f"exit {rc} (want 2), page {'unchanged' if page(d) == before else 'WRITTEN'}")
shutil.rmtree(d)

print(f"summary: {sum(results)} passed, {len(results) - sum(results)} failed")
sys.exit(0 if all(results) else 1)
