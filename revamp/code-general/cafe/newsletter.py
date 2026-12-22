# cafe/newsletter.py
from cafe.llm import complete

WRITER = "You write Corner Café's weekly email newsletter: warm, plain, no exclamation marks."


def outline(news: str) -> str:
    return complete("Write an outline for this week's newsletter: exactly three sections, "
                    f"one line each, starting with '- '. Nothing else.\n\nNews:\n{news}", WRITER)


def outline_problems(text: str, special: str) -> list[str]:
    lines = [line for line in text.splitlines() if line.startswith("- ")]
    problems = [] if len(lines) == 3 else [f"needs 3 sections, has {len(lines)}"]
    if special.lower() not in text.lower():
        problems.append(f"doesn't mention the special, {special}")
    return problems


def newsletter(news: str, special: str) -> str:
    plan = outline(news)  # step 1
    problems = outline_problems(plan, special)  # gate
    print("gate 1:", problems or "passed")
    if problems:
        plan = outline(f"{news}\nFix these: {'; '.join(problems)}")
        if problems := outline_problems(plan, special):
            raise ValueError(f"the outline still fails: {problems}")
    draft = complete(f"Write the newsletter from this outline, under 150 words.\n\n{plan}"
                     f"\n\nNews:\n{news}", WRITER)  # step 2
    print("gate 2:", len(draft.split()), "words")  # gate
    if len(draft.split()) > 150:
        draft = complete(f"Shorten this to under 150 words:\n\n{draft}", WRITER)
    return draft
