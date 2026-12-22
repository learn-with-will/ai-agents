# try_limits.py
from cafe import limited_assistant
from cafe.limits import Limits
from cafe.model import Reply, ToolCall


class Confused:
    """Stands in for a model that checks the scones again and again."""

    def reply(self, system, messages, tools, schema=None) -> Reply:
        call = ToolCall("call_1", "check_stock", {"item": "scone"})
        return Reply("", [call], "tools", 400, 20, [])


limited_assistant.get_model = Confused
print(limited_assistant.ask("Is there anything with scones?", Limits(max_steps=3)))
