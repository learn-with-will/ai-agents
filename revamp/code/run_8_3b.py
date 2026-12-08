import json
# context editing request through the stand-in
import standin
from standin import thinking, text
standin.install([[thinking(), text("Anything else?")]])
from cafe.edited_request import create
r = create([{"role": "user", "content": "Hello"}])
body = standin.LOG[-1]
print("context_management sent:", json.dumps(body["context_management"]))
