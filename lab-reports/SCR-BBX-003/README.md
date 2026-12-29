# SCR-BBX-003 — Operation Watchtower: SIEM telemetry and detection validation

**Classification:** AI-guided, hands-on defensive laboratory using original, benign endpoint telemetry  
**Lab period:** December 22–29, 2026  
**Core detection milestone validated:** December 29, 2026  
**Status:** Scoped functionality validated; operational hardening remains open.

## Executive summary

I built and tested a two-node security monitoring laboratory as a follow-up to Operation Blackbox. A Windows 11 endpoint generated Sysmon events, and an Ubuntu server running Splunk Enterprise received, indexed and searched those events. The exercise progressed from infrastructure setup to troubleshooting the Windows Event Log access control, correlating a process lifecycle and validating a scheduled alert.

The controlling test was a benign Notepad launch, not a malicious incident. The final result was an actual triggered alert in Splunk, supported by the scheduler and endpoint telemetry. This demonstrates a working laboratory detection pipeline, not a production-ready SOC or comprehensive attack detection capability.

## Architecture and scope

```text
Windows 11 endpoint
  Sysmon Operational event channel
  Splunk Universal Forwarder (dedicated virtual service account)
              |
              | private lab network
              v
Ubuntu monitoring server
  Splunk Enterprise > dedicated Events index
              |
              v
Splunk Search & Reporting > scheduled rule > Triggered Alerts
```

All activity was limited to owner-controlled virtual machines and benign Windows activity. No unknown malware was executed, no third-party target was assessed, and no production security controls were changed. The network and account identifiers, exact service configuration, raw events and original screenshots remain private.

## Troubleshooting and remediation

Initial network checks showed an established transport connection. However, the dedicated Sysmon index had no results while the source endpoint was generating events. Forwarder diagnostic events were available in Splunk's internal index, narrowing the issue to collection rather than transport.

The diagnostic log reported Windows error code 5 when subscribing to the Sysmon event channel. Microsoft's error documentation identifies this as an access denial, and Cisco/Splunk's support guidance describes the same failure pattern. The forwarder was using a dedicated virtual service account, not an administrator account.

The service account was granted event-log read access using the Windows Event Log Readers group and the forwarder was restarted. The account remained a dedicated virtual service identity. New Sysmon events then appeared in the intended index. The change was reported and the subsequent event arrival directly observed; final group membership and effective channel access still require readback. Event Log Readers grants read access to channels that permit the group, so this is narrower than full administrator privilege but not necessarily limited to the Sysmon channel.

## Correlating endpoint events

A controlled Notepad launch and exit produced the following paired events in Splunk:

| Sysmon event | Meaning | Evidence |
| --- | --- | --- |
| 1 | Process creation | Observed process creation, with Explorer as parent |
| 5 | Process termination | Observed termination of the same process instance |

The events had the same ProcessGuid and process ID. Based on displayed indexed timestamps, the observed lifetime was about 5.84 seconds. ProcessGuid provides a more reliable correlation key than a process ID alone, because Windows can reuse process IDs.

The events were rendered in XML. Explicit SPL `spath` extraction enabled filtering on the event identifier. A time-bounded snapshot of the index returned the following event distribution:

| Event ID | Description | Count |
| --- | --- | ---: |
| 1 | Process creation | 585 |
| 3 | Network connection | 727 |
| 5 | Process termination | 550 |
| **Total** | | **1,862** |

This is a measured snapshot from the selected search window, not a sustained baseline of normal behavior or coverage of all Sysmon event classes.

## Scheduled detection validation

A temporary, private test rule matched the benign Notepad creation activity using an XML event identifier and a broad process-name text filter. The manual search returned one matching event. The scheduled test then ran at one-minute intervals, with the search intended to allow for a short ingestion delay.

Seven consecutive scheduler executions were inspected: all succeeded, one returned a matching event and six returned zero matches. The Triggered Alerts view displayed a single matching scheduled test alert on December 29, 2026.

| Validation stage | Result |
| --- | --- |
| Endpoint generated new Sysmon events | Observed |
| Index received and returned events | Observed |
| Creation/termination correlation | Observed |
| XML event ID extraction | Verified by search |
| Scheduled detection returned a match | Observed |
| Triggered Alerts entry | Observed |
| Test schedule disabled after validation | Owner-reported; readback pending |

The broad Notepad text filter was intentionally a simple validation fixture, not a robust security rule. No claims about malicious activity, production efficacy, false-positive rates, comprehensive detection coverage, or automated incident response are made.

## Limitations and next steps

This laboratory relies on screenshots and owner reports; raw EVTX and event exports were not acquired or independently hashed. A dedicated index was configured, but its effective retention, capacity and data-integrity settings need readback. The receive interface scope, authenticated encrypted forwarding, resilient startup, stable addressing and service permissions need operational hardening. The trial license warning also makes future scheduled alert availability a separate question.

Next steps are normalized field extraction, more meaningful defensive detections with controlled tests, false-positive and false-negative evaluation, documented response playbooks, retention and security configuration verification.

## Reference documentation

- [Microsoft: Sysmon events and tuning](https://learn.microsoft.com/en-us/windows/security/operating-system-security/sysmon/read-tune-sysmon-events)
- [Microsoft: Windows system error codes](https://learn.microsoft.com/en-us/windows/win32/debug/system-error-codes--0-499-)
- [Cisco/Splunk: Windows Event Log subscription access denial](https://www.cisco.com/c/en/us/support/docs/observability/splunk-platform/splunk-enterprise/6/SPLK054000-splunk-winevtlog-exe-unable-to-subscribe-to-window.html)
- [Splunk: Search-time XML extraction](https://help.splunk.com/en/splunk-enterprise/search/spl-search-reference/10.2/search-commands/spath)
- [Splunk: Scheduled alert configuration](https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.4/create-alerts/create-scheduled-alerts)

---

Sims Cyber Range | Independent, AI-guided defensive laboratory work.

