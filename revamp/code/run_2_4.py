import standin
from standin import thinking, text
standin.install([[thinking(), text("Coffee.")]])
import cafe.effort  # noqa: F401
print("output_config sent:", standin.LOG[0]["output_config"], "| thinking key sent:", "thinking" in standin.LOG[0])
