import standin
from standin import thinking, tool
SRC = "cafe-docs://allergens.md#Croissant"
def cited(text, quote):
    return {"type": "text", "text": text, "citations": [{"type": "search_result_location", "cited_text": quote,
            "source": SRC, "title": "Croissant", "search_result_index": 0, "start_block_index": 0, "end_block_index": 1}]}
standin.install([
    [thinking(), tool("search_cafe_docs", query="croissant nuts")],
    [thinking(), {"type": "text", "text": "No, please don't choose the croissant with a nut allergy. "},
     cited("Our croissants now come from a bakery that also uses almonds, so they may contain traces of nuts.",
           "Since December 2026 our croissants come from a new bakery that also uses almonds, so they may contain traces of nuts."),
     cited(" The scone is nut-free.", "The scone is made without any nuts.")],
])
from cafe.cited_assistant import ask_cited
from cafe.cited_search import check_citations
response = ask_cited("Is the croissant safe for my nut allergy?")
assert response is not None
sent = standin.LOG[1]["messages"][-1]["content"][0]["content"]
print("search results sent back:", [(r["type"], r["source"]) for r in sent])
for block in response.content:
    if block.type == "text":
        print(repr(block.text), "->", [(c.type, getattr(c, "source", None)) for c in (block.citations or [])])
print("\n".join(check_citations(response)) or "all quotes found")
