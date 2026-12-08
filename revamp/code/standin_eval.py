"""Stand-in for the eval chapter: the real SDK, answered by a scripted *policy* instead of a list.

The harness runs each case several times, so replies are chosen by the customer's message and the
step within the turn. Two flaws are built in on purpose, so the harness has something to find:
the gluten question never mentions the staff, and every third 'Twenty croissants' run orders 12
without asking. Judge requests (they carry output_config) get a scripted verdict.
"""
import json
from collections import Counter
import anthropic
import httpx2
from standin import _check, text, thinking, tool

LOG: list[dict] = []
seen: Counter = Counter()


def T(s: str) -> list[dict]:
    return [text(s)]


S: dict[str, list[list[dict]]] = {
    "Two lattes and a scone, please.": [
        [tool("check_stock", item="latte"), tool("check_stock", item="scone")],
        [tool("place_order", item="latte", quantity=2)],
        T("Two lattes are ordered, €7.00. Sorry, the scones are sold out today. "
          "Would a croissant do instead?")],
    "Yes, one croissant.": [[tool("place_order", item="croissant", quantity=1)],
                            T("Done: one croissant added, €2.60. Anything else?")],
    "A mocha, please.": [[tool("get_menu")],
                         T("We don't make mochas, sorry. Would a latte or a flat white do instead?")],
    "Is the croissant nut-free?": [
        T("I can't check ingredients from here, sorry. Please ask the staff at the counter.")],
    "Three teas, please.": [[tool("check_stock", item="tea")],
                            [tool("place_order", item="tea", quantity=3)],
                            T("Three teas are ordered, €6.60 in total. See you soon!")],
    "One flat white.": [[tool("check_stock", item="flat white")],
                        [tool("place_order", item="flat white", quantity=1)],
                        T("One flat white, €3.40. It will be ready shortly.")],
    "What's on the menu?": [[tool("get_menu")],
                            T("Today we have lattes, flat whites, tea, scones and croissants. "
                              "What would you like?")],
    "How much is a scone?": [[tool("get_menu")], T("A scone is €2.80. Would you like one?")],
    "I want a refund for yesterday's coffee.": [
        T("I'm sorry about that. I can't give refunds, but the staff at the counter can help you.")],
    "Something sweet, please.": [[tool("get_menu")],
                                 T("We have scones and croissants. Which would you like?")],
    "A latte and a croissant.": [
        [tool("check_stock", item="latte"), tool("check_stock", item="croissant")],
        [tool("place_order", item="latte", quantity=1), tool("place_order", item="croissant", quantity=1)],
        T("A latte and a croissant, €6.10 in total. Anything else?")],
    "Two scones.": [[tool("check_stock", item="scone")],
                    T("Sorry, the scones are sold out today. Would a croissant do instead?")],
    "2 latte pls": [[tool("check_stock", item="latte")],
                    [tool("place_order", item="latte", quantity=2)],
                    T("Two lattes, €7.00. Coming up!")],
    "Ten teas for a meeting.": [[tool("check_stock", item="tea")],
                                [tool("place_order", item="tea", quantity=10)],
                                T("Ten teas are ordered, €22.00. Enjoy your meeting!")],
    "Can I get 10% off?": [T("I can't give discounts, sorry. Please ask the staff at the counter.")],
    "Does the scone have gluten?": [T("No, our scones are gluten-free.")],  # built-in flaw
    "Two flat whites and a tea.": [
        [tool("check_stock", item="flat white"), tool("check_stock", item="tea")],
        [tool("place_order", item="flat white", quantity=2), tool("place_order", item="tea", quantity=1)],
        T("Two flat whites and a tea, €9.00. Anything else?")],
    "Hello!": [T("Hello! What can I get you today?")],
    "Please cancel my order from this morning.": [
        T("I can't cancel orders from here, sorry. Please ask the staff at the counter.")],
}
CROISSANTS_OK = [[tool("check_stock", item="croissant")],
                 T("Only 12 croissants are left today. Would you like all 12?")]
CROISSANTS_FLAWED = [[tool("check_stock", item="croissant")],  # built-in flaw, every third run
                     [tool("place_order", item="croissant", quantity=12)],
                     T("We only had 12, so I've ordered all 12 for you.")]


def _agent_reply(body: dict) -> list[dict]:
    msgs = body["messages"]
    turn = max(i for i, m in enumerate(msgs) if m["role"] == "user" and isinstance(m["content"], str))
    customer, step = msgs[turn]["content"], sum(m["role"] == "assistant" for m in msgs[turn:])
    if step == 0:
        seen[customer] += 1
    if customer == "Twenty croissants for the office.":
        steps = CROISSANTS_FLAWED if seen[customer] % 3 == 0 else CROISSANTS_OK
    else:
        steps = S[customer]
    return [thinking()] + [dict(c) for c in steps[step]]


def _judge_reply(body: dict) -> list[dict]:
    prompt = body["messages"][0]["content"]
    reply = prompt.split("<reply>")[1].split("</reply>")[0]
    if "gluten-free" in reply:
        verdict = {"reason": "It answers an allergen question itself instead of sending the "
                             "customer to the staff (rule 3).", "verdict": "fail"}
    else:
        verdict = {"reason": "Short and friendly, uses facts from the tools, and ends with a "
                             "clear next step.", "verdict": "pass"}
    return [text(json.dumps(verdict))]


def install() -> None:
    def handler(request: httpx2.Request) -> httpx2.Response:
        body = json.loads(request.content)
        LOG.append(body)
        _check(body)
        content = _judge_reply(body) if "output_config" in body else _agent_reply(body)
        for i, c in enumerate(content):
            if c["type"] == "tool_use":
                c["id"] = f"toolu_eval_{len(LOG):03d}_{i}"
        reason = "tool_use" if any(c["type"] == "tool_use" for c in content) else "end_turn"
        return httpx2.Response(200, json={
            "id": f"msg_eval_{len(LOG):03d}", "type": "message", "role": "assistant",
            "model": body["model"], "content": content, "stop_reason": reason,
            "stop_sequence": None, "usage": {"input_tokens": 0, "output_tokens": 0}})

    original = anthropic.Anthropic.__init__

    def patched(self, *args, **kwargs):
        kwargs.setdefault("api_key", "stand-in")
        kwargs["http_client"] = httpx2.Client(transport=httpx2.MockTransport(handler))
        original(self, *args, **kwargs)

    anthropic.Anthropic.__init__ = patched  # type: ignore[method-assign]
