# cafe/hosted_gemini.py
from google import genai
from cafe.sales_tools import SALES

client = genai.Client(http_options={"api_version": "v1beta"})
reply = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="Write a short sales report from sales.csv.",
    environment={"type": "remote", "sources": [{
        "type": "inline", "target": "sales.csv",
        "content": (SALES / "2026-12-07.csv").read_text(encoding="utf-8")}]},
)
print(reply.output_text)
