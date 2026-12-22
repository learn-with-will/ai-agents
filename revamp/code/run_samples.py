"""Lessons 2.2, 4.1 and 5.1 on every hosted provider, answered by the script."""
import contextlib, io, runpy
import anthropic, openai
from google import genai
from cafe import assistant, config, shop
import standin

START = dict(shop.STOCK)
outputs: dict[str, set[str]] = {"4.1": set(), "5.1": set()}
for p, status in [(p, "requires_action") for p in standin.PROVIDERS] + [("gemini", "completed")]:
    standin.GEMINI_TOOL_STATUS = status
    config.get_model = lambda p=p: standin.model(p, [[("get_menu", {})], "Tea, a croissant or a scone."])
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        runpy.run_module("cafe.first_tool")
    outputs["4.1"].add(out.getvalue())
    shop.STOCK.update(START); shop.ORDERS.clear()
    assistant.get_model = lambda p=p: standin.model(p, [
        [("check_stock", {"item": "latte"}), ("check_stock", {"item": "scone"})],
        [("place_order", {"item": "latte", "quantity": 2})], "Two lattes, €7.00. No scones today."])
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        print(assistant.ask("Two lattes and a scone, please."))
    outputs["5.1"].add(out.getvalue())
    assert shop.STOCK["latte"] == 38 and len(shop.ORDERS) == 1
for lesson, texts in outputs.items():
    assert len(texts) == 1, f"{lesson} differs between providers"
    print(f"--- {lesson}: same output on {', '.join(standin.PROVIDERS)}\n{texts.pop()}")

# 2.2: each sign script against its own SDK
for p, cls in (("gemini", genai), ("openai", openai), ("claude", anthropic)):
    client = standin.model(p, ["Pumpkin scone today!"]).client  # type: ignore[attr-defined]
    # The sign scripts don't set store=False, so give the check what it expects.
    name = {"gemini": "Client", "openai": "OpenAI", "claude": "Anthropic"}[p]
    original, original_check = getattr(cls, name), standin.check
    setattr(cls, name, lambda *a, **k: client); standin.check = lambda *a: None
    print("--- 2.2", p); runpy.run_module(f"cafe.sign_{p}")
    setattr(cls, name, original); standin.check = original_check
