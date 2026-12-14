# SCR-QA-004 — Portfolio v2.10 mobile acceptance

**Date:** December 14, 2026  
**Release:** v2.10, merged in [PR #11](https://github.com/Ricardo-Sims/sims-cyber-range/pull/11)  
**Tested release revision:** `42eac13c63b32397d7c07f22bcde8f01439e8c8d`  
**Disposition:** Maintainer-reported mobile acceptance passed; release CI independently verified.

## Mobile acceptance checklist

Ricardo Sims submitted all eight checks as passed:

| Check | Result |
|---|---|
| Homepage displays five research investigations | Pass |
| Homepage displays five published laboratories | Pass |
| Firewall investigation is featured | Pass |
| Research page displays SCR-SOC-002 | Pass |
| Firewall investigation report link works | Pass |
| Operation Perimeter report contains remediation updates | Pass |
| All seven pages display v2.10 | Pass |
| Navigation and mobile formatting are consistent | Pass |

No failures reported. These are maintainer-reported observations, not independently reproduced browser testing.

## Automated verification

All five required pre-merge and all five post-merge CI jobs succeeded: Python 3.12 and 3.13 on Ubuntu and Windows, plus website validation.

- Pre-merge: [SSEU CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49331195288), [Operation Perimeter CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49331195376).
- Post-merge: [SSEU CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49331293212), [Operation Perimeter CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49331293204).

## Scope and limitations

Acceptance applies to the tested v2.10 release before this documentation-only follow-up. Independent GitHub Pages deployment logs, browser/device version, screenshots, desktop and cross-browser rendering, and formal accessibility conformance were not supplied or independently verified. Release CI success is distinct from live transport and browser security verification. The earlier transport regression HTTP 403 and its high-confidence firewall correlation remain documented in [SCR-WEB-001](../SCR-WEB-001/README.md) and [SCR-SOC-002](../SCR-SOC-002/README.md). No additional Cloudflare settings or production HTML changed in this follow-up. The broader security assessment and original private evidence reconciliation remain open.
