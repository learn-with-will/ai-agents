"""Checks for lessons listed in revamp/done.txt: provider balance, source links, wording leftovers.

    python revamp/check_general.py [--links]
"""
import concurrent.futures
import os
import pathlib
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")
ROOT = pathlib.Path(__file__).resolve().parent.parent
NAMES = {
    "Claude": r"claude|anthropic", "OpenAI": r"openai|\bgpt\b", "Gemini": r"gemini|google",
    "Ollama": r"ollama|qwen"}
MAX_SHARE = 0.40
bad, links = [], set()
for slug in (ROOT / "revamp" / "done.txt").read_text(encoding="utf-8").split():
    text = (ROOT / "content" / "lessons" / f"{slug}.md").read_text(encoding="utf-8")
    links |= (found := set(re.findall(r"\]\((https?://[^)]+)\)", text)))
    prose = re.sub(r"```.*?```", "", text.split("---\n", 2)[2], flags=re.S)
    prose = re.sub(r"\]\([^)]+\)", "]", prose)
    count = {n: len(re.findall(p, prose, re.I)) for n, p in NAMES.items()}
    total = sum(count.values())
    print(f"{slug:24} words {len(prose.split()):5}  links {len(found):2}  {count}")
    if not found and "kind: build" not in text:
        bad.append(f"{slug}: no source link")
    if total >= 8 and max(count.values()) / total > MAX_SHARE:
        bad.append(f"{slug}: one provider has {max(count.values()) / total:.0%} of the mentions")
    for label, pattern in {"dash": "[—–]", "closer": r"You now know", "placeholder": "@@",
                           "old API name": r"tool_use_id|stop_reason: \"tool_use\""}.items():
        if re.search(pattern, prose):
            bad.append(f"{slug}: {label}")


def opens(url: str) -> str | None:
    """curl uses the system's certificates; one retry for slow pages."""
    got = subprocess.run(
        ["curl", "-sL", "-m", "20", "--retry", "1", "-A", "Mozilla/5.0", "-o", os.devnull,
         "-w", "%{http_code}", url], capture_output=True, text=True).stdout
    return None if got == "200" else f"{got} {url}"


if "--links" in sys.argv:
    with concurrent.futures.ThreadPoolExecutor(12) as pool:
        bad += [x for x in pool.map(opens, sorted(links)) if x]
print("\n".join(bad) or "all checks pass")
sys.exit(bool(bad))
