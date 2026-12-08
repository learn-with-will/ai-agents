import builtins
import standin
from standin import thinking, text
standin.install([
    [thinking(), text("Yes, we have oat milk for every coffee.")],
    [thinking(), text("A latte with oat milk, then. It's 3.50 euros.")],
])
questions = iter(["Do you have oat milk?", "Great, one latte with it then. How much?", ""])
builtins.input = lambda prompt="": (print(prompt, end=""), q := next(questions), print(q))[1]
import cafe.chat  # noqa: F401
print("messages sent per request:", [len(b["messages"]) for b in standin.LOG])
print("second request roles:", [m["role"] for m in standin.LOG[1]["messages"]])
