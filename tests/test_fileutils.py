import os
import time

from core.fileutils import age_in_days, find_old_files


def make(path, age_days):
    path.write_text("data")
    ts = time.time() - age_days * 86400
    os.utime(path, (ts, ts))


def test_age_in_days(tmp_path):
    f = tmp_path / "a.txt"
    make(f, 100)
    assert 99 < age_in_days(f) < 101


def test_find_old_files_only_returns_old(tmp_path):
    old = tmp_path / "old.txt"
    new = tmp_path / "new.txt"
    make(old, 200)
    make(new, 5)
    result = find_old_files(tmp_path, days=90)
    assert result == [old]
