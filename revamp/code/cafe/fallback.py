# cafe/fallback.py
import anthropic

client = anthropic.Anthropic()

response = client.beta.messages.create(
    model="claude-opus-5-5", max_tokens=16000,
    messages=[{"role": "user", "content": "Write today's specials board."}],
    fallbacks="default", betas=["server-side-fallback-2026-07-01"],
)
fallback_ran = any(i.type == "fallback_message" for i in response.usage.iterations or [])
print(response.model, response.stop_reason, "fallback ran:", fallback_ran)
