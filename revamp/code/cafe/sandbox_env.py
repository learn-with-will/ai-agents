# cafe/sandbox_env.py
import anthropic

client = anthropic.Anthropic()

environment = client.beta.environments.create(
    name="cafe-reports",
    config={
        "type": "cloud",
        "networking": {"type": "limited", "allowed_hosts": ["cornercafe.example"]},
    },
)
print(f"Environment ID: {environment.id}")
