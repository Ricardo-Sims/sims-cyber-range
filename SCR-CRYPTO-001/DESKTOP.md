# SSEU v0.2.0 — Desktop preview

Launch from SCR-CRYPTO-001 with Python 3.12 or 3.13: `python desktop.py`.
Tkinter is required (included in standard Windows Python installations).
No third-party Python dependencies. The original CLI remains unchanged.

Select one file for SHA-256 hashing or two files for comparison. Results and up to 100 recent successful analyses stay in memory for the current session. Files are never modified or uploaded. Hash mismatches indicate different content, not necessarily malicious activity.

## Validation before release

Run `python -m unittest test_integrity test_desktop -v`.
Manually launch on Windows, test file selection, matching and changed synthetic samples, missing file errors, and closing during analysis. The existing hash engine reads entire files into memory; use small laboratory samples. Closing during a running hash may leave the process active until the read finishes. No encryption, drag-and-drop, persistent audit log or executable packaging is implemented. GUI execution and new test results remain unverified until run.
