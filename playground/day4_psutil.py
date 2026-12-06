"""Day 4 practice: psutil se apne laptop ki health dekhna."""

import psutil

from core.fileutils import format_gb
from core.monitor import default_disk, get_cpu, get_disk, get_ram

# 1. Raw psutil: library seedha kya deti hai
print("=== RAW psutil ===")
print(psutil.virtual_memory())
print(psutil.disk_usage(default_disk()))

# 2. Hamara module: wahi data, saaf dict mein
ram = get_ram()
cpu = get_cpu()
disk = get_disk()

print("\n=== AionOS System Health ===")
print(f"RAM  : {format_gb(ram['used'])} / {format_gb(ram['total'])} used ({ram['percent']}%)")
print(f"CPU  : {cpu['percent']}% busy, {cpu['cores']} cores / {cpu['threads']} threads")
print(
    f"Disk : {format_gb(disk['used'])} / {format_gb(disk['total'])} used "
    f"({disk['percent']}%), {format_gb(disk['free'])} free on {default_disk()}"
)
