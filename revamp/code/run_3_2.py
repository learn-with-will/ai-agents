import standin
from standin import thinking, text

standin.install([[thinking(), text("(reply 1)")], [thinking(), text("(reply 2)")]])
import try_examples  # noqa: E402,F401
print("examples in request 1:", "<examples>" in standin.LOG[0]["system"],
      "| in request 2:", "<examples>" in standin.LOG[1]["system"])
