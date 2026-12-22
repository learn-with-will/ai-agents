# cafe/review_agent.py
from typing import Any
from cafe.untrusted import POLICY, looks_injected, wrap_untrusted
from cafe.web_reviews import GET_REVIEWS, REVIEWS

SYSTEM = ("You summarise Corner Café's customer reviews for the owner, in three short "
          "sentences." + POLICY)
TOOLS = [GET_REVIEWS]  # it can read, and nothing else


def run_review_tool(name: str, args: dict[str, Any]) -> str:
    if name != "get_reviews":
        return f"The tool '{name}' isn't available here."
    kept = [r for r in REVIEWS if not looks_injected(r)]
    held_back = len(REVIEWS) - len(kept)
    return wrap_untrusted("website reviews", {"reviews": kept, "held back for the owner": held_back})
