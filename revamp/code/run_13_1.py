import standin
from standin import thinking, text
standin.install([
    [thinking(), text("- New on the menu: the vegan wrap\n- Friday's live music\n- Opening hours over the holidays")],
    [thinking(), text("- New on the menu: the vegan wrap\n- This week's special: pumpkin scones\n- Friday's live music")],
    [thinking(), text(" ".join(["word"] * 230))],
    [thinking(), text(" ".join(["word"] * 180))],
])
import cafe.newsletter as n
real = n.outline_problems
def shown(text_: str, special: str) -> list[str]:
    p = real(text_, special); print("gate:", p or "passed"); return p
n.outline_problems = shown
import cafe.newsletter_chain as c
c.outline_problems = shown
draft = c.newsletter("Vegan wrap is new. Special: pumpkin scones. Live music Friday. Holiday hours.", "pumpkin scones")
print("requests:", len(standin.LOG), "| final draft words:", len(draft.split()))
for i, b in enumerate(standin.LOG, 1):
    print(i, b["messages"][0]["content"][:70].replace("\n", " "))
