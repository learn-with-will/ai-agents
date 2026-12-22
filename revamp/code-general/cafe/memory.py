# cafe/memory.py
import json
from pathlib import Path

STORE = Path("regulars.json")


def _load() -> dict[str, dict]:
    return json.loads(STORE.read_text()) if STORE.exists() else {}


def remember_usual(customer_id: str, usual: str, consent: bool) -> str:
    if not consent:
        return "Not saved: the customer didn't agree."
    data = _load()
    data[customer_id] = {"usual": usual}
    STORE.write_text(json.dumps(data, indent=2))
    return f"Saved the usual order for {customer_id}."


def recall(customer_id: str) -> str | None:
    entry = _load().get(customer_id)
    return entry["usual"] if entry else None


def forget(customer_id: str) -> str:
    data = _load()
    data.pop(customer_id, None)
    STORE.write_text(json.dumps(data, indent=2))
    return f"Deleted everything stored about {customer_id}."
