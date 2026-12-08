# cafe/safe_ask.py
import anthropic

client = anthropic.Anthropic()


def safe_ask(question: str, model: str = "claude-opus-5-5") -> str:
    try:
        reply = client.messages.create(
            model=model, max_tokens=16000,
            messages=[{"role": "user", "content": question}],
        )
    except anthropic.NotFoundError:
        return f"404: check the model ID '{model}'"
    except anthropic.AuthenticationError:
        return "401: sign in again or check ANTHROPIC_API_KEY"
    except anthropic.RateLimitError:
        return "429: too many requests (or the spend cap); try again later"
    except anthropic.InternalServerError as e:
        return f"{e.status_code}: Anthropic's side; the SDK already retried"
    except anthropic.APIConnectionError:
        return "no connection to the API"
    if reply.stop_reason == "max_tokens":
        return "The reply was cut off: raise max_tokens."
    return "".join(b.text for b in reply.content if b.type == "text")
