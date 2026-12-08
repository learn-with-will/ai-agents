# check_tools.py
import re
from anthropic.types import ToolParam


def check(tools: list[ToolParam]) -> None:
    for tool in tools:
        name, text = tool["name"], tool.get("description", "")
        sentences = len(re.findall(r"[.!?](\s|$)", text))
        if sentences < 3:
            print(f"{name}: description has {sentences} sentence(s); aim for 3-4")
        props = tool["input_schema"].get("properties") or {}
        assert isinstance(props, dict)
        for prop, schema in props.items():
            if not isinstance(schema, dict) or "description" not in schema:
                print(f"{name}.{prop}: no description")
    print(f"checked {len(tools)} tools")
