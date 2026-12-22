# cafe/choice_openai.py
from openai import OpenAI
from cafe.tools import TOOLS

reply = OpenAI().responses.create(
    model="gpt-6.2-sol", input="Two teas, please.",
    tools=[{"type": "function", "strict": True, "name": t["name"],
            "description": t["description"], "parameters": t["parameters"]} for t in TOOLS],
    tool_choice="required",  # must call a tool
)
print([item.type for item in reply.output])
