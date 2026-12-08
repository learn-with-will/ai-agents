from cafe.index import DOCS, VectorIndex, split_by_size
from cafe.search_docs import hybrid_search

print("== overlap 100")
idx = VectorIndex(split_by_size(DOCS / "allergens.md", size=200, overlap=100))
for score, c in idx.search("Is the croissant nut-free?", k=1):
    print(score, repr(c.text))
print("== best similarity per question")
for q in ["Do you deliver?", "Do you sell gluten-free bread?", "Is there a dog bowl?", "When do you close on Saturday?"]:
    score, c = hybrid_search(q, k=1)[0]
    print(f"{score}  {q:<32} -> {c.source} / {c.title}")
