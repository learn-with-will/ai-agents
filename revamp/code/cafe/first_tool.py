# cafe/first_tool.py
import json
import anthropic
from anthropic.types import MessageParam, ToolParam, ToolResultBlockParam
from cafe import shop

client = anthropic.Anthropic()
GET_MENU: ToolParam = {
    "name": "get_menu",
    "description": "List every item on today's menu with its price in euros.",
    "input_schema": {"type": "object", "properties": {}},
}
question: MessageParam = {"role": "user", "content": "What can I get for under €3?"}

first = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000,
    tools=[GET_MENU], messages=[question],
)
print("stop_reason:", first.stop_reason)
call = next(b for b in first.content if b.type == "tool_use")
print("Claude asks for:", call.name, call.input)

result: ToolResultBlockParam = {
    "type": "tool_result", "tool_use_id": call.id, "content": json.dumps(shop.MENU),
}
second = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, tools=[GET_MENU],
    messages=[question,
              {"role": "assistant", "content": first.content},
              {"role": "user", "content": [result]}],
)
print("stop_reason:", second.stop_reason)
print("".join(b.text for b in second.content if b.type == "text"))
