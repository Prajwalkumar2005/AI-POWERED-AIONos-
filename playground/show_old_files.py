from pathlib import Path

from core.fileutils import age_in_days, find_old_files, format_size

# Sandbox mein 90 din se purani files dhoondho:
old_files = find_old_files(Path("sandbox"), days=90)

total = 0
for f in old_files:
    size = f.stat().st_size
    total += size
    print(f"{f.name:20} {age_in_days(f):6.0f} days  {format_size(size)}")

print(f"\n{len(old_files)} old files found, {format_size(total)} can be freed!")
