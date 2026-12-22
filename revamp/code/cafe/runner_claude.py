# cafe/runner_claude.py
import anthropic
from anthropic import beta_tool
from cafe.assistant import SYSTEM
from cafe.tool_functions import check_stock, get_menu, place_order

client = anthropic.Anthropic()


def ask(request: str) -> str:
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6", max_tokens=16000, max_iterations=10, system=SYSTEM,
        tools=[beta_tool(get_menu), beta_tool(check_stock), beta_tool(place_order)],
        messages=[{"role": "user", "content": request}],
    )
    final = runner.until_done()
    return "".join(b.text for b in final.content if b.type == "text")
