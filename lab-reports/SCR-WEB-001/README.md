# Operation Perimeter — SCR-WEB-001

**Assessment date:** December 11, 2026  
**Classification:** Original, AI-assisted, owner-authorized defensive security research  
**Status:** Scoped passive and static review documented; DNSSEC and deployment governance verified; mobile acceptance passed; remaining security verification and remediation outstanding.

## Executive summary

This assessment examined the Sims Cyber Range portfolio's domain infrastructure, public repository, client-side source and continuous integration configuration. The objective was to identify defensive hardening opportunities and establish an evidence-driven remediation lifecycle. It was not a simulated laboratory or a comprehensive penetration test.

## Scope and methodology

- Passive DNS, domain registration and IP registration queries using Sims Intelligence Toolkit.
- Read-only GitHub repository inventory and source retrieval at a consistent revision.
- Review of all seven primary HTML pages, shared JavaScript, CSS and the visible CI configuration.
- Limited screening of 18 additional source and research files for common credential and private-key patterns.
- Preliminary finding classification, evidence logging and remediation retesting.

No exploitation, credential attacks, destructive testing or production configuration changes were performed by the assessment tooling.

## Results

The inspected architecture was consistent with a static website served through an edge network. No external JavaScript imports, HTML forms or iframes were detected in the seven inspected primary pages. No targeted credential-pattern matches were detected in the 18 additionally screened files; this does not establish absence of secrets.

Five preliminary hardening observations were documented across deployment governance, domain security and CI integrity. No high or critical findings were identified within this limited scope. This is not an assurance of overall security. DNSSEC remediation was independently verified on December 12, 2026 at 02:01:37 UTC (December 11, 9:01:37 PM EST). The Verisign registry returned delegationSigned=true and Google Public DNS returned AD=true and Status=0. Both requests returned HTTP 200. SCR-WEB-F002 is closed as of that observation. Deployment governance remediation is also verified (see SCR-WEB-GOV-001 below); other findings remain under remediation.

## Evidence and limitations

The private working ledger retains E001–E031, including source observations, failed queries and retests. The public report intentionally omits unresolved configuration details and raw response metadata. Sources include public DNS and registry records and the inspected GitHub revision. Evidence IDs are retained in the working record, not reproduced as a public vulnerability inventory.

Certificate transparency retrieval failed. Live TLS, HTTP response headers, deployment settings, independent cross-browser rendering and complete Git-history secret scanning were not verified. The static and passive review is documented; the comprehensive audit and remediation lifecycle remain open.

## Next steps

Prioritize defensive configuration review, validate changes independently, extend automated website checks, and verify live transport and browser controls. Publish additional remediation results only after validation and appropriate disclosure review.

## Learning outcomes

Passive infrastructure correlation, static source review, supply-chain risk assessment, evidence handling, vulnerability management and DevSecOps. This project is an educational, AI-assisted assessment of owner-authorized infrastructure, not accredited professional certification.

## Verified remediation evidence

