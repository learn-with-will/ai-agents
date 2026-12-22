# try_agents_ollama.py
from agents import OpenAIResponsesModel, set_tracing_disabled
from openai import AsyncOpenAI
from cafe import runner_openai

set_tracing_disabled(True)
local = AsyncOpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
runner_openai.agent.model = OpenAIResponsesModel(model="qwen3:8b", openai_client=local)
print(runner_openai.ask("One tea, please."))
