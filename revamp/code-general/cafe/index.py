# cafe/index.py
from dataclasses import dataclass
from pathlib import Path
import numpy as np
from cafe.embed import embed

DOCS = Path(__file__).parent / "docs"


@dataclass
class Chunk:
    source: str  # file name
    title: str   # section heading
    text: str


def split_sections(path: Path) -> list[Chunk]:
    """One chunk per '## ' section, so a heading stays with its text."""
    parts = path.read_text(encoding="utf-8").split("\n## ")[1:]
    return [Chunk(path.name, p.split("\n", 1)[0].strip(), p.split("\n", 1)[1].strip())
            for p in parts]


def split_by_size(path: Path, size: int = 200, overlap: int = 0) -> list[Chunk]:
    """Fixed-size pieces of the raw text, ignoring headings."""
    text, step = path.read_text(encoding="utf-8"), size - overlap
    return [Chunk(path.name, f"chars {i}-{i + size}", text[i:i + size])
            for i in range(0, len(text), step)]


class VectorIndex:
    def __init__(self, chunks: list[Chunk]):
        self.chunks = chunks
        self.vectors = embed([f"{c.title}\n{c.text}" for c in chunks])

    def search(self, query: str, k: int = 3) -> list[tuple[float, Chunk]]:
        scores = self.vectors @ embed([query])[0]  # vectors have length 1
        best = np.argsort(-scores)[:k]
        return [(round(float(scores[i]), 3), self.chunks[i]) for i in best]


def load_index() -> VectorIndex:
    return VectorIndex([c for f in sorted(DOCS.glob("*.md")) for c in split_sections(f)])
