# Operation Blackbox: Investigating Windows Network Activity

**Sims Cyber Range | Defensive Security Research | December 21, 2026**

*SCR-WIN-001 · AI-guided, owner-authorized original lab investigation; not a simulation or professional engagement.*

## Overview

A hands-on Windows 11 lab investigation examined outbound operating-system network activity and built a stronger baseline for detecting abnormal behavior. Rather than treating every external connection as suspicious, the investigation followed evidence from the network connection to the process, service, file identity and historical event telemetry.

This work used an owner-controlled virtual machine. It was a real defensive investigation, not a simulated malware incident. No unknown malware was executed, and no third-party system was actively tested.

## Key results

| Investigation | Evidence | Disposition |
|---|---|---|
| SmartScreen outbound activity | Process path, candidate service-host parent, valid Microsoft file signature on a later process instance, passive network-ownership research | Likely benign; original connection not conclusively correlated |
| Windows diagnostic network activity | Sysmon Event ID 3, service enumeration, recorded process lifetime and passive network-ownership research | Likely benign; exact destination service and payload not verified |
| Historical telemetry | Sysmon process creation, network connection and process termination records | Logging operational; retention and clock synchronization remain to be verified |

## Investigation workflow

```text
Observe an outbound connection
            ↓
Identify the originating process
            ↓
Validate file identity and service context
            ↓
Research registered network ownership
            ↓
Correlate historical events and process lifetime
            ↓
Document a qualified analyst disposition
```

## From live observations to historical telemetry

Live process and connection queries answer what is happening at the moment of collection. They are insufficient when a process has already exited. Sysmon was installed and configured in the lab to support collection of:

- Event ID 1 — process creation.
- Event ID 3 — network connections.
- Event ID 5 — process termination.

The network investigation then used a genuine Event ID 3 record and current process/service information. The event was consistent with Windows diagnostic activity; neither the destination's registered network owner nor a legitimate process name alone was treated as proof of benign behavior.

## Analyst judgment and limitations

Both investigated connections were assessed as likely benign with moderate confidence. No malicious behavior was established by the collected evidence. This is a scoped triage result, not a comprehensive assurance statement.

The investigation did not recover the original SmartScreen process's historical event, identify the network payload, independently verify executable bytes, or obtain a full event-log export. A lab clock discrepancy also demonstrated the importance of verifying time synchronization before building a forensic timeline.

## Skills demonstrated

- Windows process and Windows service identification
- Authenticode signature interpretation
- Passive IP registration research
- Sysmon event collection and correlation
- Distinguishing device-reported facts from analyst inference
- Evidence-based triage and documentation

## Next research phase

Establish a time-synchronized, reproducible telemetry baseline and validate detection logic using narrowly scoped benign test activity.

## References

- [Microsoft Defender SmartScreen](https://learn.microsoft.com/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/)
- [Microsoft Sysinternals Sysmon](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon)
- [Microsoft Windows service guidance, including DiagTrack](https://learn.microsoft.com/en-us/windows/iot/iot-enterprise/optimize/services)

*This public report omits raw screenshots, device identifiers, IP addresses, exact process identifiers and exact event timestamps.*

