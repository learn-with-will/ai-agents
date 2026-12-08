from collections import Counter
from cafe.versions import version_for
print(version_for("customer-0042"), version_for("customer-0042"), version_for("customer-0007"))
counts = Counter(version_for(f"customer-{n:04d}") for n in range(1000))
print(dict(sorted(counts.items())))
