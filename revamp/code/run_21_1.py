import standin
from standin import text
def search(q, n):
    sid = f"srvtoolu_{n:02d}"
    return [{"type": "server_tool_use", "id": sid, "name": "web_search", "input": {"query": q}},
            {"type": "web_search_tool_result", "tool_use_id": sid,
             "content": [{"type": "web_search_result", "url": f"https://example.com/{n}", "title": f"Result {n}",
                          "encrypted_content": "stand-in", "page_age": None}]}]
standin.install([
    {"content": search("oat milk wholesale supplier", 1) + search("oat milk catering supplier delivery", 2), "stop_reason": "pause_turn"},
    {"content": search("oat milk supplier minimum order", 3) + [text("Here is what I found ...")], "stop_reason": "end_turn"},
])
from cafe.research import research
r = research("Find three oat-milk suppliers that deliver to a small café, with prices and sources.")
print("stop_reason:", r.stop_reason)
for i, body in enumerate(standin.LOG, 1):
    kinds = [c["type"] for m in body["messages"] if m["role"] == "assistant" for c in m["content"]]
    print(f"request {i}: {len(body['messages'])} messages; tools sent: {[t['type'] for t in body['tools']]}; blocks sent back: {kinds}")
