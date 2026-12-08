import os, sys, tempfile
here = os.getcwd(); sys.path.insert(0, here)
work = tempfile.mkdtemp(); os.chdir(work)
import standin
from standin import thinking, tool, text
def mem(**a): return tool("memory", **a)
standin.install([
    [thinking(), mem(command="view", path="/memories")],
    [thinking(), mem(command="create", path="/memories/suppliers.md",
                     file_text="# Suppliers\n- Oat milk: the Mill Lane dairy delivers on Tuesdays.\n")],
    [thinking(), mem(command="create", path="/memories/../secrets.txt", file_text="x")],
    [thinking(), text("Noted: oat milk comes from the Mill Lane dairy on Tuesdays.")],
])
from cafe.memory_tool import ask
print(ask("Remember that our oat milk comes from the Mill Lane dairy on Tuesdays."))
for i, body in enumerate(standin.LOG, 1):
    last = body["messages"][-1]
    if isinstance(last["content"], list):
        for c in last["content"]:
            if c.get("type") == "tool_result":
                print(f"result {i}:", repr(c["content"])[:200], "is_error" if c.get("is_error") else "")
print("tool sent:", standin.LOG[0]["tools"])
for root, dirs, files in os.walk("."):
    for f in files: print("on disk:", os.path.join(root, f))
print(open("cafe_memory/memories/suppliers.md").read() if os.path.exists("cafe_memory/memories/suppliers.md") else "")
