# cafe/raw_schema.py
from anthropic import transform_schema
from cafe.order_model import Order
from cafe.read_order import INSTRUCTIONS, client

response = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, system=INSTRUCTIONS,
    messages=[{"role": "user", "content": "Two teas for Ana, please."}],
    output_config={"format": {"type": "json_schema", "schema": transform_schema(Order)}},
)
text = "".join(b.text for b in response.content if b.type == "text")
order = Order.model_validate_json(text)  # your code still validates
