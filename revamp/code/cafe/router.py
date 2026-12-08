# cafe/router.py
from cafe.llm import client

LABELS = ("order", "complaint", "question", "other")
SORTER = ("You sort messages sent to Corner Café. Reply with one word: order, "
          "complaint, question or other. order = wants to buy something now; "
          "complaint = unhappy with something that happened; question = asks for "
          "information; other = anything else.")


def classify(message: str) -> str:
    response = client.messages.create(
        model="claude-haiku-5-5", max_tokens=10, system=SORTER,
        messages=[{"role": "user", "content": message}],
        thinking={"type": "disabled"}, output_config={"effort": "low"})
    label = "".join(b.text for b in response.content if b.type == "text")
    label = label.strip().lower().rstrip(".")
    return label if label in LABELS else "other"
