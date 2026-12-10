# SCR-SEC-LAB-001 | Cryptographic Integrity and Automated Detection

## Laboratory Information

| Field | Details |
|---|---|
| Analyst | Ricardo Sims |
| Date | December 9, 2026 |
| Environment | Local Windows Workstation |
| Shell | PowerShell |
| Classification | Defensive Security |
| Status | Completed |
| Assessment | 100% |

## Executive Summary

This laboratory demonstrated the application of cryptographic
hashing to file integrity monitoring and automated detection
of unauthorized or unexpected file modifications.

The analyst established a baseline SHA-256 hash, modified
a controlled laboratory artifact, calculated a secondary
hash, and evaluated the results using Boolean logic.

## Laboratory Objectives

- Understand cryptographic hashing.
- Establish an integrity baseline.
- Detect modifications to file contents.
- Interpret Boolean comparison results.
- Implement basic automated detection logic.
- Classify security controls.

## Technical Environment

- Microsoft Windows
- PowerShell
- SHA-256 cryptographic hashing
- Controlled laboratory files

## Evidence Registry

### E001 - Baseline SHA-256

```text
9EB9FAC4B29F4BDCC85CAE12F27E225C59250822D428B626F035A67C73B96A30
```

### E002 - Modified SHA-256

```text
FD10C2F33F7500B46AF8C93D614644B91FAF7480FFC329C8822BDB658BA0A4E3
```

## Technical Findings

| Observation | Result |
|---|---|
| Baseline hash collected | Successful |
| Secondary hash collected | Successful |
| Hash comparison | Different |
| Boolean inequality result | True |
| Automated detection result | ALERT |
| Control category | Technical |
| Control type | Detective |

## Detection Methodology

The following pseudocode illustrates the detection logic:

```text
Collect baseline file hash
Collect current file hash

IF current hash differs from baseline hash:
    Generate ALERT
ELSE:
    Report integrity unchanged
```

The hash mismatch established that the file contents
differed from the original baseline.

A mismatch alone does not establish malicious activity.
Additional investigation would be necessary to determine
the cause, authorization, and impact of the modification.

## Security+ Alignment

- Integrity within the CIA triad
- Cryptographic hashing
- Technical security controls
- Detective security controls
- Security monitoring
- Evidence-based analysis

## Assessment Results

| Metric | Result |
|---|---|
| Checkpoints completed | 5/5 |
| Assessment points | 8/8 |
| Incorrect assessments | 0 |
| Final score | 100% |
| Laboratory result | PASS |

## Lessons Learned

Cryptographic hashing provides a mechanism for detecting
changes to digital artifacts.

Automated comparisons can support file integrity monitoring
and security alert generation.

A detection alert is an investigative starting point rather
than conclusive evidence of malicious activity.

## Continuing Development

Although all assessed checkpoints were completed successfully,
the analyst identified a need for additional independent
practice with PowerShell syntax and detection logic.

Further exercises will reinforce these concepts without
step-by-step guidance.

## Disclaimer

This was an AI-guided, hands-on defensive cybersecurity
laboratory conducted on an authorized local workstation.

Assessment results represent internal training performance,
not an accredited professional certification.
