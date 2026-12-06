import time
from datetime import datetime
from pathlib import Path

path = Path("main.py")
stat = path.stat()

print("Size (bytes):", stat.st_size)
print("Modified   :", datetime.fromtimestamp(stat.st_mtime))
print("Accessed   :", datetime.fromtimestamp(stat.st_atime))

# Umar calculate karo (Days mein)
age_days = (time.time() - stat.st_mtime) / 86400
print(f"Age: {age_days:.1f} days")
