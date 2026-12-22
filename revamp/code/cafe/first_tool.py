# cafe/first_tool.py
import json
from cafe import shop
from cafe.config import get_model
from cafe.model import Message, Tool, ToolResult

GET_MENU: Tool = {
    "name": "get_menu",
    "description": "List every item on today's menu with its price in euros.",
    "parameters": {"type": "object", "properties": {}, "required": [],
                   "additionalProperties": False},
}
SYSTEM = "You answer customers of Corner Café."
model = get_model()
messages: list[Message] = ["What can I get for under €3?"]

first = model.reply(SYSTEM, messages, [GET_MENU])
print("stop:", first.stop)
call = first.tool_calls[0]
print("the model asks for:", call.name, call.args)

menu = json.dumps(shop.MENU)  # your code does the work
messages += [first, [ToolResult(call, menu)]]
second = model.reply(SYSTEM, messages, [GET_MENU])
print("stop:", second.stop)
print(second.text)
