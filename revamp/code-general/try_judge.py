# try_judge.py
import json
from pathlib import Path
from cafe.judge import judge

rows = json.loads(Path("evals/tone_labels.json").read_text(encoding="utf-8"))
same = 0
for row in rows:
    verdict = judge(row["customer"], row["reply"])
    human = row["human"] == "pass"
    same += verdict.passed == human
    if verdict.passed != human:
        print(f"human {human}, judge {verdict.passed}: {row['reply'][:70]}\n  {verdict.reason}")
print(f"agreement: {same} of {len(rows)}")
