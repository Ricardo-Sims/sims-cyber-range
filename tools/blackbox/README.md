# SCR-SW-002 — Operation Blackbox v0.1.0
Date: December 15, 2026. Classification: AI-guided benign Windows static-analysis exercise and defensive educational software, not a malware investigation or an independent vulnerability assessment.

## Scope and provenance
Maintainer imported a local System32 whoami.exe into Ghidra, reviewed the PE metadata, entry point, static memory map, imports and cross-references, and supplied screenshots and decompiler text during guided analysis. No executable, original source, account information or memory dump is published. Exact file hash, Authenticode status, Windows build and runtime behavior were not independently verified. Ghidra labels and pseudocode are reconstructions.

## Evidence ledger (conversation-derived; raw screenshots not included)
- BB-E001–E005: x86-64 PE identification, entry-point review, static region permissions, no W+X observed in reviewed map, and DLL enumeration (maintainer screenshots; not independently replicated).
- BB-E006–E011: GetTokenInformation import and static cross-references; two-stage buffer sizing/request and error handling, with claim-information selectors interpreted during guided review. Static references do not establish execution frequency.
- BB-E012–E014: supplied FUN_1400086c0 decompilation shows GetProcessHeap and HeapAlloc with flags 0x0c (zero memory and generate exceptions).
- BB-E015: analyst annotation proposed; save/rename not independently verified.
- BB-E016–E018: supplied FUN_140008b74 decompilation shows size helper, memset to zero, HeapFree, and pointer clearing even when HeapFree reports failure.
- BB-E019: supplied FUN_140008c18 decompilation shows validation helper and HeapSize; the decompiler reports an indirect-jump recovery warning. Failure sentinel and caller's 32-bit comparison require care.
- BB-E020: supplied FUN_1400089a8 decompilation shows HeapValidate and explicit failure handling.
- Proposed analyst labels: AllocateZeroedHeapBuffer, ZeroAndFreeHeapBuffer, GetHeapBufferSize, ValidateHeapBuffer. Not original Microsoft symbols.

Successful-path interpretation: size query -> allocation -> information request -> validation -> size retrieval -> zeroing -> release -> pointer clearing. This is a scoped reconstruction, not a runtime trace or proof that every path is safe. No vulnerability established; zeroing one buffer does not prove all copies erased. A static image map is not a live process map.

## Architecture decisions
- ADR-001 (maintainer-approved): synthetic process memory map, five regions.
- ADR-002 (maintainer-approved): chronological event IDs, severity, requests and decisions.
- ADR-003 (maintainer-approved): explainable defensive rules and configurable threshold.
- Implementation choice: browser-only JavaScript, scoped CSS, no backend, no real memory access, no uploads or third-party requests. Heap lifecycle is a separate synthetic successful-path model, not an OS implementation. BB-001 denies W+X; BB-002 alerts once when a configured denial count is reached after reset/configuration. Legitimate software can use W+X; policy alerts are not malware verdicts.

## Validation and release
Model assertions exercised in the development environment; five automated Node regression tests were added to existing Perimeter CI. No raw evidence or binary published. Software project count increases from 2 to 3; lab and original research counts unchanged. Publication reconciliation: homepage engineering feature and software directory summary, Software card, root registry, changelog, seven synchronized release versions. No global redesign or production security changes.

### v2.16 release verification — December 15, 2026

