# cafe/review_checks.py
import anthropic

aclient = anthropic.AsyncAnthropic()


async def ask(question: str, review: str) -> bool:
    response = await aclient.messages.create(
        model="claude-haiku-5-5", max_tokens=10, system=question + " Answer yes or no.",
        messages=[{"role": "user", "content": review}],
        thinking={"type": "disabled"}, output_config={"effort": "low"})
    answer = "".join(b.text for b in response.content if b.type == "text")
    return answer.strip().lower().startswith("yes")
