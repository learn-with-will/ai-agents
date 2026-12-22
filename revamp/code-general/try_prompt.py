# try_prompt.py
import sys
from cafe.config import get_model
from cafe.prompts import SYSTEM_PROMPT

question = " ".join(sys.argv[1:]) or "Do the scones have nuts?"
print(get_model().reply(SYSTEM_PROMPT, [question], []).text)
