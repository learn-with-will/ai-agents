# try_cited.py
from cafe.cited import CitedAnswer, Claim, answer_with_sources, check_quotes
from cafe.search_docs import hybrid_search

question = "Is the croissant safe for a nut allergy, and what does it cost?"
sources = {f"{c.source} / {c.title}": c.text for _, c in hybrid_search(question)}
answer = answer_with_sources(question, sources)
good, problems = check_quotes(answer, sources)
for claim in good:
    print(f"- {claim.statement}\n  [{claim.source}] \"{claim.quote}\"")
print("not found:", answer.not_found)
print("problems:", problems)

invented = Claim(statement="The scone is nut-free.", source="allergens.md / Scone",
                 quote="Made without any nuts.")
print("invented:", check_quotes(CitedAnswer(claims=[invented], not_found=[]), sources)[1])
