import psutil

ram = psutil.virtual_memory()
print("AI-OS v0.0.1 is alive!")
print(f"Total RAM: {ram.total / (1024**3):.1f} GB")
print(f"Used RAM: {ram.percent}%")