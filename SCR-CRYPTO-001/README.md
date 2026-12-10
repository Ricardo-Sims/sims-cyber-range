# SCR-CRYPTO-001 — Sims Secure Encryption Utility (SSEU)

**Development release v0.1.0 | December 9, 2026**

Maintainer: Ricardo Sims. This is an AI-assisted defensive cybersecurity learning project, not a production encryption product.

## Scope

The first release implements read-only SHA-256 file comparison for synthetic laboratory data. The planned cryptography prototype is not included. The original recursive encryption utility is not distributed.

## Learning outcomes

- Scrypt derives key material from a password and salt.
- AES is a symmetric block cipher; GCM provides authenticated encryption.
- Salts support key derivation; GCM nonces must not repeat with the same key.
- SHA-256 compares content; a mismatch does not establish malicious intent.
- Separating responsibilities enables independent testing.

## Source review and design

Static review of the earlier AI-assisted utility identified recursive file processing, disabled confirmation and unnecessary script copying as safety concerns. The proposed redesign restricts scope, preserves originals, prevents overwrites and emphasizes testing. No runtime validation of the original utility was conducted.

## Evidence from Windows laboratory

| Evidence | SHA-256 |
|---|---|
| Original sample | `a7d5062489869585722b64f7f8244ebc3086e23110de35fc33dfb68a2b0e5399` |
| Modified sample | `64eab203cc92d3d16f21b2c488649c82ace611337a030d5261a7d42c8d5489d0` |

Python and PowerShell produced matching digests for each sample, as shown in the submitted screenshots. The modified sample differed from the baseline. Manual CLI validation was reported as one of four tests passing; the cause remains unresolved. Five conceptual questions were answered correctly after reinforcement (four of five on first attempt).

## Run the demonstration

From this directory, use `python integrity.py` to compare the included identical synthetic samples. Edit only the synthetic `sample.txt` to observe a mismatch. Run `python -m unittest test_integrity -v` for isolated automated tests. Python standard library only.

## Automated validation

Five unit tests passed in the assistant's build environment: identical files, modified file, missing target, missing baseline and digest length. This is not evidence that the learner ran the tests on Windows. The missing-baseline case was added during packaging. Tests exercise functions, not every CLI path.

## Limitations and next steps

The baseline must be trusted. Files are read into memory; large-file handling and permission errors remain untested. CLI exit statuses and audit logging are not yet implemented. Future development will focus on safe, explicitly scoped cryptographic demonstrations and reproducible validation.
