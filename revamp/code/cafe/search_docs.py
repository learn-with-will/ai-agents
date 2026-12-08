# cafe/search_docs.py
import numpy as np
from anthropic.types import ToolParam
from cafe.bm25 import BM25, rrf
from cafe.embed import embed
from cafe.index import DOCS, Chunk, split_sections

CHUNKS = [c for f in sorted(DOCS.glob("*.md")) for c in split_sections(f)]
TEXTS = [f"{c.title}\n{c.text}" for c in CHUNKS]
VECTORS = embed(TEXTS)
KEYWORDS = BM25(TEXTS)


def hybrid_search(query: str, k: int = 3) -> list[tuple[float, Chunk]]:
    similarity = VECTORS @ embed([query])[0]
    by_meaning = [int(i) for i in np.argsort(-similarity)]
    keyword = KEYWORDS.scores(query)
    by_words = sorted((i for i in range(len(CHUNKS)) if keyword[i] > 0),
                      key=lambda i: -keyword[i])
    best = rrf([by_meaning, by_words])[:k]
    return [(round(float(similarity[i]), 3), CHUNKS[i]) for i in best]


SEARCH_TOOL: ToolParam = {
    "name": "search_cafe_docs", "strict": True,
    "description": ("Search Corner Café's own documents: FAQ, allergen sheet, catering notes. "
                    "Returns the 3 closest passages, which may not answer the question."),
    "input_schema": {"type": "object", "additionalProperties": False, "required": ["query"],
                     "properties": {"query": {"type": "string",
                                              "description": "A few words, e.g. 'croissant nuts'."}}},
}


def run_search(query: str) -> str:
    return "\n\n".join(f"[{c.source} / {c.title}] (similarity {score})\n{c.text}"
                       for score, c in hybrid_search(query))
