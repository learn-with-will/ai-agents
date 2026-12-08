import textwrap
import standin
from standin import thinking, text
first = "We're so sorry! Please come back and your next coffee is on us."
second = "We're sorry your latte was cold and nobody apologised. That isn't how we want anyone treated. Please ask for me, Anna, next time you're in."
standin.install([
    [thinking(), text(first)],
    [thinking(), text("2. Doesn't name the problem (a cold latte, no apology). 3. Offers free food.")],
    [thinking(), text(second)],
    [thinking(), text("PASS")],
])
from cafe.review_reply import reply_to_review
reply, ok = reply_to_review("My latte was cold and nobody said sorry. Never again.")
out = lambda b: "".join(c["text"] for c in b if c["type"] == "text")
def show(label: str, s: str) -> None:
    print(textwrap.fill(s, 95, initial_indent=f"{label:11}", subsequent_indent=" " * 11))
show("draft 1:", first)
show("verdict 1:", standin.LOG[1]["messages"][0]["content"] and "2. Doesn't name the problem (a cold latte, no apology). 3. Offers free food.")
show("draft 2:", second)
show("verdict 2:", "PASS")
print(f"result:    {ok}, {len(reply.split())} words, {len(standin.LOG)} requests")
assert "Fix this in your new version:\n2. Doesn't name" in standin.LOG[2]["messages"][0]["content"]
