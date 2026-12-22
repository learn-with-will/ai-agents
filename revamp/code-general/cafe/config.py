# cafe/config.py
import os
from cafe.model import Model


def get_model() -> Model:
    """The model the café uses. Set CAFE_MODEL to gemini, ollama, openai or claude."""
    provider = os.environ.get("CAFE_MODEL", "gemini")
    if provider == "gemini":
        from cafe.gemini_model import GeminiModel
        return GeminiModel("gemini-helium")
    if provider == "claude":
        from cafe.claude_model import ClaudeModel
        return ClaudeModel("claude-opus-5-6")
    import openai
    from cafe.openai_model import OpenAIModel
    if provider == "ollama":
        local = openai.OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
        return OpenAIModel("qwen3:8b", local)
    return OpenAIModel("gpt-6.2-sol")
