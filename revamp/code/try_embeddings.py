# try_embeddings.py
from cafe.embed import embed, cosine

question = "Can I get my coffee with oat milk?"
sentences = [
    "Every coffee can be made with whole milk, skimmed milk or oat milk.",
    "Oat milk costs nothing extra.",
    "We take cards and phone payments at the counter.",
    "We are closed on Sundays and public holidays.",
]
q, *rest = embed([question] + sentences)
print(len(q), "numbers per text; first three:", [round(float(x), 3) for x in q[:3]])
for s, v in zip(sentences, rest):
    print(f"{cosine(q, v):.3f}  {s}")
print("length of a vector:", round(float((q @ q) ** 0.5), 3))
