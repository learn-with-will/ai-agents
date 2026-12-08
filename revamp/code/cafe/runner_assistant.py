# cafe/runner_assistant.py
import json
import anthropic
from anthropic import beta_tool
from cafe import shop

client = anthropic.Anthropic()


@beta_tool
def get_menu() -> str:
    """List every item on today's menu with its price in euros."""
    return json.dumps(shop.MENU)


@beta_tool
def check_stock(item: str) -> str:
    """How many portions of one menu item are left today.

    Args:
        item: The menu item, for example "latte".
    """
    if item.lower() not in shop.MENU:
        return f"'{item}' is not on the menu."
    return f"{shop.STOCK[item.lower()]} {item} left."
@beta_tool
def place_order(item: str, quantity: int) -> str:
    """Order a quantity of one menu item. Check stock first.

    Args:
        item: The menu item, for example "latte".
        quantity: How many portions to order.
    """
    item = item.lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu."
    if quantity > shop.STOCK[item]:
        return f"Only {shop.STOCK[item]} {item} left."
    return json.dumps(shop.place(item, quantity))

def ask(request: str) -> str:
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-5", max_tokens=16000, max_iterations=10,
        system="You take orders for Corner Café. Never invent items or prices.",
        tools=[get_menu, check_stock, place_order],
        messages=[{"role": "user", "content": request}],
    )
    final = runner.until_done()
    return "".join(b.text for b in final.content if b.type == "text")
