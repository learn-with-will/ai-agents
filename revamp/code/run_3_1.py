import standin
from standin import thinking, text

standin.install([[thinking(), text("I can't check ingredients from here, sorry. "
                                   "Please ask the staff at the counter before you order.")]])
import try_prompt  # noqa: E402,F401
print("system sent:", standin.LOG[0]["system"][:50], "...")
