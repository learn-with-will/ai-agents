# cafe/office_claude.py
import asyncio
from claude_agent_sdk import ClaudeAgentOptions, ResultMessage, query
from cafe.sales_tools import SALES

OPTIONS = ClaudeAgentOptions(
    model="claude-opus-5-6", max_turns=10, cwd=str(SALES),
    system_prompt="You answer questions about Corner Café's sales from the CSV files here.",
    allowed_tools=["Read", "Glob", "Grep"],  # these run without asking
    disallowed_tools=["Bash", "Write", "Edit"],  # these are taken away
    permission_mode="dontAsk",  # anything else is refused
)


async def ask_async(question: str) -> str:
    async for message in query(prompt=question, options=OPTIONS):
        if isinstance(message, ResultMessage):
            return message.result or f"stopped: {message.subtype}"
    return "no result"


def ask(question: str) -> str:
    return asyncio.run(ask_async(question))
