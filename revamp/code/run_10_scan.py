from cafe.index import load_index
from cafe.search_docs import hybrid_search
idx = load_index()
for q in ["Is the croissant nut-free?", "Do you have oat milk?", "When do you close on Saturday?",
          "Can I pay cash?", "Do you sell gluten-free bread?", "What's the Wi-Fi password?",
          "Lunch for 40 people, 10 vegan", "Do you deliver?", "parking near the café",
          "Is there a dog bowl?", "almond traces"]:
    print(q)
    print("  vector:", [(s, c.title) for s, c in idx.search(q)])
    print("  hybrid:", [(s, c.title) for s, c in hybrid_search(q)])
