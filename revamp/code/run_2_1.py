import standin
from standin import thinking, text
standin.install([[thinking(), text("Hello, Corner Café!")]])
import cafe.hello  # noqa: F401  (runs the file)
print("model sent:", standin.LOG[0]["model"], "| max_tokens:", standin.LOG[0]["max_tokens"])