Status: **Scoped release accepted.** [PR #21](https://github.com/Ricardo-Sims/sims-cyber-range/pull/21) merged into main at `70db3c1ea559a255e9794e6e463763ea08ebb776`. Verified GitHub Actions job results:

| Check | Result | Evidence |
|---|---|---|
| Pre-merge website validation | Passed (1/1) | [Perimeter CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49615257464) |
| Pre-merge cross-platform regression | Passed (4/4) | [SSEU CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49615257505) |
| Post-merge website validation | Passed (1/1) | [Perimeter CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49615360707) |
| Post-merge cross-platform regression | Passed (4/4) | [SSEU CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49615360661) |

Independent AI-assisted live desktop Chrome browser observations (1363 CSS-pixel viewport):

- All seven public pages rendered their expected titles, main headings, active navigation and v2.16 release footer dated December 15, 2026. No root horizontal overflow observed at the tested viewport.
- Homepage displayed five published laboratories, five research investigations, three software projects and two creative projects. The Blackbox homepage feature link opened the Software page at the Blackbox section.
- Blackbox report link resolved to this documented repository path; report content retrieved separately via GitHub.
- Synthetic RX request allowed; simultaneous writable/executable permission request denied by BB-001. Three denials at default threshold generated one HIGH BB-002 alert in the observed run. Event IDs advanced chronologically.
- Six heap stages observed: allocate (zero-filled), populate (synthetic bytes), validate, measure, zero, release (no allocated bytes and completion control disabled).
- Changing threshold to 2 reset the denial count. Reset restored default threshold 3, zero denials, unallocated heap, baseline permissions and a fresh baseline event.
- Desktop simulator panels, controls, telemetry and footer visually reviewed; no obvious clipping in the inspected view. Approved v2.13 visual identity preserved.

Maintainer-reported mobile acceptance on December 15, 2026 (3/3): simulator fits phone screen; navigation works; controls and text are readable. This is owner-reported acceptance of Blackbox, not independently reproduced mobile-device testing of all seven pages.

The public homepage and Software descriptions and counts matched the report, so this closeout is documentation-only; no public HTML, asset, project-count or v2.16 metadata change is warranted. No new lab or original research claim. Separate HTTP response-status/header checks, deployment system logs, all-page mobile and cross-browser testing, keyboard-only testing, formal accessibility conformance, and exhaustive failure-path testing were not performed in this closeout. Prior Operation Perimeter residual risks remain unchanged.


### Standalone application workspace — portfolio v2.17

The maintainer approved relocating the existing Blackbox v0.1.0 interface to [a dedicated workspace](https://simscyberrange.com/blackbox/) rather than embedding it in the Software directory. The [original project card link](https://simscyberrange.com/software.html#blackbox) remains valid and provides a launch button and report link. All model/UI JavaScript, simulation behavior and scope remain unchanged; only presentation, routing and validator coverage change. This does not constitute a new investigation or increment the software project's count or version. This release supersedes only the application presentation and routing; the previous v2.16 acceptance record remains historical.

**v2.17 implementation and deployment verification — December 15, 2026:** [PR #23](https://github.com/Ricardo-Sims/sims-cyber-range/pull/23) merged; five pre-merge and five post-merge CI jobs passed and [Pages deployment](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49694298532) succeeded. Independent desktop browser checks confirmed v2.17 on all eight pages, the standalone launch/back links, and unchanged simulator behaviors. Maintainer-reported phone acceptance passed (4/4) on December 15, 2026.

| Verification | Result | Evidence |
|---|---|---|
| Pre-merge website CI | 1/1 passed | [Run 49694227593](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49694227593) |
| Pre-merge SSEU CI | 4/4 passed | [Run 49694227648](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49694227648) |
| Post-merge website CI | 1/1 passed | [Run 49694300767](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49694300767) |
| Post-merge SSEU CI | 4/4 passed | [Run 49694300854](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49694300854) |
| Pages build, status and deployment | 3/3 passed | [Run 49694298532](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49694298532) |

Desktop Chrome observations at a 1363 CSS-pixel viewport: all seven primary pages and the new workspace rendered matching v2.17 release metadata; the existing Software fragment and Launch Blackbox link led to the dedicated workspace; its Back to Software link returned to the card; the Software card no longer contained simulator controls. The application loaded and accepted RX, denied W+X, generated the BB-002 threshold alert at three denials, advanced through all six heap stages, reset a changed threshold to baseline and restored the initial event and heap state. No root horizontal overflow was observed. Inspected rendered desktop workspace used the agreed navy/mint visual identity. Project report link targets the existing canonical documentation. No new project, lab or investigation is counted; Blackbox remains v0.1.0. Maintainer reported four of four phone checks passed on December 15, 2026: opening the original Software card link, launching Blackbox, readable controls/text fitting the phone screen, and returning to the card with Back to Software. This is owner-reported acceptance, not independently reproduced all-page mobile, cross-browser, keyboard-only or formal accessibility testing. No wider security reassessment or Atlas implementation is claimed.
