# Course code (general edition)

The code shown in the lessons listed in `../done.txt`. `../code/` holds the December edition until
every lesson has moved over.

Python 3.11 or later, with `anthropic`, `openai` and `google-genai`.

- `python run_samples.py`: every sample on the real Gemini, OpenAI and Claude SDKs, answered by
  `standin.py`. No key, no network, no cost. It checks that provider items come back unchanged and
  that every tool call gets its result.
- `CAFE_MODEL=ollama python run_live.py`: the lesson 5.1 agent on a real local model.
- `pyright`: types.
- From the repo root: `python revamp/sync_code.py [--check]` copies this code into the lessons, and
  `python revamp/check_general.py --links` checks provider balance, wording and source links.
