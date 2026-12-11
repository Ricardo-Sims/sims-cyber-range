# SCR-MAL-001 — Foundations of Malware Analysis & Detection Engineering

**Date:** December 11, 2026  
**Status:** Completed  
**Classification:** AI-guided simulated malware analysis research (mobile training)

## Executive summary

Ten guided checkpoints examined a fictional Windows executable, Invoice_December.pdf.exe, through supplied static and behavioral exhibits. No executable was acquired or run. The exercise developed foundational evidence interpretation and defensive detection reasoning.

## Methodology and findings

| Evidence (synthetic) | Interpretation |
|---|---|
| Double extension, unsigned file, MZ header | Suspicious presentation; not proof of malware or a fully validated PE |
| Strings and imports referencing registry and HTTP functionality | Potential capabilities; not observed execution |
| PowerShell child process; secondary executable created and launched | Suspicious process relationship; commands and intent unknown |
| Startup-related registry value modification | Possible persistence; exact value and effectiveness unverified |
| Five DNS queries at 60-second intervals, NXDOMAIN | Possible beacon-like activity; no successful connection observed |
| Matching hash and DNS activity on simulated WS-004 | Prioritize correlation; compromise not independently established |

## ATT&CK and detection

PowerShell process creation is consistent with T1059.001 as a candidate mapping; command purpose unknown. T1547.001 is a candidate pending exact registry evidence. Failed DNS resolution does not establish T1071.004 DNS-based command and control.

A guided experimental Sigma example matched an invoice executable spawning PowerShell using process creation telemetry and AND logic. Conceptual evaluation only; no SIEM deployment, real telemetry or production validation. The exercise distinguished true/false positives and negatives.

## Defensive recommendations

For an analogous real incident, follow authorized containment procedures, preserve evidence, investigate process ancestry and commands, validate registry and network artifacts, scope affected endpoints and test detection logic.

## Training outcome

Ten checkpoints completed. Scores: 2.5/3, 5/5, 8/8, 8/8, 8.5/9, 8⅓/9, 7.5/9, 9.5/11, 8/12, 5/5. Total: 70⅓/79 (89.03%, rounded). Includes partial credit, reference-assisted responses and three skipped narrative questions. Final checkpoint: 5/5 without references. Reinforced PE section recall, artifact versus behavioral detection and false negatives. Further development: independent narrative writing and tool-based analysis.

## Limitations

All exhibits were synthetic and provided by an AI tutor. No actual hashes, binaries, packet captures or forensic acquisitions are available for this case. Successful persistence, C2, exfiltration, ransomware and attribution were not established. This is an educational record, not evidence of independent professional malware analysis or certification.

Next step: controlled static analysis of benign executables with independently collected evidence.
