"""Copy tested code into the finished lessons.

A python block whose first line is `# cafe/x.py` or `# x.py` gets that file from
revamp/code-general. `(part n of m)` splits the file at the lines in PARTS. `(excerpt)` keeps the
lesson's text but fails if those lines are not in the file.

    python revamp/sync_code.py          rewrite the lessons
    python revamp/sync_code.py --check  fail if a lesson differs from the tested code
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CODE = ROOT / "revamp" / "code-general"
# file -> the lines that start part 2, part 3, ...
PARTS = json.loads((ROOT / "revamp" / "parts.json").read_text(encoding="utf-8"))
BLOCK = re.compile(r"```python\n# ((?:cafe/)?\w+\.py)(?: \((?:part (\d) of (\d)|(excerpt))\))?\n(.*?)```", re.S)
problems, changed = [], []


def file_body(name: str) -> str:
    text = (CODE / name).read_text(encoding="utf-8")
    return text.split("\n", 1)[1] if text.startswith("# ") else text


def fill(m: re.Match[str], lesson: str) -> str:
    name, part, count, excerpt, old = m.groups()
    if not (CODE / name).exists():
        problems.append(f"{lesson}: no file {name}")
        return m[0]
    text = file_body(name)
    if excerpt:
        want = "\n".join(x.strip() for x in old.strip().splitlines())
        have = "\n".join(x.strip() for x in text.splitlines())
        if want not in have:
            problems.append(f"{lesson}: excerpt not in {name}")
        return m[0]
    label = ""
    if part:
        starts = PARTS.get(name, [])
        if len(starts) != int(count) - 1:
            problems.append(f"{lesson}: {name} has {len(starts) + 1} parts, lesson says {count}")
            return m[0]
        for s in starts:
            if text.count(s) != 1:
                problems.append(f"{name}: part marker {s!r} found {text.count(s)} times")
                return m[0]
        cuts = [0] + [text.index(s) for s in starts] + [len(text)]
        text = text[cuts[int(part) - 1]:cuts[int(part)]].strip("\n") + "\n"
        label = f" (part {part} of {count})"
    if text.count("\n") > 24:
        problems.append(f"{lesson}: {name}{label} is {text.count(chr(10))} lines, split it")
    return f"```python\n# {name}{label}\n{text}```"


for slug in (ROOT / "revamp" / "done.txt").read_text(encoding="utf-8").split():
    path = ROOT / "content" / "lessons" / f"{slug}.md"
    old = path.read_text(encoding="utf-8")
    new = BLOCK.sub(lambda m: fill(m, slug), old)
    if new != old:
        changed.append(slug)
        if "--check" not in sys.argv:
            path.write_text(new, encoding="utf-8", newline="\n")
print("different:" if "--check" in sys.argv else "changed:", changed or "nothing")
print("\n".join(problems))
sys.exit(bool(problems) or (bool(changed) and "--check" in sys.argv))
