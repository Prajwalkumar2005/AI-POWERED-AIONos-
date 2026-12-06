# 1. Variables aur f-strings
name = "AI-OS"
days = 90
print(f"{name} archives files older than {days} days")

# 2. List (kai cheezein ek saath)
folders = ["Downloads", "Documents", "Desktop"]
folders.append("Pictures")
print(folders[0], len(folders))

# 3. Dictionary (key -> value)
file_info = {"name": "tax.pdf", "size_mb": 2.5, "archived": False}
print(file_info["name"])

# 4. Loop (har folder pe ghoomo)
for folder in folders:
    print("Scanning", folder)

# 5. If / else (decision making)
size_mb = 120
if size_mb > 100:
    print("Big file")
else:
    print("Small file")


# 6. Function (bytes ko MB mein convert karo)
def to_mb(size_bytes: int) -> float:
    return size_bytes / (1024 * 1024)


print(to_mb(5_000_000))
