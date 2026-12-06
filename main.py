from pathlib import Path

import psutil

ram = psutil.virtual_memory()
disk = psutil.disk_usage(Path.home().anchor)

print("AI-OS v0.0.1 is alive!")
print(f"Total RAM : {ram.total / (1024**3):.1f} GB")
print(f"Used RAM  : {ram.percent}%")
print(f"Total Disk: {disk.total / (1024**3):.0f} GB")
print(f"Disk Used : {disk.percent}%")
