"""System monitor: RAM, CPU aur disk ki health. Sirf padhta hai, kuch change nahi karta."""

from pathlib import Path

import psutil


def default_disk() -> str:
    """System drive ka root: Windows par 'C:\\', Linux/Mac par '/'."""
    return Path.home().anchor


def get_ram() -> dict:
    """Total, used, free RAM (bytes mein) aur percent used."""
    mem = psutil.virtual_memory()
    return {
        "total": mem.total,
        "used": mem.total - mem.available,
        "available": mem.available,
        "percent": mem.percent,
    }


def get_cpu(interval: float = 1.0) -> dict:
    """CPU kitna busy hai (percent) aur kitne cores hain."""
    return {
        "percent": psutil.cpu_percent(interval=interval),
        "cores": psutil.cpu_count(logical=False),
        "threads": psutil.cpu_count(logical=True),
    }


def get_disk(path: str | None = None) -> dict:
    """Ek drive ka total, used, free space (bytes mein) aur percent used."""
    usage = psutil.disk_usage(path or default_disk())
    return {
        "total": usage.total,
        "used": usage.used,
        "free": usage.free,
        "percent": usage.percent,
    }


def snapshot() -> dict:
    """Ek hi baar mein poori system health: RAM + CPU + disk."""
    return {"ram": get_ram(), "cpu": get_cpu(), "disk": get_disk()}
