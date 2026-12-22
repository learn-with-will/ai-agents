# cafe/hosted_openai.py
from openai import OpenAI
from cafe.sales_tools import SALES

sales = (SALES / "2026-12-07.csv").read_text(encoding="utf-8")
with OpenAI().beta.agents.sessions.create(
        agent={"model": "gpt-6.2-sol",
               "instructions": "You write Corner Café's sales reports. Calculate with code."},
        environment={"type": "openai_hosted"},
        input=f"Write a short sales report from this file:\n{sales}",
        stream=True) as events:
    for event in events:
        print(event.type)
