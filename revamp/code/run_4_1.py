import standin
from standin import thinking, tool, text

standin.install([
    [thinking(), tool("get_menu")],
    [thinking(), text("For under €3 you can have a tea (€2.20), a croissant (€2.60) "
                      "or a scone (€2.80).")],
])
import cafe.first_tool  # noqa: E402,F401
print("requests:", len(standin.LOG), "| tools sent:", [t["name"] for t in standin.LOG[0]["tools"]])
