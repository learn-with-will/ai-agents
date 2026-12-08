# cafe/managed.py
import anthropic

client = anthropic.Anthropic()

agent = client.beta.agents.create(
    name="Corner Café nightly report",
    model="claude-opus-5-5",
    system="You write Corner Café's nightly sales report from the files you are given.",
    tools=[{"type": "agent_toolset_20260401",
            "configs": [{"name": "web_search", "enabled": False},
                        {"name": "web_fetch", "enabled": False}]}],
)
environment = client.beta.environments.create(
    name="cafe-reports",
    config={"type": "cloud", "networking": {"type": "limited"}},
)
print(agent.id, environment.id)  # create once; keep the IDs
