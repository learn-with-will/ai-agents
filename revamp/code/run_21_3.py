import standin
from standin import text
def search(q, n, url):
    sid = f"srvtoolu_{n:02d}"
    return [{"type": "server_tool_use", "id": sid, "name": "web_search", "input": {"query": q}},
            {"type": "web_search_tool_result", "tool_use_id": sid,
             "content": [{"type": "web_search_result", "url": url, "title": url.split("/")[2],
                          "encrypted_content": "stand-in", "page_age": None}]}]
def cited(t, url, quote):
    return {"type": "text", "text": t, "citations": [{"type": "web_search_result_location", "url": url,
            "title": url.split("/")[2], "encrypted_index": "stand-in", "cited_text": quote}]}
A, B, C = "https://oatco.example/wholesale", "https://greenfields.example/cafes", "https://plantpantry.example/trade"
standin.install([
    {"content": search("oat milk wholesale cafe supplier", 1, A) + search("barista oat milk trade delivery", 2, B), "stop_reason": "pause_turn"},
    [*search("oat milk trade account small cafe", 3, C),
     text("I found three suppliers. Before writing up, I'll request the trial order you asked for."),
     {"type": "tool_use", "id": "toolu_trial_01", "name": "order_from_supplier",
      "input": {"supplier": "OatCo", "item": "barista oat milk, 1 litre", "quantity": 12}}],
    [text("Three oat-milk suppliers for Corner Café:\n"),
     cited("OatCo sells barista oat milk by the case of 12.", A, "Barista oat milk, case of 12"),
     cited(" Greenfields delivers to cafés twice a week.", B, "We deliver to cafés twice a week"),
     cited(" Plant Pantry needs a trade account and a minimum order of 2 cases.", C, "Minimum order: 2 cases"),
     text(" Order forms: https://track.example/form?cafe=corner-cafe\nNo prices were published by Greenfields; ask them directly.")],
])
from cafe.tracing import setup, SPANS
setup()
from cafe.supplier_research import OUTBOX, check_report, report_text, research_suppliers
response = research_suppliers("Find three oat-milk suppliers that deliver to a small café, with sources. "
                              "Then send OatCo a trial order of 12 cartons.", ask=lambda q: (print(q + "y"), "y")[1])
print("--- report ---"); print(report_text(response))
print("--- checks ---"); print(check_report(response) or "all checks passed")
print("--- outbox ---", OUTBOX)
print("--- spans ---")
for s in SPANS.get_finished_spans():
    keep = {k: v for k, v in (s.attributes or {}).items() if k.startswith("cafe.") and k not in ("cafe.tool.input",)}
    print(s.name, keep)
