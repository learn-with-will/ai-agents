# try_versions.py
from collections import Counter
from cafe.versions import version_for

customers = [f"cust-{n:04}" for n in range(1000)]
print(Counter(version_for(c) for c in customers))
print({version_for("cust-0042") for _ in range(100)})
