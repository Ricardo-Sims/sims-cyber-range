# SCR-SW-003 — Operation Binary Explorer v0.1.0

**Classification:** AI-assisted defensive software engineering; synthetic artefacts, not live malware or independently authored research.  
**Maintainer:** Ricardo Sims  
**Decision date:** December 16, 2026  
**Status:** Scoped v0.1.0 release accepted December 20, 2026; broader validation and future capabilities deferred.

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

Local model tests: 16/16; existing Blackbox 5/5; Perimeter 31/31 and zero static validator issues; integrity tests 5/5. The local headless browser could not start because its Chromium executable was missing, so this does not establish visual or interactive browser acceptance. Protected CI, deployment and scoped desktop/maintainer phone acceptance were subsequently verified as recorded below.

## Publication gate

Released portfolio v2.18: one new software project (count 3 → 4), unchanged lab and research count (5 each), seven primary pages, nine total HTML routes. Software card `software.html#binary-explorer` links to `binary-explorer/` and this report; the application returns to the card. The homepage engineering milestone and software summary reference the project. Design and Blackbox implementation remain unchanged. Required checks passed before production merge; see the release closeout below.

Phone acceptance after deployment: launch and return links; standard sample and field-to-hex highlight; writable/executable review flag; malformed sample rejection and recovery; readable layout/no horizontal page overflow. Record maintainer-reported results separately from automated tests.

## Release closeout — December 20, 2026

**Disposition:** Scoped release accepted; no application or security-configuration changes required. The December 16 release date and v2.18 portfolio / v0.1.0 software versions are unchanged.

### Automated evidence (independently checked against GitHub)

- [PR #25](https://github.com/Ricardo-Sims/sims-cyber-range/pull/25) merged December 16 at `d87e1e7f26ede0ecc7719e325d6a05dcede88d0d`.
- Pre-merge: five of five required jobs passed — [Perimeter](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49814114532) and [SSEU CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49814114597).
- Post-merge: five of five jobs passed — [Perimeter](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49814223670) and [SSEU CI](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49814223552).
- [GitHub Pages workflow](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49814221526) succeeded, including build, build status and deployment jobs.

### Maintainer-reported mobile acceptance (December 20, 2026)

The maintainer explicitly confirmed all five checklist items passed in the assessment conversation. These are owner-reported results, not an independently reproduced mobile test or a retained screenshot set.

| Check | Result |
|---|---|
| Application loads normally and navigation works | Pass |
| Standard x64 specimen decodes and field selection highlights its original bytes | Pass |
| Writable + executable synthetic specimen produces the defensive review observation | Pass |
| Truncated synthetic specimen is rejected and selecting the standard specimen restores normal operation | Pass |
| Layout is readable without horizontal page overflow | Pass |

**Result: 5/5 owner-reported checks passed.**

### Independent scoped desktop browser verification (December 20, 2026)

A live Chromium browser loaded the application at its public URL and displayed portfolio v2.18. The standard specimen parsed 1,536 bytes and three sections; choosing the PE header pointer updated the selected hex range. The alternate fixture produced the expected static review flag; the truncated fixture was rejected without partial analysis; returning to the standard restored the parsed result. The application-to-Software return link and Software-to-application launch link worked, and the Software card exposed the engineering report link.

This verifies selected interactive behavior on one desktop browser, not exhaustive cross-browser, accessibility or responsive visual testing. No external file, process or real malware was handled. All specimens were inert embedded teaching fixtures.

### Report-to-website reconciliation

Reviewed the root README registry, Software card (`software.html#binary-explorer`), standalone application, and homepage engineering milestone. Public descriptions, release date, stable identifiers and report/application links already accurately describe the read-only synthetic release. Four software projects, five laboratories, five research investigations, seven primary pages and nine HTML routes remain unchanged. The Software card and application link/version were independently observed live; homepage/counters were checked in repository source, not re-rendered in this closeout. Root registry and changelog are updated with the acceptance result. No HTML, CSS, JavaScript, asset versions, security settings or application versions changed; no portfolio version bump is necessary under the documentation-only exception in the release workflow.

### Residual limitations

The earlier unavailable local headless browser is historical; scoped desktop behavior is now independently observed. Broader independent cross-browser/mobile visual and accessibility regression, full PE conformance and general file analysis remain outside this release. Deferred upload and runtime capabilities are not authorized or implemented. No claims regarding real malware, production penetration testing, or comprehensive security assurance follow from this release.
