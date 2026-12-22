# cafe/stream_claude.py
import anthropic

with anthropic.Anthropic().messages.stream(
        model="claude-opus-5-6", max_tokens=16000,
        messages=[{"role": "user", "content": "Describe a flat white in three sentences."}]) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    message = stream.get_final_message()  # the whole reply, for the loop
