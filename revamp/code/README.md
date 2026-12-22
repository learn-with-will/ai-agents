# Course code

The code shown in the lessons. Python 3.11 or later. Nothing here costs money or needs a key.

- `python run_hosted.py gemini` (or `openai`, `claude`): 28 agent scripts through that provider's real
  package, answered by `standin.py`. It checks that the provider's own items come back unchanged, that every
  tool call gets its result, and that every schema fits the provider's rules.
- `python run_samples.py`, `python run_5_4.py`: lessons 2.2, 4.1, 5.1 and the three runners of 5.4.
- `bash live_all.sh OUT try_office ...`: scripts on a real local model (Ollama), one output file each.
  `live.py` sends them to a test server on port 11435; set `LIVE_URL` for another.
- `pyright`: types.
- From the repo root: `python revamp/sync_code.py [--check]` copies this code into the lessons, and
  `python revamp/check_general.py --links` checks provider balance, wording and source links.
