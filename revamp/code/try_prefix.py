# try_prefix.py
import time
from cafe.config import get_model
from cafe.long_prompt import LONG_PROMPT

model = get_model()
model.reply("Be brief.", ["Hello!"], [])  # load the model first
for title, prompt in [("first time", LONG_PROMPT), ("same beginning", LONG_PROMPT),
                      ("changed beginning", "It is 12:01.\n" + LONG_PROMPT)]:
    start = time.time()
    reply = model.reply(prompt, ["Answer with one word: do you have soy milk?"], [])
    per_token = f"{reply.input_tokens} read, {reply.output_tokens} written"
    print(f"{title:18} {time.time() - start:5.1f} s  ({per_token})")
