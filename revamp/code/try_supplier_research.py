# try_supplier_research.py
from cafe.supplier_research import OUTBOX, checked_report, research_suppliers

FACTS = ("Which suppliers sell oat milk to cafés, at what price, with what minimum order and "
         "delivery?")


def staff(question: str) -> str:
    print(question + "y")
    return "y"


report, read = research_suppliers(FACTS + " Read at least three supplier pages. Then ask for a "
                                  "trial order of 24 cartons from OatCo.", ask=staff)
print("Agent:", report)
answer, problems = checked_report(FACTS, read)
print("\nChecked report:")
for claim in answer.claims:
    print(f"- {claim.statement} [{claim.source}]")
print("not found:", answer.not_found)
print("problems:", problems)
print("waiting for the staff:", OUTBOX)
