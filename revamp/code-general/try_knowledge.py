# try_knowledge.py
from cafe.knowledge_assistant import ask

for question in ["Can I have a flat white without dairy? And is the croissant OK for my nut allergy?",
                 "Can I bring my dog inside?"]:
    print("You:", question)
    print("Café:", ask(question))
