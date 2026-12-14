# SCR-SW-002 — Operation Blackbox
## v0.1.0 — development candidate, December 14, 2026
AI-assisted educational software. A synthetic ELF64 header explorer integrated into the Software page. No executable content, uploads, network calls, tracking or persistence in the tool. Not a malware scanner, file validator, or proof of platform compatibility.

### Design
A 64-byte Uint8Array and DataView encode ELF identification, object type, machine, version and header size. Controls select byte order and sample values; eight fields expose offsets and decoded meaning. The fixture is not a complete executable. The demonstration deliberately omits program/section tables. DOM output uses textContent and local scripts, with no dynamic HTML from inputs.

### Validation
During development, the AI assistant executed 8 core fixture combinations (2 machines × 2 byte orders × 2 types) and 3 rejection cases (short header, invalid magic, invalid encoding) using the same core functions serialized into the proposed script. 11/11 passed. This is not a browser test or independent maintainer demonstration. Required repository CI, mobile interaction, keyboard accessibility and live deployment remain pending.

### Maintainer contributions
**ADR-001 — December 14, 2026 (maintainer decision):** Ricardo Sims selected a simulated process memory map with separate code, read-only data, writable data, heap and stack regions instead of a single-page simulator. This records the actual design selection, not independent implementation or a competency assessment. AI assistant implemented the model. Maintainer review, technical explanation and observed browser output remain pending.

Reference: https://refspecs.linuxfoundation.org/elf/gabi4+/ch4.eheader.html

### Module 002 — Memory permissions
Five synthetic 4 KiB regions with independent R/W/X state. A pure policy function rejects simultaneous W and X, preserving effective state; access checks use applied permissions only. The assistant chose explicit Apply and Reset controls and always-on W^X for the first candidate. No actual memory or OS APIs. The addresses and section labels are illustrative, not an ELF loader or actual process mapping.

Development runtime: 69/69 model checks passed (40 region/request combinations, 24 access checks, one default check, three invalid masks, one unknown region). Persistent Node tests added at `tools/blackbox/memory.test.cjs`; run `node --test tools/blackbox/memory.test.cjs`. Test file execution in Node/CI and browser acceptance remain pending. No production merge.

### ADR-002 — Security event telemetry (maintainer decision)
December 14, 2026: Ricardo Sims approved chronological event IDs, severity levels, permission requests and policy decisions for Module 003. AI assistant implemented the feature. Engineering defaults chosen by assistant: paired request/decision records with shared request ID; INFO for normal activity, WARN for rejected policy requests; newest 200 records retained locally; process reset preserves event history; reload starts a new session. A denied request is not proof of compromise. No real system data or external storage.

Development runtime: 43/43 telemetry checks passed (40 correlated request/decision combinations, retention, sequence continuity, empty session). Persistent Node tests added at `tools/blackbox/telemetry.test.cjs`, integrating actual permission policy with telemetry. Saved suite execution, browser acceptance, CI and deployment pending. This records a genuine maintainer architecture decision, not an independent coding or competency claim.
