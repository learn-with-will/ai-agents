import standin
from standin import text
msgs = ["Two flat whites for 9am, please.", "My latte was cold and nobody said sorry.",
        "Are you open on Boxing Day?", "Do you sell gift cards? Also my tea was cold!",
        "asdfgh"]
standin.install([[text("order")], [text("Complaint.")], [text("question")], [text("question")], [text("unclear")]])
from cafe.router import classify
for m in msgs:
    print(f"{classify(m):9} <- {m}")
b = standin.LOG[0]
print({k: b[k] for k in ("model", "max_tokens", "thinking", "output_config")})
