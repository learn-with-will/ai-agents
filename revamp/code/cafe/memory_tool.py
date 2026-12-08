# cafe/memory_tool.py
import anthropic
from anthropic.tools import BetaLocalFilesystemMemoryTool

client = anthropic.Anthropic()
memory = BetaLocalFilesystemMemoryTool(base_path="./cafe_memory")


def ask(request: str) -> str:
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-5", max_tokens=16000, max_iterations=10,
        system="You help Corner Café's staff. Only remember facts about café "
               "suppliers and routines; never store customers' personal details.",
        tools=[memory],
        messages=[{"role": "user", "content": request}],
    )
    final = runner.until_done()
    return "".join(b.text for b in final.content if b.type == "text")
