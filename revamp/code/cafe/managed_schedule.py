# cafe/managed_schedule.py
import anthropic

client = anthropic.Anthropic()
AGENT_ID, ENVIRONMENT_ID = "agent_...", "env_..."  # from cafe/managed.py

deployment = client.beta.deployments.create(
    name="Nightly sales report",
    agent=AGENT_ID,
    environment_id=ENVIRONMENT_ID,
    initial_events=[{"type": "user.message",
                     "content": [{"type": "text", "text": "Write today's sales report."}]}],
    schedule={"type": "cron", "expression": "0 22 * * *", "timezone": "Europe/London"},
)
print(deployment.id)
