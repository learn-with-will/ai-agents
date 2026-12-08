# cafe/cited_search.py
from anthropic.types import Message, SearchResultBlockParam
from cafe.search_docs import hybrid_search

PASSAGES: dict[str, str] = {}  # source -> text, for checking quotes later


def search_cited(query: str) -> list[SearchResultBlockParam]:
    results: list[SearchResultBlockParam] = []
    for _, chunk in hybrid_search(query):
        source = f"cafe-docs://{chunk.source}#{chunk.title}"
        PASSAGES[source] = chunk.text
        results.append({"type": "search_result", "source": source, "title": chunk.title,
                        "content": [{"type": "text", "text": chunk.text}],
                        "citations": {"enabled": True}})
    return results


def check_citations(response: Message) -> list[str]:
    problems = []
    for block in response.content:
        for cite in (block.citations or []) if block.type == "text" else []:
            if cite.type != "search_result_location":
                continue
            passage = PASSAGES.get(cite.source, "")
            if " ".join(cite.cited_text.split()) not in " ".join(passage.split()):
                problems.append(f"Quote not found in {cite.source}: {cite.cited_text!r}")
    return problems
