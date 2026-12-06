import os
import time
from pathlib import Path

SANDBOX = Path("sandbox")


def make_file(name: str, size_kb: int, age_days: int) -> None:
    path = SANDBOX / name
    path.parent.mkdir(parents=True, exist_ok=True)  # Folder banao agar nahi hai
    path.write_bytes(b"x" * size_kb * 1024)  # Nakli size bharo
    ts = time.time() - age_days * 86400  # Puraana time calculate karo
    os.utime(path, (ts, ts))  # File ki umar badal do


# 5 Nakli files create karo:
make_file("tax_2023.pdf", 500, 200)  # 200 din purani (Purani!)
make_file("old_photo.jpg", 3000, 400)  # 400 din purani (Purani!)
make_file("notes/meeting.txt", 10, 120)  # 120 din purani (Purani!)
make_file("resume.docx", 80, 20)  # 20 din purani (Nayi!)
make_file("project/code.py", 5, 3)  # 3 din purani (Nayi!)

print("Sandbox ready! 5 dummy files created.")
