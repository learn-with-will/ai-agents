# cafe/managed_run.py
import anthropic

client = anthropic.Anthropic()
AGENT_ID, ENVIRONMENT_ID = "agent_...", "env_..."  # from cafe/managed.py

session = client.beta.sessions.create(agent=AGENT_ID, environment_id=ENVIRONMENT_ID,
                                      title="Report for 7 December")
with client.beta.sessions.events.stream(session.id) as stream:
    client.beta.sessions.events.send(session.id, events=[{
        "type": "user.message",
        "content": [{"type": "text", "text": "Write yesterday's sales report."}]}])
    for event in stream:
        if event.type == "agent.message":
            for block in event.content:
                if block.type == "text":
                    print(block.text, end="")
        elif event.type == "agent.tool_use":
            print(f"\n[tool] {event.name}")
        elif event.type == "session.status_idle":
            break
