import standin
from standin import thinking, tool, text

standin.install([
    [thinking(), tool("check_stock", item="latte"), tool("check_stock", item="scone")],
    [thinking(), tool("place_order", item="latte", quantity=2)],
    [thinking(), text("I've ordered two lattes for you, €7.00 in total. Sorry, the scones "
                      "are sold out today. Would you like a croissant instead?")],
])
from cafe.assistant import ask

print(ask("Two lattes and a scone, please."))
print("requests sent:", len(standin.LOG))
last = standin.LOG[-1]["messages"]
print("messages in the last request:", len(last), [m["role"] for m in last])
print("thinking passed back:", sum(1 for m in last if m["role"] == "assistant" for c in m["content"] if c["type"] == "thinking"))
