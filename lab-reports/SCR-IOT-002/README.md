# SCR-IOT-002 — Ring Video Doorbell Communication Analysis

**Investigator:** Ricardo Sims  
**Original investigation:** July 17, 2026 (Case 002)  
**Reanalysis and publication:** December 11, 2026  
**Classification:** Real-world IoT research; passive, AI-assisted evidence reanalysis  
**Status:** Preliminary reanalysis published

## Executive summary

Offline analysis of a Ring Video Doorbell (2nd Generation) capture establishes UDP-dominant communication and TCP payloads consistent with TLS records. The original research examined local network exposure and cloud communications. This report distinguishes historical observations from newly verified evidence.

## Scope and methodology

The historical project used an isolated Windows mobile hotspot, Wireshark 4.6.7, Nmap and nslookup, with idle, motion, Live View and two-way communication phases. The original report, Case_002_Ring_Video_Doorbell_Communication_Analysis.pdf, is referenced in recovered project records. The current reanalysis used Python to parse PCAPNG blocks, Ethernet and IPv4 transport headers, count captured bytes and inspect protocol signatures. No external hosts were contacted.

## Evidence registration

| Attribute | Value |
|---|---|
| Format | PCAPNG / Ethernet |
| File size | 11,057,680 bytes |
| Captured frame bytes | 10,684,549 |
| Packets | 11,056 |
| Start UTC | 2026-07-17 16:44:39.802701 |
| Duration | 77.436969 seconds |
| SHA-256 | `47ce0e85ab66229eba3b67c6dc402acbc26fd0a25cfa4682354d4c9f058de3da` |

The raw capture is retained privately. The digest identifies the submitted evidence, not an independently documented chain of custody.

## Protocol distribution

| Protocol | Packets |
|---|---:|
| IPv4 UDP | 10,908 |
| IPv4 TCP | 140 |
| IPv4 ICMP | 6 |
| ARP | 2 |
| Total | 11,056 |

UDP accounts for 98.66% of captured packets. Two principal outbound UDP flows to a single remote address account for approximately 10.52 MB of captured frame bytes, consistent with substantial upstream data transmission. The application payload and exact media function remain unverified.

## Protocol and cloud observations

46 TCP segments began with bytes consistent with TLS record headers. This is a preliminary signature count, not a count of sessions or proof of negotiated encryption parameters. No UDP packets matched the preliminary STUN magic-cookie or DTLS record-header checks used in this reanalysis. No conventional outbound UDP DNS queries were decoded; cached resolution or other mechanisms cannot be excluded.

The historical report identified TLS 1.2, Amazon EC2 infrastructure and the TLS server name fw.prod.gws.ring.amazon.dev. Those historical observations have not been independently validated through full handshake decoding or current infrastructure attribution.

## Local exposure and privacy assessment

The historical investigation reported no accessible TCP services during local testing. This is not proof of an absent attack surface: scan coverage, device state and network conditions constrain the observation. The current passive capture cannot establish comprehensive inbound reachability, confidentiality of every payload, or absence of vulnerabilities.

Recommended defensive measures include maintaining supported firmware, segmenting IoT devices and monitoring changes to expected communication patterns.

## Comparison with SCR-IOT-001

The bird feeder capture contained 32,287 packets with 95.8% IPv4 UDP and 14,349 preliminary STUN signature matches. The Ring capture contained 11,056 packets with 98.66% IPv4 UDP and zero matches using the same preliminary STUN test. Different capture durations and activity patterns prevent direct throughput or security rankings.

## Limitations and conclusion

The capture spans only 77.44 seconds. Full stream reassembly, TLS handshake validation, application protocol decoding and correlation with individual activity phases remain outstanding. The original PDF findings are based on recovered project context rather than a fresh full-document audit. Private IP addresses, MAC addresses, household identifiers and raw payloads are omitted.

This case demonstrates evidence preservation, passive network analysis, traffic profiling and careful distinction between observed behavior and analytical hypotheses. It is not a comprehensive product security audit.
