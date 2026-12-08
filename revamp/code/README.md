# Course code and checks

`cafe/` is the café package exactly as the lessons show it. `standin.py` is the stand-in model:
the real `anthropic` SDK with its HTTP answered by a script (`httpx2.MockTransport`), which also
checks each request against the documented tool-use rules. `run_<lesson>.py` runs a lesson's code
against it. No request reaches the Claude API, so nothing here costs money.

    uv venv --python 3.14 .venv
    uv pip install anthropic mcp claude-agent-sdk pydantic numpy opentelemetry-sdk pyright
    .venv/Scripts/pyright cafe          # pythonVersion 3.10, see pyrightconfig.json
    .venv/Scripts/python run_5_1.py
