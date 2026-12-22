# cafe/config.py
import os
from cafe.model import Model

NAMES = {  # provider: (the usual model, a smaller one for simple jobs)
    "gemini": ("gemini-helium", "gemini-3.5-flash-lite"),
    "ollama": ("qwen3:8b", "qwen3:8b"),
    "openai": ("gpt-6.2-sol", "gpt-6-luna"),
    "claude": ("claude-opus-5-6", "claude-haiku-5-5"),
}


def get_model(small: bool = False) -> Model:
    """The café's model. Set CAFE_MODEL to gemini, ollama, openai or claude."""
    provider = os.environ.get("CAFE_MODEL", "gemini")
    name = NAMES[provider][small]
    if provider == "gemini":
        from cafe.gemini_model import GeminiModel
        return GeminiModel(name)
    if provider == "claude":
        from cafe.claude_model import ClaudeModel
        return ClaudeModel(name)
    import openai
    from cafe.openai_model import OpenAIModel
    if provider == "ollama":
        return OpenAIModel(name, openai.OpenAI(base_url="http://localhost:11434/v1/",
                                               api_key="ollama"))
    return OpenAIModel(name)
