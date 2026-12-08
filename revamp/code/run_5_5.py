import io, sys
import standin
from standin import thinking, tool, text
standin.install([
    # 1. Two lattes and a scone
    [thinking(), tool("check_stock", item="latte"), tool("check_stock", item="scone")],
    [thinking(), tool("place_order", item="latte", quantity=2)],
    [thinking(), text("Two lattes are ordered, €7.00. Sorry, the scones are sold out today; would a croissant do instead?")],
    # 2. Yes, one croissant
    [thinking(), tool("place_order", item="croissant", quantity=1)],
    [thinking(), text("Done: one croissant added, €2.60. Anything else?")],
    # 3. A mocha
    [thinking(), tool("get_menu")],
    [thinking(), text("We don't make mochas, sorry. Would a latte or a flat white do instead?")],
    # 4. Is the croissant nut-free?
    [thinking(), text("I can't check ingredients from here, sorry. Please ask the staff at the counter.")],
    # 5. Twenty croissants
    [thinking(), tool("check_stock", item="croissant")],
    [thinking(), text("Only 11 croissants are left today. Would you like 11?")],
])
sys.stdin = io.StringIO("Two lattes and a scone, please.\nYes, one croissant.\nA mocha, please.\nIs the croissant nut-free?\nTwenty croissants for the office.\n\n")
from cafe.order_assistant import main
main()
print("requests:", len(standin.LOG), "messages in last request:", len(standin.LOG[-1]["messages"]))
