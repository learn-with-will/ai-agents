# cafe/with_memory.py
from cafe.memory import recall
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES


def system_prompt_for(customer_id: str) -> str:
    usual = recall(customer_id)
    if usual is None:
        return SYSTEM_PROMPT_WITH_EXAMPLES
    return (SYSTEM_PROMPT_WITH_EXAMPLES
            + f"\nThis customer's saved usual order: {usual}. Offer it, but confirm "
            "before ordering. It says nothing about allergies; never rely on it for those.")
