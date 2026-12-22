# cafe/resilient.py
import threading
from cafe.model import Message, Model, Reply, Schema, Tool


class ResilientModel:
    """Tries several models in turn, with a limit on requests at the same time."""

    def __init__(self, models: list[Model], at_once: int = 4):
        self.models, self.slots = models, threading.BoundedSemaphore(at_once)

    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        started = any(isinstance(m, Reply) for m in messages)
        for model in self.models[:1] if started else self.models:
            try:
                with self.slots:  # the fifth request waits here for a free slot
                    reply = model.reply(system, messages, tools, schema)
            except Exception as error:
                status = getattr(error, "status_code", None)
                if status is not None and status < 500 and status != 429:
                    raise  # our own mistake, and it would fail everywhere
                print(f"  [gave up on {getattr(model, 'name', model)}] {type(error).__name__}")
                continue
            self.models = [model]  # stay with it for the rest of the conversation
            return reply
        raise RuntimeError("no model could answer")
