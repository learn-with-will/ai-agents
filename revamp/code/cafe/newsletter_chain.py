# cafe/newsletter_chain.py
from cafe.llm import complete
from cafe.newsletter import WRITER, outline, outline_problems


def newsletter(news: str, special: str) -> str:
    plan = outline(news)                             # step 1: outline
    problems = outline_problems(plan, special)       # gate: plain code
    if problems:
        plan = outline(news + "\nFix these: " + "; ".join(problems))
        if outline_problems(plan, special):
            raise ValueError(f"outline still fails: {outline_problems(plan, special)}")
    draft = complete(f"Write the newsletter from this outline, under 200 words."
                     f"\n\nOutline:\n{plan}\n\nNews:\n{news}", system=WRITER)  # step 2
    if len(draft.split()) > 200:                     # gate: plain code
        draft = complete(f"Shorten this to under 200 words:\n\n{draft}",
                         system=WRITER)              # step 3, only if needed
    return draft
