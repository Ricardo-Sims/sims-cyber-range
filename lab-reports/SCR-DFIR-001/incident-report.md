# Incident investigation report

**Case:** SCR-INC-2026-001 | **Lab:** SCR-DFIR-001  
**Organization:** SCR Financial Services (fictional)  
**Analyst:** Ricardo Sims | **Date:** December 10, 2026

## Executive summary
A simulated file integrity monitor identified a modified configuration file, a missing application audit file and a newly present PowerShell script on FIN-WS-014. Correlated endpoint, email and network evidence supported a malicious attachment campaign. Finance and HR were confirmed compromised within the scenario; Operations was exposed and requires investigation. Data theft and lateral movement were not established. Proposed severity: High, given confirmed unauthorized changes on multiple endpoints and potential external control; this is an instructor-assigned provisional rating, not a measured organizational impact.

## Technical findings
1. **Integrity (E001–E002):** config.ini changed, audit.log was missing, update.ps1 appeared, payroll.csv retained its baseline hash. PowerShell file write and DELETE access events correlate with these observations; DELETE access alone does not prove completed deletion.
2. **Initial access (E003–E004, E010–E012):** Word spawned PowerShell after a payroll-themed macro-enabled attachment arrived. Simulated behavioral analysis classified the attachment as malicious and reproduced behavior consistent with observed endpoint changes. Independent email delivery is the best-supported route.
3. **Network behavior (E005–E006):** Four connections from PowerShell to 203.0.113.45:443 at 60-second intervals transferred 3,296 outbound and 1,248 inbound bytes. This is consistent with possible C2, but does not establish protocol, purpose or payload content.
4. **Scope (E007–E008, E012):** Full matching SHA-256 values were compared in the simulated EDR search. Finance and HR executed the matching script and showed unauthorized changes. Operations contained it without observed execution. IT had a different hash.
5. **Lateral movement (E009–E010, E013):** SMB sessions were observed, but matching script transfers and unauthorized remote logons were not observed. Coverage was incomplete. Independent email delivery is better supported; lateral movement remains unconfirmed.

| Endpoint | Disposition |
|---|---|
| FIN-WS-014 | Confirmed compromised |
| HR-WS-007 | Confirmed compromised |
| OPS-WS-021 | Exposed; compromise not confirmed |
| IT-WS-003 | No matching artifact; not proof of cleanliness |

## Recommended response
Isolate Finance and HR, restrict Operations pending investigation, preserve endpoint and centralized telemetry, quarantine the attachment, and block validated malicious indicators in a real equivalent incident. Preserve originals and document acquisition times, hashes, custodians and handling. Investigate account activity and persistence before eradication; restore from verified clean sources and monitor recovery. These are recommendations only; no actions were performed on real systems.

## Limitations
No packet payloads, full event records, live samples, forensic images or actual chain-of-custody records were supplied. The abbreviated hashes and behavioral findings are synthetic. Confidential data theft, attacker identity and lateral movement cannot be conclusively established. The report is an instructor-assisted synthesis of the training scenario and analyst decisions.
