# Operation Perimeter CI v1.0.0

AI-assisted defensive static website validation for Sims Cyber Range. Python 3.12+ standard library only. Run from repository root:

```sh
python tools/perimeter/validate.py
python -m unittest discover -s tools/perimeter -p 'test_*.py'
```

Checks primary and registered standalone application page presence, matching primary navigation destinations, synchronized release metadata across recursively discovered HTML pages, relative local references, directory index targets and fragments, duplicate IDs, inline handlers, insecure URLs, external scripts, selected sensitive filenames and credential patterns. Reports filenames and categories rather than secret values. Twenty-nine regression tests exercise primary-page checks, nested-route success and failure cases, and the Blackbox launch/back-link contract. GitHub Actions runs these checks on push and pull request. This is heuristic current-tree validation, not comprehensive secret scanning, HTML conformance, browser testing, live security testing or change authentication. Required status checks were configured in the production branch ruleset on December 12, 2026; positive and negative-path PR behavior was verified. See the SCR-WEB-GOV-001 section of the assessment. Existing SSEU workflow remains unchanged. See SCR-WEB-001 for the original audit.
