import time
import anthropic
import standin
from standin import text, error
standin.install([
    error(404, "not_found_error", "model: claude-3-5-sonnet-20241022"),
    error(529, "overloaded_error", "Overloaded"),
    error(529, "overloaded_error", "Overloaded"),
    [text("We open at 7:30.")],
    {"content": [text("Our opening hours are")], "stop_reason": "max_tokens"},
])
from cafe.safe_ask import safe_ask, client
print("1:", safe_ask("Hi", model="claude-3-5-sonnet-20241022"))
start = time.time()
print("2:", safe_ask("When do you open?"), f"(requests so far: {len(standin.LOG)}, {time.time()-start:.1f} s)")
print("3:", safe_ask("Opening hours?"))
try:
    client.messages.create(model="claude-opus-5-5", max_tokens=100, temperature=0.2,  # type: ignore[call-arg]
                           messages=[{"role": "user", "content": "Hi"}])
except TypeError as e:
    print("4: TypeError:", e)
print("exception classes:", anthropic.OverloadedError.__mro__[1].__name__, anthropic.EnforcedSpendLimitReachedError.__mro__[1].__name__)
