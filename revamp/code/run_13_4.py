import json, standin
from standin import thinking, text
tasks = [{"task": "Vegan mains for 6 guests"}, {"task": "Portions for 2 children"}, {"task": "A birthday cake"}]
standin.install([
    [thinking(), text(json.dumps(tasks))],
    [thinking(), text("6 vegan wraps, €39.00.")],
    [thinking(), text("The menu has no children's portions; 2 cheese sandwiches, €11.00.")],
    [thinking(), text("There is no cake on the catering menu.")],
    [thinking(), text("For 25 on Friday: ... (a quote for the customer)")],
])
from cafe.catering_quote import quote
quote("A birthday lunch for 25 on Friday: 6 vegan, 2 children, and a cake if you can.")
for i, b in enumerate(standin.LOG, 1):
    print(i, b["system"][:40], "|", b["messages"][0]["content"][:60].replace("\n", " "), "|", b["output_config"])
