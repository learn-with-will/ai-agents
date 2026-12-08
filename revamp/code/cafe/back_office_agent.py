# cafe/back_office_agent.py
import asyncio
from claude_agent_sdk import AssistantMessage, ClaudeAgentOptions, ResultMessage, query

OPTIONS = ClaudeAgentOptions(
    cwd="sales",  # one CSV file of orders per day
    system_prompt=("You answer Corner Café's owner's questions about sales. "
                   "Use only the CSV files in this folder, and say which files you read."),
    allowed_tools=["Read", "Glob", "Grep"],  # approved without asking
    disallowed_tools=["Bash", "Write", "Edit"],  # removed from the request
    permission_mode="dontAsk",  # any other call is denied, not asked about
    model="claude-opus-5-5",
    max_turns=20,
)


async def ask(question: str) -> str:
    answer = ""
    async for message in query(prompt=question, options=OPTIONS):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if hasattr(block, "name"):
                    print(f"  [tool] {getattr(block, 'name')}")
        elif isinstance(message, ResultMessage):
            answer = message.result or f"Stopped: {message.subtype}"
    return answer


if __name__ == "__main__":
    print(asyncio.run(ask("How many lattes did we sell on 7 December?")))
