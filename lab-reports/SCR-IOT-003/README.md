# SCR-IOT-003 — Roku External Control Protocol & Access Control Analysis

**Investigator:** Ricardo Sims  
**Original investigation:** July 23, 2026  
**Publication:** December 11, 2026  
**Classification:** Historical home-lab investigation; original report reviewed  
**Evidence status:** Original two-page PDF recovered and reviewed; original PCAP unavailable

## Executive summary

The original investigation examined discovery, enumeration and authorization behavior on an owned Roku television in a home laboratory. Selected read-only ECP operations returned information while other read-only operations and a remote-control command were denied in Limited mode. This demonstrates operation-specific access restrictions in the documented configuration, not a vulnerability or a bypass.

## Source and scope

Source: Roku_ECP_Protocol_Analysis_Report_Part1.pdf, pages 1–2, dated July 23, 2026 in library metadata. The entire report was reviewed for this publication. Its observations are historical and have not been reproduced. No new requests were sent to a device or external service.

The original report identifies a 65-inch onn. Roku TV, Roku OS 15.2.4 (Build 3442), Limited mode, HTTP-based ECP, SSDP, mDNS and DIAL. Tools included Wireshark, a browser, PowerShell/curl and Nmap.

## Documented observations

| Operation | Historical result |
|---|---|
| Device metadata query | HTTP 200; XML metadata returned |
| Active application query | HTTP 200; current application information returned |
| Installed applications query | HTTP 403; denied in Limited mode |
| Media player query | HTTP 403; denied in Limited mode |
| Home-button control operation | Denied; numeric HTTP status not recorded |

The original report describes local discovery advertisements, a retrievable device description and an embedded HTTP service. It reports that selected device metadata was accessible without authentication on the local network.

## Security interpretation

The contrasting outcomes of read-only requests indicate that HTTP method alone does not explain access decisions. The documented control command was denied. The observations support operation-specific authorization behavior but do not establish its internal implementation, comprehensive coverage, or security of other firmware versions.

Local metadata exposure is an inventory and privacy consideration, not automatically a security vulnerability. Discovery and access control are separate mechanisms: a discoverable service need not allow every operation.

## Defensive recommendations

Maintain supported firmware, retain restrictive access settings, limit IoT network reachability to authorized devices, and review discovery and control traffic as part of network monitoring. Any follow-up should use owned equipment and respect access restrictions.

## Limitations

The original raw PCAP, request logs and independent evidence hashes are unavailable. This is a report-based retrospective, not a fresh packet-level reanalysis. No claim of successful software remote implementation, authentication bypass, complete endpoint coverage or current product behavior is made. Device-specific identifiers and private network details are excluded.

The original report proposed further authorized research and explicitly ruled out bypassing security controls.

## Conclusion

This investigation demonstrates historical experience with local service discovery, protocol observation and access-control analysis. It complements SCR-IOT-001 and SCR-IOT-002 while retaining a distinct evidence classification.
