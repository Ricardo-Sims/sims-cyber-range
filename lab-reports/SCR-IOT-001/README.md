# SCR-IOT-001 — Smart Bird Feeder Network Investigation

**Investigator:** Ricardo Sims  
**Original capture:** July 14, 2026  
**Reanalysis and publication:** December 11, 2026  
**Classification:** Real-world IoT research; passive, AI-assisted evidence reanalysis  
**Status:** Preliminary findings published; deeper protocol validation outstanding

## Executive summary

This investigation examines the network behavior of a consumer smart bird feeder camera associated with VicoHome. Offline examination of the original packet capture established UDP-dominant traffic, VicoHome-related DNS queries and substantial STUN-formatted traffic consistent with real-time connectivity mechanisms. These observations do not establish a vulnerability or prove the contents of media streams.

## Scope and evidence

Historical project context identifies an isolated Windows hotspot and Wireshark capture. The December reanalysis used Python to parse PCAPNG enhanced packet blocks, Ethernet, IPv4 transport headers, DNS queries and STUN signatures. No external endpoints were contacted.

| Evidence attribute | Value |
|---|---|
| Evidence format | PCAPNG, Ethernet |
| Size | 8,042,592 bytes |
| Packets | 32,287 |
| Start (UTC) | 2026-07-14 12:50:56.990 |
| Duration | 323.95 seconds |
| SHA-256 | `7f05c77898d4475215b9ec4444d53b77aeba835c93951dd2a2c013c74d3f1081` |

Original capture is retained privately to protect household information. The hash identifies the submitted evidence, not an independently documented chain of custody.

## Network protocol distribution

| Protocol | Packets |
|---|---:|
| IPv4 UDP | 30,933 |
| IPv4 TCP | 1,005 |
| IPv4 ICMP | 325 |
| IPv6 | 18 |
| ARP | 6 |
| Total | 32,287 |

IPv4 UDP accounts for approximately 95.8% of packets. This is consistent with real-time communications, but transport protocol alone cannot identify application content.

## DNS observations

| Queried name | Observed queries |
|---|---:|
| api-us.vicohome.io | 10 |
| log-us.vicohome.io | 8 |
| ntp-new.vicoo.tech | 2 |
| AWS ELB hostname containing snowplow | 2 |

These names demonstrate observed DNS activity, not proof of successful connections, ownership, data collection practices or service purpose. The Snowplow label suggests a possible analytics dependency; this remains a hypothesis.

## STUN and encrypted communications

14,349 UDP packets matched a preliminary STUN signature check (minimum header length, leading message bits and magic cookie 0x2112A442). This is consistent with NAT traversal and real-time connectivity. Full message classification and transaction correlation remain outstanding.

Earlier investigation notes reported TLS and DTLS traffic and approximately 5 MB of possible media traffic. These historical observations require deeper independent decoder validation before being treated as confirmed application-level findings. No claim is made that credentials or video were absent from plaintext traffic.

## Security and privacy assessment

- UDP predominance and STUN signatures are not inherently malicious.
- DNS names expose service dependency metadata to observers of the capture.
- Encryption, authentication and firmware security cannot be comprehensively assessed from this short capture.
- No exploit testing, third-party scanning or vulnerability claim is included.
- Recommended defensive measures include IoT network segmentation, supported firmware updates and monitoring unexpected changes in outbound traffic.

## Limitations and next steps

The capture spans approximately 5 minutes and 24 seconds. Tshark and Wireshark were unavailable in the reanalysis environment; manual parsing is not a substitute for independent protocol decoding. Full stream reassembly, STUN transaction validation, TLS/DTLS handshake analysis and plaintext exposure assessment remain outstanding. Private addresses, device identifiers and raw packet contents are deliberately excluded.

## Conclusion

The original evidence supports a reproducible preliminary baseline of smart-camera network activity. This case demonstrates passive network analysis, evidence hashing, protocol identification, privacy-aware reporting and separation of observation from hypothesis. It is not a comprehensive device security audit.

Ring doorbell research will be documented separately when its evidence is available.
