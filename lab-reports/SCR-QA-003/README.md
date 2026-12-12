# SCR-QA-003 — Portfolio v2.9 mobile acceptance testing

**Date:** December 12, 2026  
**Status:** Accepted by maintainer within the tested mobile scope  
**Release tested:** Portfolio v2.9, merge commit `73fb564c1d430184a64a841b1dd92dea8e69a322`  
**Test target:** https://simscyberrange.com  
**Tester:** Ricardo Sims (maintainer); AI-assisted documentation

## Objective

Verify the corrected numbering hierarchy and check for visible regressions after merging the numbering fix in [PR #8](https://github.com/Ricardo-Sims/sims-cyber-range/pull/8).

## Manual acceptance results

The maintainer submitted a completed eight-item mobile checklist and reported that all checks passed.

| Check | Expected result | Maintainer-reported result |
|---|---|---|
| QA-003-01 | Homepage displays v2.9 | Pass |
| QA-003-02 | Cybersecurity labels 01.1 and 01.2 | Pass |
| QA-003-03 | Research labels 02.1 and 02.2 | Pass |
| QA-003-04 | Software label 03 | Pass |
| QA-003-05 | Game Engineering label 04 | Pass |
| QA-003-06 | Creative Projects label 05 | Pass |
| QA-003-07 | About & Training labels 06.1, 06.2 and 06.3 | Pass |
| QA-003-08 | No visual or navigation issues | Pass |

**Result: 8/8 passed (100%); no failures or observations reported.**

## Independently verified GitHub evidence

- PR #8 merged at 2026-12-12 18:43:45 UTC; merge commit `73fb564c1d430184a64a841b1dd92dea8e69a322`.
- All five required pull request jobs succeeded: [website validation](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49011270265) and [four SSEU regression jobs](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49011270267).
- All five post-merge jobs succeeded: [website validation](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49011742788) and [four SSEU regression jobs](https://github.com/Ricardo-Sims/sims-cyber-range/actions/runs/49011742797).
- GitHub branch search returned no matching development branch after deletion.
- The v2.9 change included four new regression tests covering incorrect, missing and duplicate numbering and permitted unnumbered/project labels.

## Disposition and limitations

The v2.9 numbering correction is accepted within the maintainer-tested mobile scope; the release documentation records completion without incrementing the version because this is a documentation-only follow-up. Manual live results are maintainer-reported, not independently reproduced. Exact device/browser versions, screenshots and independent GitHub Pages deployment logs were not available. Desktop and cross-browser coverage, accessibility conformance, transport security and remaining Operation Perimeter findings are not closed by this test. No security configuration was changed or bypassed.

The public report is supplemental evidence; the original private evidence ledger was not accessible for amendment.
