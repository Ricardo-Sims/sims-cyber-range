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
Model assertions exercised in the development environment; automated Node tests added to existing Perimeter CI. Required CI, live deployment, desktop/mobile browser and accessibility acceptance remain pending until verified. No raw evidence or binary published. Software project count increases from 2 to 3; lab and original research counts unchanged. Publication reconciliation: homepage engineering feature and software directory summary, Software card, root registry, changelog, seven synchronized release versions. No global redesign or production security changes.
