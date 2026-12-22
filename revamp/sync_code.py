"""Copy tested code and saved example replies into the lessons.

A block marked by its first line (# cafe/x.py, or "(part n of m)") is replaced by the file in
revamp/code-general. Parts split at the "# --- part" position given in PARTS.

    python revamp/sync_code.py          rewrite the lessons
    python revamp/sync_code.py --check  fail if a lesson differs from the tested code
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CODE = ROOT / "revamp" / "code-general"
# file -> the line that starts part 2
PARTS = {"cafe/first_tool.py": "menu = json.dumps"}
BLOCK = re.compile(r"```python\n# (cafe/\w+\.py)( \(part (\d) of 2\))?\n(.*?)```", re.S)


def body(name: str, part: str | None) -> str:
    text = (CODE / name).read_text(encoding="utf-8")
    if text.startswith("# cafe/"):
        text = text.split("\n", 1)[1]
    if part:
        at = text.index(PARTS[name])
        text = text[:at].rstrip() + "\n" if part == "1" else text[at:]
    return text


changed = []
for path in sorted((ROOT / "content" / "lessons").glob("*.md")):
    old = path.read_text(encoding="utf-8")
    if path.stem not in (ROOT / "revamp" / "done.txt").read_text(encoding="utf-8").split():
        continue
    new = BLOCK.sub(lambda m: f"```python\n# {m[1]}{m[2] or ''}\n{body(m[1], m[3])}```", old)
    if new != old:
        changed.append(path.stem)
        if "--check" not in sys.argv:
            path.write_text(new, encoding="utf-8", newline="\n")
print("changed:" if "--check" not in sys.argv else "different:", changed or "nothing")
sys.exit(bool(changed) and "--check" in sys.argv)
