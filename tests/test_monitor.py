from core.fileutils import format_gb
from core.monitor import get_cpu, get_disk, get_ram, snapshot

# Har laptop ke numbers alag hote hain, isliye exact value nahi,
# sirf "sensible" hai ya nahi woh check karte hain.


def test_get_ram_is_sensible():
    ram = get_ram()
    assert ram["total"] > 0
    assert 0 <= ram["used"] <= ram["total"]
    assert 0 <= ram["available"] <= ram["total"]
    assert 0 <= ram["percent"] <= 100


def test_get_cpu_is_sensible():
    cpu = get_cpu(interval=0.1)
    assert 0 <= cpu["percent"] <= 100
    assert cpu["threads"] >= 1


def test_get_disk_is_sensible():
    disk = get_disk()
    assert disk["total"] > 0
    assert disk["used"] + disk["free"] <= disk["total"] * 1.01
    assert 0 <= disk["percent"] <= 100


def test_snapshot_has_all_parts():
    assert set(snapshot()) == {"ram", "cpu", "disk"}


def test_format_gb():
    assert format_gb(1024**3) == "1.0 GB"
    assert format_gb(8 * 1024**3) == "8.0 GB"
