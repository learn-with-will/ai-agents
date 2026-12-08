import json, os, tempfile
import standin
from standin import thinking, tool, text
os.chdir(tempfile.mkdtemp())
S = lambda *steps: [{"task": t, "done": d} for t, d in steps]
PLAN = ["Read the catering menu", "Check Friday stock of every main and the lemonade", "Draft the quote"]
quote = {"guests": 40, "vegan_guests": 10,
         "lines": [{"item": "vegan wrap", "quantity": 10}, {"item": "chicken sandwich", "quantity": 20},
                   {"item": "cheese sandwich", "quantity": 10}, {"item": "lemonade", "quantity": 40}],
         "notes": ["Only 6 vegan wraps can be ready on Friday; 4 more must be ordered.",
                   "We deliver within 2 km for 20 people or more."]}
standin.install([
    [thinking(), tool("search_cafe_docs", query="catering notice minimum vegan delivery")],
    [thinking(), tool("update_plan", steps=S(*[(t, False) for t in PLAN]))],
    [thinking(), tool("catering_menu")],
    [thinking(), tool("update_plan", steps=S((PLAN[0], True), (PLAN[1], False), (PLAN[2], False)))],
    [thinking()] + [tool("friday_stock", item=i) for i in ("vegan wrap", "chicken sandwich", "cheese sandwich", "lemonade")],
    [thinking(), tool("update_plan", steps=S((PLAN[0], True), (PLAN[1], True), (PLAN[2], True)))],
    [thinking(), text("Lunch for 40 on Friday: 10 vegan wraps, 20 chicken and 10 cheese sandwiches, and 40 lemonades, "
                      "€255.00. Only 6 vegan wraps can be ready, so 4 more need ordering. We can deliver within 2 km.")],
    [text(json.dumps(quote))],
])
from cafe.catering_agent import plan_catering
plan_catering("Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each. Delivery please.")
print("--- catering_plan.md ---"); print(open("catering_plan.md", encoding="utf-8").read(), end="")
print("--- supplier_order_draft.json ---"); print(open("supplier_order_draft.json", encoding="utf-8").read())
last = standin.LOG[-1]
print("parse request:", "output_config" in last, last.get("tool_choice"), len(last["messages"]), "messages")