- E030: [Verisign RDAP](https://rdap.verisign.com/com/v1/domain/simscyberrange.com), 2026-12-12T02:01:37.218Z, response SHA-256 reported by toolkit: `0bbd71fcbe9b34524dd9c7c47ab042f66e1f305e67c231d5c47980a9a365aaa1`.
- E031: [Google DNS A response](https://dns.google/resolve?name=simscyberrange.com&type=A), 2026-12-12T02:01:37.220Z, response SHA-256 reported by toolkit: `fba5f6c71ab0439414ee83c4c9be0e715202a45ed579015534306b1dab840b7c`.
- Baseline E004 and retests E012–E015 reported unsigned delegation and unauthenticated DNS responses; the new responses satisfy closure criteria. DNSSEC does not encrypt traffic or establish HTTPS security.

## Mobile acceptance testing — SCR-QA-001

On December 12, 2026, maintainer Ricardo Sims reported manual acceptance testing of the live v2.7 portfolio on an iPhone. All six checks passed: homepage availability, accessibility of all seven pages, mobile navigation consistency, displayed v2.7 version, laboratory and research links, and visual formatting/alignment. No failures were reported. This is maintainer-reported evidence, not independently reproduced browser testing; screenshots, exact device model and browser version were not supplied. Desktop/cross-browser testing, accessibility conformance and transport security remain outside this check. The release tested preceded this documentation update.

## Deployment governance remediation — SCR-WEB-GOV-001

**Date:** December 12, 2026. **Disposition:** Remediated and verified within the tested scope.

The maintainer inspected repository settings and configured an active production branch ruleset targeting the default branch. Five existing GitHub Actions jobs were selected as required checks. The maintainer supplied screenshots of the configuration and merge UI. The positive-path documentation-only [PR #5](https://github.com/Ricardo-Sims/sims-cyber-range/pull/5) showed ten successful check executions (five jobs for each of push and pull request); workflow runs [48993778355](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/48993778355) and [48993778438](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/48993778438) succeeded and the PR was merged after review. In the controlled negative-path [PR #6](https://github.com/Ricardo-Sims/sims-cyber-range/pull/6), a temporary synthetic unittest assertion failed in the required website-validation job ([run 48994233517](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/48994233517)); logs confirmed one assertion failure and exit code 1. The maintainer screenshot at 10:58 AM EST showed two failed required checks, eight successful checks and a disabled merge button. PR #6 was closed without merging; no failing fixture reached main. The [evidence comment](https://github.com/Ricardo-Sims/sims-cyber-range/pull/6#issuecomment-7655084079) preserves the observation.

This verifies ordinary PR merge gating for the tested failure, not resistance to every possible bypass. Force-push and deletion restrictions were configured in the UI but not actively challenged. No prohibited merge was attempted. The maintainer performed configuration; AI assistance supported test preparation and evidence review. Other assessment findings remain open. The original private ledger was not accessible for amendment; existing evidence is retained, and the new GitHub records are supplemental pending private-ledger reconciliation.

## Mobile acceptance testing — SCR-QA-003

The v2.9 numbering correction passed all five required PR checks and all five post-merge CI checks. The maintainer reported eight of eight mobile acceptance checks passed on December 12, 2026, with no issues. See [SCR-QA-003](../SCR-QA-003/README.md) for the acceptance checklist and GitHub evidence. This documents the numbering correction only; it does not close remaining security findings or establish independent deployment-log or cross-browser verification. Original private evidence is preserved and was not accessible for amendment.

## Live transport observation — December 14, 2026

**Disposition:** Partial live verification complete; remediation and independent retest outstanding. This documentation-only follow-up retains portfolio v2.9.

- LIVE-001: Google Public DNS A lookup at 15:44:41.427 UTC returned Status=0 and AD=true; toolkit response SHA-256 `c1ffd495b57c21de489dc674c331f85b779379bbf9113cee0024890b8b1d678d`. This is a fresh authenticated-resolution observation, not a new registry delegation test.
- LIVE-002: Certificate transparency exact-domain query at 15:44:41.401 UTC returned HTTP 200 with an empty array; toolkit response SHA-256 `4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945`. Inconclusive for certificate existence or CT compliance.
- LIVE-003: A one-time isolated GitHub Actions observation at 15:45:26.064480 UTC obtained a successful default-trust TLS handshake with hostname validation, negotiated TLS 1.3, and received HTTPS HTTP 200 from the homepage. The presented leaf certificate expires March 10, 2027 at 13:30:05 UTC. [Evidence run](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49325791879), [job](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49325791879/job/151781122232), [audit source revision](https://github.com/Ricardo-Sims/sims-cyber-range/commit/a4c119ad43ea88795b54094d9e86e9de18aa52a1).
- LIVE-004: The same observation examined cleartext-to-HTTPS redirection and six selected response-header criteria. Hardening review and remediation remain open; detailed unresolved configuration observations are not reproduced in this public report. Header criteria are limited presence/value checks, not browser enforcement validation. The normalized observation is retained in the evidence run.

The direct chat web fetch and local terminal DNS resolution were unavailable; the isolated GitHub runner supplied the live evidence instead. The temporary audit workflow was removed from the audit branch after collection and is not proposed for production. No production configuration, credentials, application code or security policies were changed. Only the apex homepage was tested, from one runner vantage point; supported protocol versions, cipher coverage, certificate transparency completeness, all-route behavior, browser rendering, and policy effectiveness remain unverified. A successful runner exit indicates collection completed, not that all controls passed. The original private evidence ledger was not accessible for amendment; LIVE-* identifiers are supplemental and do not renumber E001–E031. Reconcile the ledger privately and retest after owner-approved configuration remediation before closing findings or releasing v3.0.

## Controlled transport remediation — December 14, 2026

Owner-provided Cloudflare and GitHub Pages configuration screenshots were preserved privately and hashed. The owner approved and performed two changes; no DNS records or bot protection settings were altered.

- Change 001: HTTPS redirection enabled. Independent homepage retest at 15:58:03 UTC observed HTTP 301 to same-host HTTPS and HTTPS 200 with trusted TLS. [Verification run](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49328524127).
- Change 002: Minimum visitor TLS raised to 1.2. Independent retest at 16:01:03 UTC observed server protocol-version alerts for TLS 1.0 and 1.1, successful trusted handshakes for 1.2 and 1.3, and HTTP 301. Automated HTTPS returned 403, so the overall regression job failed. [Verification run](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49329170731). The owner subsequently reported normal browser availability. Native firewall evidence supports high-confidence correlation with a managed bot challenge; exact request attribution is unavailable. The automated 200 criterion remains unmet and the failure is retained.

See [SCR-SOC-002](../SCR-SOC-002/README.md) for the original firewall telemetry investigation. The temporary test workflows were removed from their isolated branches, not merged into production. Private supplemental archive includes the initial assessment, original screenshots, original native JSON, change records, and recalculated integrity manifest. The original E001–E031 private ledger remains unavailable for reconciliation. Origin certificate compatibility, remaining header controls, full Git-history secret review and cross-browser acceptance remain open. No claim of comprehensive security assurance is made. Remediation paused for documentation; no additional production configuration changes were made.

## Mobile acceptance testing — SCR-QA-004

Portfolio v2.10 passed all five required pre-merge and all five post-merge CI checks. On December 14, 2026 the maintainer reported eight of eight mobile acceptance checks passed, including access to the new firewall report and updated assessment. See [SCR-QA-004](../SCR-QA-004/README.md). This release acceptance does not close the outstanding automated availability observation, origin certificate compatibility, header controls or remaining security verification. Independent deployment logs and cross-browser testing remain unverified; remediation stays paused.
