# cafe/newsletter.py
from cafe.llm import complete

WRITER = "You write Corner Café's weekly email newsletter: warm, plain, no exclamation marks."


def outline(news: str) -> str:
    return complete(f"Write an outline for this week's newsletter: exactly three "
                    f"sections, one line each, starting with '- '.\n\nNews:\n{news}",
                    system=WRITER)


def outline_problems(text: str, special: str) -> list[str]:
    lines = [l for l in text.splitlines() if l.startswith("- ")]
    problems = []
    if len(lines) != 3:
        problems.append(f"needs 3 sections, has {len(lines)}")
    if special.lower() not in text.lower():
        problems.append(f"doesn't mention the special, {special}")
    return problems
