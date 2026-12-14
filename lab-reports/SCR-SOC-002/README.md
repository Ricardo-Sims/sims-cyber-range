# SCR-SOC-002 — Production Firewall Telemetry & Security Event Correlation

**Investigation date:** December 14, 2026  
**Classification:** Original, owner-authorized defensive research; AI-assisted analysis, not a simulation or professional certification.  
**Disposition:** Scoped event review documented; high-confidence correlation, exact attribution unverified.

## Objective and evidence

Investigate an unexpected automated availability response after an authorized transport-security change and review a native Cloudflare security-event export. The owner operated the dashboard, exported telemetry, and reported normal browser availability; AI assistance supported parsing, correlation, testing and report preparation. The export filename identifies a 24-hour window ending December 14, 2026 at 16:02:48 UTC. The original export and screenshots are retained privately with SHA-256 hashes; raw event records, addresses, Ray IDs and configuration details are intentionally omitted here. Counts were independently recalculated from the original JSON.

## Results

| Metric | Count |
|---|---:|
| Security-event records / unique Ray IDs | 20 / 20 |
| Distinct source IP addresses | 12 |
| Bot Fight Mode managed challenges | 13 |
| Managed WAF blocks | 5 |
| Browser Integrity Check blocks | 2 |

Seven events recorded a block action; 13 recorded a managed challenge. These are security-event records, not total website requests, unique people, successful attacks or confirmed challenge outcomes.

Five managed WAF blocks involved requests for potential WordPress configuration backups. This is consistent with opportunistic sensitive-file reconnaissance; the site is a static portfolio rather than a WordPress installation. No successful exploitation or compromise is established by this export. Network location, provider and user-agent labels do not identify the actual operator.

## Event correlation

An authorized GitHub runner successfully negotiated the intended modern TLS protocols and observed an HTTPS redirect, but its automated homepage request returned HTTP 403. The owner reported normal browser access. A native firewall event at the same second (16:01:03 UTC) recorded a Bot Fight Mode managed challenge; cloud provider, hostname, method, path and empty user-agent field matched the runner context. High-confidence correlation supports a likely security-control interaction rather than a TLS outage. Exact attribution remains unverified because the runner did not record its Ray ID or egress IP. The original automated HTTP 200 acceptance criterion remains unmet. No protection was disabled to obtain a passing result.

## Disposition and lessons

Keep the verified transport changes and existing protective controls. Preserve the original failed test and owner-reported browser acceptance; do not rewrite the failure as a pass. Treat future automated availability measurements separately from browser acceptance and correlate security events where available. No offensive requests, retaliation or third-party probing were performed as part of this review.

Related assessment: [Operation Perimeter SCR-WEB-001](../SCR-WEB-001/README.md). This is a scoped defensive analysis of an event export, not proof of complete visibility, successful challenge enforcement for every request, or absence of compromise.
