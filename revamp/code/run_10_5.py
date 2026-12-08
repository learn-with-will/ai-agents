import standin
from standin import thinking, tool, text
standin.install([
    [thinking(), tool("search_cafe_docs", query="dairy-free milk for coffee"),
     tool("search_cafe_docs", query="croissant nuts")],
    [thinking(), text("Yes: any coffee can be made with oat milk at no extra cost (our FAQ). "
                      "But the croissant isn't safe for a nut allergy: our allergen sheet of "
                      "1 December says it may contain traces of nuts. Please check with the staff.")],
    [thinking(), tool("search_cafe_docs", query="dogs allowed")],
    [thinking(), tool("search_cafe_docs", query="pets dog policy café")],
    [thinking(), text("I couldn't find anything about dogs in our documents, sorry. "
                      "Please ask the staff at the counter.")],
])
from cafe.knowledge_assistant import ask
for question in ["Can I have a flat white without dairy? And is the croissant OK for my nut allergy?",
                 "Can I bring my dog inside?"]:
    print("You:", question)
    print("Café:", ask(question))
import re
calls = [c for body in standin.LOG for m in body["messages"] if m["role"] == "assistant"
         for c in m["content"] if c["type"] == "tool_use"]
results = {c["tool_use_id"]: c["content"] for body in standin.LOG for m in body["messages"]
           if m["role"] == "user" and isinstance(m["content"], list)
           for c in m["content"] if c["type"] == "tool_result"}
seen = set()
for call in calls:
    if call["id"] in seen: continue
    seen.add(call["id"])
    hits = re.findall(r"^\[(.+?)\] \(similarity (.+?)\)$", results[call["id"]], re.M)
    print(f"{call['input']['query'] + ':':<29}", ", ".join(f"{t} ({s})" for t, s in hits))
