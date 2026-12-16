# SCR-SW-003 — Operation Binary Explorer v0.1.0

**Classification:** AI-assisted defensive software engineering; synthetic artefacts, not live malware or independently authored research.  
**Maintainer:** Ricardo Sims  
**Decision date:** December 16, 2026

## ADR-001 — Functional parser (accepted)

The maintainer explicitly approved option B on December 16, 2026: parse actual bytes of embedded, synthetic PE-shaped specimens in the browser.

- A: predefined display — rejected because the displayed values would not be independently derived from bytes.
- B: functional parser — accepted because it connects raw evidence to structured interpretation without external input.
- C: local-upload analyzer — deferred; untrusted-file handling and a broader format-validation contract need separate design and review.

Consequences: the application has a pure JavaScript model and a separate presentation layer; deterministic fixtures make positive and negative tests reproducible. The browser reads only embedded data, never executes the specimens or accesses processes. No additional server, dependencies, upload, export, or permission changes.

## Architecture

Synthetic byte array → bounds-checked DataView reads → structured decoded fields, section flags and DLL descriptors → DOM text nodes + selected raw-byte viewer.

The three specimens are an inert x64 header, the same header with different section flags, and a truncated header. They intentionally lack a runnable DOS stub, usable entry point, instruction payload and callable import thunk. Values are teaching examples, not loader-valid Windows programs. No claims about real malware or runtime activity follow from them.

The model checks the DOS and PE signatures, header offset, supported optional header magic, bounded section count and table, file-backed raw ranges, and a limited import descriptor directory. It reads the DLL name through a bounded RVA-to-file-offset mapping. Function-name and ordinal decoding, signature verification, complete loader conformance, overlapping-section analysis, full PE32/ARM64 fixture coverage and general-purpose file analysis are deferred. Section flags and import declarations alone cannot establish maliciousness. Source for format interpretation: [Microsoft PE format reference](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format) (consulted December 16, 2026).

## Verification

Run from repository root:

```sh
node --test tools/binary-explorer/test_binary_explorer.cjs
node --test tools/blackbox/test_blackbox.cjs
python tools/perimeter/validate.py
python -m unittest discover -s tools/perimeter -p 'test_*.py'
python -m unittest discover -s SCR-CRYPTO-001 -p 'test_*.py'
```

Local model tests: 16/16; existing Blackbox 5/5; Perimeter 31/31 and zero static validator issues; integrity tests 5/5. The local headless browser could not start because its Chromium executable was missing, so this does not establish visual or interactive browser acceptance. Protected CI, deployment, desktop and maintainer phone checks remain pending until recorded separately.

## Publication gate

Proposed portfolio v2.18: one new software project (count 3 → 4), unchanged lab and research count (5 each), seven primary pages, nine total HTML routes. Software card `software.html#binary-explorer` links to `binary-explorer/` and this report; the application returns to the card. The homepage engineering milestone and software summary reference the project. Design and Blackbox implementation remain unchanged. Required checks must pass before production merge.

Phone acceptance after deployment: launch and return links; standard sample and field-to-hex highlight; writable/executable review flag; malformed sample rejection and recovery; readable layout/no horizontal page overflow. Record maintainer-reported results separately from automated tests.
