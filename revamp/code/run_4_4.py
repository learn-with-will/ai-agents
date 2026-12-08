import standin
from standin import thinking, text

hit = {"type": "web_search_tool_result", "tool_use_id": "srvtoolu_stand_in_01", "content": [
    {"type": "web_search_result", "url": "https://example.com/oat-milk", "title": "Oat milk for baristas",
     "encrypted_content": "stand-in", "page_age": None}]}
call = {"type": "server_tool_use", "id": "srvtoolu_stand_in_01", "name": "web_search",
        "input": {"query": "barista oat milk latte art"}}
standin.install([
    {"content": [thinking(), call, hit], "stop_reason": "pause_turn"},
    [thinking(), text("Baristas often recommend oat milks sold as 'barista' editions...")],
])
from cafe.search import search  # noqa: E402
print(search("Which oat milks do baristas recommend for latte art?"))
print("second request ends with the paused reply:", standin.LOG[1]["messages"][-1]["role"])
