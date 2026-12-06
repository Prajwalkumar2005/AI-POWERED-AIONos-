import time
from pathlib import Path


def age_in_days(path: Path) -> float:
    """Last used = naya wala out of accessed/modified."""
    stat = path.stat()
    last_used = max(stat.st_atime, stat.st_mtime)
    return (time.time() - last_used) / 86400


def find_old_files(folder: Path, days: int) -> list[Path]:
    """Folder ke andar saari files jo `days` se purani hain. Sirf padhta hai."""
    old: list[Path] = []
    for path in folder.rglob("*"):
        if not path.is_file():
            continue
        try:
            if age_in_days(path) > days:
                old.append(path)
        except OSError:
            continue  # file lock ya permission issue, chhod do
    return old


def format_size(size_bytes: int) -> str:
    return f"{size_bytes / (1024 * 1024):.2f} MB"


def format_gb(size_bytes: int) -> str:
    """RAM aur disk jaise bade numbers ke liye: bytes ko GB mein."""
    return f"{size_bytes / (1024**3):.1f} GB"
