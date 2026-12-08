import os, sys, tempfile
sys.path.insert(0, os.getcwd())
os.chdir(tempfile.mkdtemp())
from cafe.memory import forget, recall, remember_usual
from cafe.with_memory import system_prompt_for

print(remember_usual("cust-0042", "two oat lattes", consent=False))
print(remember_usual("cust-0042", "two oat lattes", consent=True))
print("recall:", recall("cust-0042"))
print(system_prompt_for("cust-0042").splitlines()[-1])
print(forget("cust-0042"))
print("recall after forget:", recall("cust-0042"))
