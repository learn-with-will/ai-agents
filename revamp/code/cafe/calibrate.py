# cafe/calibrate.py
import json
import pathlib
from cafe.judge import judge

LABELS = pathlib.Path(__file__).parent.parent / "evals" / "tone_labels.json"


def agreement() -> float:
    rows = json.loads(LABELS.read_text(encoding="utf-8"))
    same = 0
    for row in rows:
        verdict = judge(row["customer"], row["reply"])
        got = verdict.verdict if verdict else "no verdict"
        same += got == row["human"]
        if got != row["human"]:
            print(f"human {row['human']}, judge {got}: {row['reply'][:60]}")
    print(f"agreement: {same} of {len(rows)}")
    return same / len(rows)
