# cafe/choice_gemini.py
from typing import Any
from google import genai
from cafe.tools import TOOLS

tools: list[Any] = [{"type": "function", **t} for t in TOOLS]
reply = genai.Client().interactions.create(
    model="gemini-helium", input="Two teas, please.", tools=tools,
    generation_config={"tool_choice": "any"},  # must call a tool
)
print([step.type for step in reply.steps or []])
