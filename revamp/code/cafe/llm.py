# cafe/llm.py
from typing import Literal
import anthropic

client = anthropic.Anthropic()
Effort = Literal["low", "medium", "high", "xhigh", "max"]


def complete(prompt: str, system: str = "", model: str = "claude-opus-5-5",
             effort: Effort = "medium", max_tokens: int = 4000) -> str:
    """One model call: a prompt in, the reply's text out."""
    response = client.messages.create(
        model=model, max_tokens=max_tokens, system=system,
        messages=[{"role": "user", "content": prompt}],
        output_config={"effort": effort})
    if response.stop_reason != "end_turn":
        raise RuntimeError(f"stopped early: {response.stop_reason}")
    return "".join(b.text for b in response.content if b.type == "text")
