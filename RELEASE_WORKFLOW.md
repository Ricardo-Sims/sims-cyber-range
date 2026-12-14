# Sims Cyber Range — Portfolio release workflow

Apply this checklist to every portfolio release, including research, software and creative updates.

1. Review original sources; classify each project as original evidence, historical report, or simulation. Redact private data; preserve actual investigation dates.
2. Prepare the project report and update the root README registry.
3. Inventory every public HTML page (discover new pages rather than relying on the previous count). Inventory the current pages (currently index.html, cybersecurity.html, research.html, software.html, game-development.html, creative.html, about.html). Review shared uppercase navigation, mobile navigation, footer, accessibility, internal links and existing content.
4. Update the homepage summaries and counts when applicable. Keep laboratory and real-world research counts distinct. Update relevant category pages; do not invent changes to unrelated projects.
5. Increment the portfolio release version and synchronize release dates and version on all pages. Preserve project-specific dates. Change asset cache versions only when assets change.
6. Update CHANGELOG.md. Validate the full proposed release: report links, HTML structure, consistent metadata, responsive rendering and no private evidence. Record any checks not performed.
7. Prefer a single atomic commit or reviewed pull request; preserve unrelated files. Check the branch head before publishing.
8. Verify the GitHub Pages deployment and all seven live pages, including mobile layout and report links. If deployment or rendering cannot be verified, explicitly mark it pending rather than claiming success.
9. Report the version, commit, changed pages, checks and outstanding limitations.

A release is not fully verified until deployment checks pass. This is a documented manual process; it is not an automated CI gate.

Run `python tools/perimeter/validate.py` and `python -m unittest discover -s tools/perimeter -p 'test_*.py'` before publishing. Check the Operation Perimeter CI result; automated checks supplement rather than replace visual and live verification.

## Required-check verification

Before merging, confirm all configured required checks are satisfied on the pull request. Record any missing or failed checks; do not bypass the ruleset for routine releases.

For production branch changes, retain the active ruleset and five required CI jobs. Preserve controlled negative-path evidence without merging failing fixtures. Verify the current release independently after deployment.

## Section numbering convention

The homepage directory defines six ordered categories: 01 Cybersecurity, 02 Research, 03 Software, 04 Game Engineering, 05 Creative Projects, 06 About & Experience. A page with multiple numbered sections uses its category prefix followed by sequential subsection numbers (e.g., 02.1, 02.2); a single-section page uses its category number. Unnumbered descriptive labels remain unnumbered. The training registry belongs under Cybersecurity (01.3); About & Experience has five subsections (06.1–06.5). Project identifiers (SCR-*), evidence IDs and software versions are independent and must not be renumbered. If navigation or section structure changes, update the expected numbering sequences and regression fixtures together; run the validator before merging.
