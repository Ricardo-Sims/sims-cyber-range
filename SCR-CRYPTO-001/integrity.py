"""Read-only SHA-256 comparison of two synthetic laboratory files."""
import hashlib
from pathlib import Path


def calculate_sha256(file_path: Path) -> str:
    return hashlib.sha256(file_path.read_bytes()).hexdigest()


def verify_integrity(baseline: Path, target: Path) -> bool:
    baseline_hash = calculate_sha256(baseline)
    target_hash = calculate_sha256(target)
    print(f"[BASELINE] {baseline_hash}")
    print(f"[CURRENT]  {target_hash}")
    return baseline_hash == target_hash


if __name__ == "__main__":
    baseline = Path("baseline.txt")
    target = Path("sample.txt")
    if not baseline.is_file() or not target.is_file():
        print("[ERROR] Required laboratory files not found.")
    elif verify_integrity(baseline, target):
        print("[PASS] File integrity verified.")
    else:
        print("[ALERT] File integrity mismatch detected.")
