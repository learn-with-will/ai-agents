# try_examples.py
import sys
from cafe.config import get_model
from cafe.prompts import SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES

question = " ".join(sys.argv[1:]) or "Something to eat with my latte?"
for prompt in (SYSTEM_PROMPT, SYSTEM_PROMPT_WITH_EXAMPLES):
    print(get_model().reply(prompt, [question], []).text, "\n---")
