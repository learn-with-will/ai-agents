# try_resilient.py
import openai
from cafe.config import get_model
from cafe.limits import Limits
from cafe.openai_model import OpenAIModel
from cafe.resilient import ResilientModel
from cafe.assistant import SYSTEM
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool

down = OpenAIModel("a model that is down", openai.OpenAI(
    base_url="http://localhost:9999/v1/", api_key="x", max_retries=2, timeout=20))
model = ResilientModel([down, get_model()])
print(run_loop(SYSTEM, TOOLS, run_tool, ["Two teas, please."], Limits(max_seconds=120), model))
