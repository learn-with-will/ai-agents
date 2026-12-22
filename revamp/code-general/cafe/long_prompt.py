# cafe/long_prompt.py
from cafe.index import DOCS
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES

# Caching needs a long beginning, so the café's documents are in here ten times.
LONG_PROMPT = SYSTEM_PROMPT_WITH_EXAMPLES + "\n".join(
    path.read_text(encoding="utf-8") for path in sorted(DOCS.glob("*.md"))) * 10
QUESTIONS = ["When do you open on Saturday?", "Do you have soy milk?"]
