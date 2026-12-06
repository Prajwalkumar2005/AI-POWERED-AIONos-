import psutil


def test_psutil_reports_ram():
    assert psutil.virtual_memory().total > 0
