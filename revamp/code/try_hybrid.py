# try_hybrid.py
import numpy as np
from cafe.embed import embed
from cafe.search_docs import CHUNKS, KEYWORDS, VECTORS, hybrid_search

for q in ["soy", "skimmed", "receipt"]:
    meaning = np.argsort(-(VECTORS @ embed([q])[0]))[:2]
    words = KEYWORDS.scores(q)
    print(q)
    print("  meaning:", [CHUNKS[int(i)].title for i in meaning])
    print("  words:  ", [CHUNKS[i].title for i in range(len(CHUNKS)) if words[i] > 0])
    print("  hybrid: ", [c.title for _, c in hybrid_search(q, k=2)])
