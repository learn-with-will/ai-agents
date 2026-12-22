# try_reasoning.py
from cafe.assistant import SYSTEM
from cafe.config import get_model
from cafe.tools import TOOLS

reply = get_model().reply(SYSTEM, ["Two lattes and a scone, please."], TOOLS)
for item in reply.raw:  # the provider's own items; this shape is OpenAI's, used by Ollama
    if item["type"] == "reasoning":
        print("thought:", *[part["text"] for part in item["summary"]])
    else:
        print("item:   ", item["type"])
print("calls:  ", [(c.name, c.args) for c in reply.tool_calls])
