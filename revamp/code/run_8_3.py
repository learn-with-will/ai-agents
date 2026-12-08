import io, json, contextlib, runpy
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    g = runpy.run_path("run_5_5.py")
last = g["standin"].LOG[-1]["messages"]
from cafe.trim import customer_turns, trim
print("messages:", len(last), "customer turns at:", customer_turns(last))
short = trim(last, keep=2)
print("after trim(keep=2):", len(short), "messages; first:", short[0]["content"])
print("roles:", [m["role"] for m in short])
