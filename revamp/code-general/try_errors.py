# try_errors.py
import openai
from cafe.explain_error import explain
from cafe.model import Model
from cafe.openai_model import OpenAIModel


def attempt(model: Model) -> None:
    try:
        print(model.reply("Be brief.", ["Hello!"], []).text)
    except Exception as error:
        print(explain(error))


local = openai.OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
attempt(OpenAIModel("qwen3:80b", local))  # a typo in the model name
nobody = openai.OpenAI(base_url="http://localhost:9999/v1/", api_key="ollama")
attempt(OpenAIModel("qwen3:8b", nobody))  # nothing runs at this address
