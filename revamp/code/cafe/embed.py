# cafe/embed.py
import numpy as np
from fastembed import TextEmbedding

MODEL = TextEmbedding("BAAI/bge-small-en-v1.5")  # downloaded on first use


def embed(texts: list[str]) -> np.ndarray:
    """One row of 384 numbers per text."""
    return np.array(list(MODEL.embed(texts)))


def cosine(a: np.ndarray, b: np.ndarray) -> float:
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))
