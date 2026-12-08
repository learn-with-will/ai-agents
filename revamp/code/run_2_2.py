import standin
from standin import thinking, text
standin.install([[thinking(), text("Pumpkin scones are here! Warm, spiced, and only today.")]])
import cafe.specials  # noqa: F401
body = standin.LOG[0]
print("request keys:", sorted(body))
