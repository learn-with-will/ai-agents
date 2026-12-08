# cafe/quote_tool.py
from anthropic.types import ToolParam

LINE = {"type": "object", "additionalProperties": False, "required": ["item", "quantity"],
        "properties": {"item": {"type": "string"}, "quantity": {"type": "integer"}}}

CHECK_QUOTE: ToolParam = {
    "name": "check_quote", "strict": True,
    "description": "Check a catering quote before showing it to the customer: items, stock, "
                   "enough mains and vegan mains, and the total. Returns OK or the problems.",
    "input_schema": {
        "type": "object", "additionalProperties": False,
        "required": ["lines", "guests", "vegan_guests", "total"],
        "properties": {"lines": {"type": "array", "items": LINE},
                       "guests": {"type": "integer"}, "vegan_guests": {"type": "integer"},
                       "total": {"type": "number", "description": "Total in euros."}}},
}
