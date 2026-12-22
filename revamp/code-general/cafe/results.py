# cafe/results.py
import difflib
from cafe import shop

MAX_LINES = 5


class ToolError(Exception):
    """A problem the model can fix: the message says what to do instead."""


def search_menu(query: str) -> str:
    found = [name for name in shop.MENU if query.lower() in name]
    if not found:
        close = difflib.get_close_matches(query.lower(), list(shop.MENU), n=3)
        hint = f" Similar names: {', '.join(close)}." if close else ""
        return f"No menu item matches '{query}'.{hint} Use '' to list the whole menu."
    lines = [f"{name}: €{shop.MENU[name]:.2f}, {shop.STOCK[name]} left"
             for name in found[:MAX_LINES]]
    if len(found) > MAX_LINES:
        lines.append(f"(showing {MAX_LINES} of {len(found)}; use a longer query)")
    return "\n".join(lines)


def place_order(item: str, quantity: int) -> str:
    if item not in shop.MENU:
        close = difflib.get_close_matches(item.lower(), list(shop.MENU), n=1)
        hint = f" Did you mean '{close[0]}'?" if close else ""
        raise ToolError(f"'{item}' is not on the menu.{hint} Check with search_menu.")
    if not isinstance(quantity, int) or quantity < 1:
        raise ToolError(f"quantity must be a whole number of 1 or more, not {quantity!r}.")
    if quantity > shop.STOCK[item]:
        raise ToolError(f"Only {shop.STOCK[item]} {item} left. Ask the customer "
                        f"whether {shop.STOCK[item]} will do.")
    order = shop.place(item, quantity)
    return f"Order {order['id']}: {quantity} x {item}, total €{order['total']:.2f}."


def run_tool(name: str, args: dict) -> str:
    if name == "search_menu":
        return search_menu(args.get("query", ""))
    if name == "place_order":
        return place_order(args.get("item", ""), args.get("quantity", 0))
    raise ToolError(f"There is no tool called {name}.")
