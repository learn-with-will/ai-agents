# try_index.py
from cafe.index import load_index

index = load_index()
print(len(index.chunks), "chunks;", index.vectors.shape, "numbers stored")
for score, chunk in index.search("Is the croissant nut-free?"):
    print(score, chunk.source, "/", chunk.title)
