import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("check_stock", item="latte"), tool("check_stock", item="scone")],
    [thinking(), tool("place_order", item="latte", quantity=2)],
    [thinking(), text("Two lattes are ordered, €7.00. The scones are sold out today.")],
])
from cafe.runner_assistant import ask
print(ask("Two lattes and a scone, please."))
for i, body in enumerate(standin.LOG, 1):
    last = body["messages"][-1]
    print(i, "max_tokens" in body, [c.get("type") for c in last["content"]] if isinstance(last["content"], list) else "text",
          [ (c.get("content"), c.get("is_error")) for c in last["content"] if isinstance(last["content"], list) and c.get("type")=="tool_result"])
print("tools sent:", [t["name"] for t in standin.LOG[0]["tools"]])
print(standin.LOG[0]["tools"][1])
