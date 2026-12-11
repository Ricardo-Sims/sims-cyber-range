# SCR-SEC-LAB-002 — Authentication Incident Investigation

**Completed:** December 10, 2026  
**Track:** CompTIA Security+ SY0-701 preparation  
**Environment:** AI-guided mobile simulation; no live systems accessed or modified  
**Analyst:** Ricardo Sims

## Executive summary
A simulated finance workstation experienced seven failed logons followed by a successful remote interactive logon from an unmanaged guest-network device. Correlation with asset inventory, access policy and endpoint telemetry established a policy violation and a confidentiality risk. A firewall configuration error permitted the prohibited connection. Brute force was suspected; credential acquisition, malware infection, exfiltration and actor identity were not established.

## Evidence register
| ID | Synthetic evidence | Finding |
|---|---|---|
| E001 | Windows authentication sequence | Seven failures (4625), then success (4624), 20:01:02–20:01:16; same account and source |
| E002 | Successful logon detail | Logon Type 10, RemoteInteractive, consistent with RDP |
| E003 | Asset inventory | 10.10.20.84, unmanaged guest VLAN; destination FINANCE-WS01 |
| E004 | Access policy | Guest-to-corporate access and standard finance remote logons prohibited; no applicable exception found |
| E005 | EDR timeline | Desktop session, PowerShell process, finance file access, alert and active remote session |
| E006 | Impact assessment | Sensitive file access observed; external transfer and malware not established |
| E007 | Firewall audit | Misconfigured rule allowed guest-to-finance RDP |
| E008 | Simulated response results | Isolation, session termination, temporary account disablement, log preservation and network block reported |

## Analyst decisions
- Identified a possible brute-force pattern and requested additional evidence rather than declaring compromise prematurely.
- Identified remote interactive access and requested verification of source device and authorization.
- Recognized policy violations, firewall/ACL controls and confidentiality risk.
- Selected workstation isolation, session termination, temporary account suspension and evidence preservation; recommended management notification.
- Distinguished observed file access from proven exfiltration, and legitimate PowerShell execution from proven malware.

## Findings and limitations
The simulated policy violation and firewall misconfiguration were established. The source IP does not identify a person. The authentication sequence is consistent with brute force but does not prove the password acquisition method. PowerShell execution and document access do not establish malware or external transfer. Persistence, broader scope and file modification remain unresolved.

## Recovery recommendations (instructor remediation)
Preserve relevant logs and forensic artifacts; remediate affected credentials; correct and validate network access rules; investigate persistence and additional affected endpoints; verify system integrity; document residual risk, obtain recovery approval and monitor after restoration. A snapshot alone is insufficient to authorize recovery. These are recommendations, not actions performed on real systems.

## Assessment record
| Checkpoint | Verified score |
|---|---:|
| 001 — IAM | 4/5 |
| 002 — Initial assessment | 1/1 |
| 003 — Authentication analysis | 2/2 |
| 004 — Source and policy | 3/3 |
| 005 — Containment | 3/3 |
| 006 — Controls and recovery | Multiple-choice not submitted; qualitative recovery response reviewed |
| **Guided total** | **13/14 (92.9%)** |

Independent written examination (no multiple-choice prompts; prior lessons remained available):
| Topic | Points |
|---|---:|
| Credential attack | 1/1 |
| Event identifiers | 0.25/1 |
| Policy violation | 0.75/1 |
| Firewall failure | 1/1 |
| Containment | 1/1 |
| Evidence limitations | 1/1 |
| Recovery | 0.25/1 |
| **Total** | **5.25/7 (75%)** |

Scoring uses instructor-assigned partial credit, not an accredited exam rubric. Earlier guided scoring erroneously credited six unanswered questions; those are excluded here. Strengths: behavioral correlation, containment and evidence-based conclusions. Reinforcement: AAA accounting, Windows event identifiers, precise policy articulation and recovery criteria. 

## Competencies studied
IAM, AAA, credential attacks, Windows authentication telemetry, network segmentation, CIA triad, security control classifications, incident response, evidence preservation and residual risk.

## Scope and integrity
All incident evidence and response outcomes were fictional. The learner's submitted answers and decisions were evaluated in an AI-guided educational exercise. No live forensic collection, independent production investigation or certification is claimed.
