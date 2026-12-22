# cafe/hosted_claude.py
import anthropic
from cafe.sales_tools import SALES

client = anthropic.Anthropic()
agent = client.beta.agents.create(  # create once, then reuse its id
    name="Sales reports", model="claude-opus-5-6",
    system="You write Corner Café's sales reports. Calculate with code.",
    tools=[{"type": "agent_toolset_20260401"}])
place = client.beta.environments.create(
    name="reports", config={"type": "cloud", "networking": {"type": "limited"}})
session = client.beta.sessions.create(agent=agent.id, environment_id=place.id)
sales = (SALES / "2026-12-07.csv").read_text(encoding="utf-8")
with client.beta.sessions.events.stream(session.id) as events:
    client.beta.sessions.events.send(session.id, events=[{"type": "user.message", "content": [
        {"type": "text", "text": f"Write a short sales report from this file:\n{sales}"}]}])
    for event in events:
        if event.type == "agent.message":
            print("".join(b.text for b in event.content if b.type == "text"))
        elif event.type == "session.status_idle":
            break
