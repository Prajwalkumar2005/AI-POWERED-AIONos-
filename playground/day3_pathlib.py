from pathlib import Path

home = Path.home()  # Aapka user folder (C:\Users\LENOVO)
here = Path.cwd()  # Current Working Directory (AIPOWEROS folder)
docs = home / "Documents"  # "/" lagane se path apne aap jud jata hai

print("Home folder:", home)
print("Docs exists?:", docs.exists())  # Check karega ki kya yeh folder sach mein hai

# Ek file ka anatomy (postmortem)
f = Path("main.py")
print("Full Name :", f.name)  # main.py
print("Base Name :", f.stem)  # main (extension ke bina)
print("Extension :", f.suffix)  # .py
print("Parent Dir:", f.parent)  # Kiske andar hai
print("Is File?  :", f.is_file())  # File hai ya folder?
print("Is Folder?:", f.is_dir())

print("\n--- Folder ke andar ki files ---")
# Current folder ke andar ki saari cheezein print karo
for item in here.iterdir():
    print(item.name)
