# try_catering.py
import sys
from cafe.catering_agent import plan_catering

plan_catering(" ".join(sys.argv[1:]) or "Lunch for 40 on Friday, 10 of them vegan: a main "
              "and a lemonade each. Delivery please.")
