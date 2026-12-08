# try_supplier_research.py
from cafe.tracing import setup
from cafe.supplier_research import OUTBOX, check_report, report_text, research_suppliers

setup()
response = research_suppliers("Find three oat-milk suppliers that deliver to a small café, "
                              "with sources. Then send OatCo a trial order of 12 cartons.")
print(report_text(response))
print(check_report(response) or "all checks passed")
print("Waiting for staff:", OUTBOX)
