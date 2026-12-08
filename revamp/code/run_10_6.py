from cafe.index import DOCS, VectorIndex, split_by_size, split_sections

q = "Is the croissant nut-free?"
print("== 1. old and new sheets in one index")
both = VectorIndex(split_sections(DOCS / "allergens.md") +
                   split_sections(DOCS / "archive" / "allergens-2026-09.md"))
for score, c in both.search(q, k=2):
    print(score, c.source, "|", c.title, "|", c.text)
print("== 2. fixed-size chunks of 200 characters")
pieces = split_by_size(DOCS / "allergens.md", size=200)
for p in pieces:
    if "Croissant" in p.text or "nuts" in p.text:
        print(repr(p.text))
sized = VectorIndex(pieces)
for score, c in sized.search(q, k=1):
    print("top:", score, repr(c.text))
print("== 3. a question the documents don't answer")
from cafe.search_docs import hybrid_search
for score, c in hybrid_search("Do you sell gluten-free bread?"):
    print(score, c.title, "|", c.text[:70])
