# Sims Cyber Range — Portfolio release workflow

Apply this checklist to every portfolio release, including research, software and creative updates.

1. Review original sources; classify each project as original evidence, historical report, or simulation. Redact private data; preserve actual investigation dates.
2. Prepare the project report and update the root README registry; apply the mandatory publication and status synchronization gate below before closing the work.
3. Inventory every public HTML page (discover new pages rather than relying on the previous count). Inventory the eight primary pages (currently index.html, cybersecurity.html, research.html, software.html, game-development.html, creative.html, about.html, intelligence.html) and every standalone application route (currently blackbox/index.html and binary-explorer/index.html). Review shared uppercase navigation, mobile navigation, footer, accessibility, internal links and existing content.
4. Update the homepage summaries and counts when applicable. Keep laboratory and real-world research counts distinct. Update relevant category pages; do not invent changes to unrelated projects.
5. Increment the portfolio release version and synchronize release dates and version on all pages. Preserve project-specific dates. All primary pages omit redundant introduction release dates; the synchronized footer is the single source of portfolio release metadata. Preserve project-specific dates on cards. Change asset cache versions only when assets change.
6. Update CHANGELOG.md. Validate the full proposed release: report links, HTML structure, consistent metadata, responsive rendering and no private evidence. Record any checks not performed.
7. Prefer a single atomic commit or reviewed pull request; preserve unrelated files. Check the branch head before publishing.
8. Verify the GitHub Pages deployment and all primary and standalone application pages, including mobile layout, application launch/back links and report links. If deployment or rendering cannot be verified, explicitly mark it pending rather than claiming success.
9. Report the version, commit, changed pages, checks and outstanding limitations.

A release is not fully verified until deployment checks pass. This is a documented manual process; it is not an automated CI gate.

Run `python tools/perimeter/validate.py` and `python -m unittest discover -s tools/perimeter -p 'test_*.py'` before publishing. Check the Operation Perimeter CI result; automated checks supplement rather than replace visual and live verification.

## Required-check verification

Before merging, confirm all configured required checks are satisfied on the pull request. Record any missing or failed checks; do not bypass the ruleset for routine releases.

For production branch changes, retain the active ruleset and five required CI jobs. Preserve controlled negative-path evidence without merging failing fixtures. Verify the current release independently after deployment.

## Section numbering convention

The homepage directory defines seven ordered categories: 01 Labs & Training, 02 Research, 03 Intelligence, 04 Software, 05 Game Engineering, 06 Creative Projects, 07 About & Experience. A page with multiple numbered sections uses its category prefix followed by sequential subsection numbers (e.g., 02.1, 02.2); a single-section page uses its category number. Unnumbered descriptive labels remain unnumbered. The training registry belongs under Labs & Training (01.3); About & Experience has five subsections (07.1–07.5). Project identifiers (SCR-*), evidence IDs and software versions are independent and must not be renumbered. If navigation or section structure changes, update the expected numbering sequences and regression fixtures together; run the validator before merging.


## Maintainer-approved design baseline — v2.13 (December 14, 2026)

The maintainer approved the visual direction and distinct page roles of portfolio v2.13. Use [PR #15](https://github.com/Ricardo-Sims/sims-cyber-range/pull/15) and [baseline commit](https://github.com/Ricardo-Sims/sims-cyber-range/tree/1ba8f8d56fee2039835d17cb68e4294fd2940375) as the reference for future 2.x updates. Preserve this baseline unless the maintainer explicitly approves a design change. A broader redesign is deferred for a future, separately approved v3.0 project; do not initiate it as part of routine publication.

### Visual identity and layout

- Preserve the dark navy background, mint-green accent, muted secondary text, current typography, panel borders, rounded cards, spacing and established responsive grid behavior in assets/site.css.
- Maintain the eight primary portfolio pages, shared uppercase desktop/mobile navigation, active-page indicator, breadcrumbs, release metadata, consistent footer and accessible landmarks. Standalone application routes approved by the maintainer are separate from primary navigation.
- Follow existing card patterns and alignment for new material. Keep peer informational cards consistent; avoid isolated links where equivalent navigation already exists. Prefer mobile-friendly stacking, readable text, consistent button sizing and adequate spacing; avoid horizontal overflow, crowded tags and long undifferentiated text blocks.
- Do not introduce unsolicited colors, fonts, layout frameworks, decorative components, page categories, navigation changes or major restyling. Reuse the existing CSS and components. Targeted fixes for accessibility, responsiveness or defects are permitted through the normal reviewed release process.

### Content ownership — avoid repetition

| Page | Primary purpose |
|---|---|
| Home | Showcase work: concise introduction, accurate portfolio statistics, latest/featured releases and directory. Link to other pages rather than reproducing their contents. |
| Labs & Training | Three latest published labs (01.1), searchable earlier lab reports (01.2), public training progress and technical skills (01.3). Clearly label simulation and guided work. |
| Research | Three selected investigation highlights (02.1), searchable earlier investigations (02.2), research scope and evidence statistics (02.3). Preserve evidence limitations and classifications. |
| Software | Software projects, engineering milestones and validation. |
| Game Engineering | Historical game development, community technology and server engineering. |
| Creative Projects | Independent creative work. |
| Intelligence | Three latest reviewed public-source briefings (03.1), searchable earlier editions (03.2), coverage (03.3) and reporting standards (03.4); no private Evidence Hub connection or automated publication. |
| About & Experience | The person behind the work: professional profile, journey, selected technical experience, professional philosophy and career objectives (07.1–07.5). Keep SCR-IAM-001 here; link to training rather than duplicating the registry or laboratory listings. |

Keep project details in their designated section; concise homepage teasers are allowed when useful, but do not reintroduce redundant profile, training or IAM blocks. Preserve historical classifications, confidentiality restrictions and existing report links. Do not add employer-specific or personal details without explicit permission.

### Shared technical-page layout (v2.32)

All three technical index pages use the same `technical-page` layout: breadcrumb and title, one concise scope paragraph, primary archive and secondary contextual action (full-width aligned buttons on mobile), three featured report cards, searchable earlier report cards, then supplementary scope or training information. Do not insert repeat release dates, decorative hero labels, metrics or supplementary information between the introduction and featured reports. Keep release metadata in the footer and report-specific dates on the cards. Maintain three highlights when sufficient reports exist: newest approved Labs and Intelligence reports, and the three selected Research highlights (review selection on each approved publication). Move displaced featured cards to the archive, preserving every card's full text, classification, stable anchor and canonical link exactly once. Retain the shared search/category controls and progressive enhancement; test card counts, links, layout and section order on each release.

### Labs & Training publication and archive workflow

Apply the same reviewed publication and presentation pattern used by Research and Intelligence. For each completed laboratory or approved public training update:

1. Retain the original lab report, stable SCR identifier, classification (simulation, AI-guided or hands-on as supported), actual completion date, evidence limitations, tags and canonical link. Reconcile the root Laboratory Registry and homepage published-laboratory count only when a genuinely new report is published. Research investigations, software projects and intelligence briefings are not laboratories.
2. Place the latest three published laboratory reports in the featured section (01.1), newest first, using completion date and stable ordering for ties. Put all remaining reports in the searchable earlier-laboratory archive (01.2), newest first. Each report appears exactly once in the page body. Preserve every existing URL and fragment even when a report moves between sections. Use the shared archive keyword/category/count behavior and direct report links; expose all report cards when JavaScript is unavailable.
3. Maintain a concise, dated public training summary and skills registry (01.3). Reference the laboratory archive rather than repeating its report list; link to Research, Software and Intelligence for work owned by those pages. Do not publish private Security+ Academy assessment registers, evidence, scores or current progress from private sources without separate sanitized-content approval. Existing published classifications, assessments and limitations stay intact; do not imply certification or independent proficiency.
4. Keep the homepage to one current highlight per technical category plus the directory and accurate counts; do not replicate report cards or detailed training registries on other pages. Update the canonical owning page rather than duplicating a status update. Preserve meaningful cross-links and old fragment targets.
5. Apply the normal protected release gates, including all five required CI checks, exact report-ID/count/link reconciliation, archive search/category/reset/no-results checks, desktop/mobile layout verification and live deployment checks. Record any visual or deployment limitation separately.

### Design-preservation acceptance gate (manual)

For every public release, compare the proposed page structure and visual changes with the approved baseline. Record checks for desktop and mobile navigation, consistent spacing/card alignment, legibility, no overflow, working links, numbering and absence of unnecessary repeated content. Confirm that new material belongs on the correct page and that other pages have not been unintentionally restyled. Check the actual rendered site where possible; automated static validation does not establish visual quality. If a visual check cannot be performed, mark it pending and obtain maintainer acceptance before declaring the release fully verified.

Documentation-only governance or acceptance-record updates that do not change public HTML, assets or displayed content do not require a portfolio version bump, provided the mandatory publication and status synchronization gate confirms that public summaries are already accurate. They still use a reviewed pull request and the configured required CI checks.

### Baseline evidence

PR #15 was merged into main at 1ba8f8d56fee2039835d17cb68e4294fd2940375. All five required pre-merge and all five post-merge CI jobs passed. The maintainer expressed satisfaction with the appearance and approved preserving it. This qualitative design approval is not a substitute for the complete SCR-QA-007 mobile acceptance checklist; independent deployment/rendering verification and formal acceptance remain pending until documented.

## Private evidence and public portfolio boundary — approved December 20, 2026

Sims Intelligence Toolkit (SIT) is the defensive evidence-collection and analysis workflow. The owner-private SIT Evidence Hub is the operational case register. Sims Cyber Range remains the public portfolio, training archive, interactive laboratory and software-demonstration website. The website is static GitHub Pages; it does not fetch private case records directly. This section is an explicit confidentiality and approval gate for all SIT-derived material before the existing mandatory publication and status synchronization gate. It is a documented manual process, not an automated synchronization service.

### Evidence intake and review

1. Keep the original evidence and reports in approved private storage; import only scope-authorized, sanitized evidence metadata into the owner-private Hub. Preserve stable case and evidence IDs, original observation/retrieval dates, source references, evidence status, attribution of source-reported digests, limitations and the source artifact reference. Distinguish actual observations, owner reports, inferences, synthetic results and blocked/unperformed checks. Never treat no data, failed retrieval or a successful import as proof of a security finding.
2. Keep separate cases and scopes. Check for an existing case and deduplicate normalized records before accepting an import; verify the returned count and read back the records. Preserve original snapshots and avoid deleting or overwriting them when normalizing metadata. Record any unsupported fields or import failures and resolve them privately.
3. Review the assessment with its limitations and intended audience. Mark private or incomplete work as not approved for public release; an assessment may be filed privately without creating a portfolio entry or closing the investigation.

### Controlled publication (private → reviewed → public)

1. Generate a **separate, sanitized public report draft** and, when needed for the static site, a minimal structured JSON export containing only approved display fields. Prefer existing Markdown reports and existing page/card conventions. Retain classifications, relevant dates, supported conclusions, uncertainty and residual limitations; exclude confidential engagement material, raw evidence, secrets, private identifiers, private Hub URLs/credentials and operationally sensitive details. Keep any private-to-public cross-reference or raw-source manifest in private storage. Never place private material in a public branch, pull request, commit history, build artifact or CI log even temporarily.
2. Review the precise proposed public artifacts and destination with the maintainer; obtain explicit approval to publish that sanitized content. Private import approval is not public publication approval, and a client's confidential findings are not portfolio material without separate appropriate authorization. If approval or disclosure rights are unclear, hold the public release and keep the case private. This confidentiality gate takes precedence over automatic portfolio reconciliation.
3. For approved content, follow the existing mandatory publication and status synchronization gate: map the report to the correct public category and canonical project entry; update stale public descriptions, dates, links, status and counts only where needed. Maintain all existing design, navigation, identifiers, release numbering and required-check rules. No automatic duplication of investigation records or new project count for a private import. If only the workflow/documentation changes and no public HTML, assets or displayed content needs editing, retain the current portfolio version.
4. Publish only the reviewed public files via the protected GitHub pull request, five required checks, merge, post-merge checks and deployment verification. Verify live report links and rendered summaries with their qualifications preserved. Record publication commit/release, public report link, approval date, and verification status in the private case or approved private records. If any check fails, stop and mark publication pending; do not bypass controls.
5. Keep the public website independent of private storage: no client-side credentials, direct Hub queries, bulk evidence dumps, scheduled exports, or automated public publishing are authorized by this workflow. Any future automated integration, data-model change or additional public display feature needs separate design, approval, testing and release.

A private evidence import alone never modifies the public website. Public educational labs, software and previously published research remain available and unchanged; this workflow adds controlled evidence handling, not a redesign or a replacement for the portfolio.

## Mandatory publication and status synchronization gate (manual)

Every completed project, lab, research investigation, remediation phase, or material status change must be reconciled with the public portfolio as part of the same closeout workflow, without requiring the maintainer to ask separately. Read this file and the latest report before modifying the repository.

- Compare the canonical report and acceptance evidence against the root registry, relevant public category card, homepage highlights and counters, and any other displayed references. Update stale status, dates, descriptions, links and scope limitations. Do not count a remediation update as a new investigation or lab.
- Publish a concise, sanitized summary on the correct public page and link to the detailed report. Preserve the approved visual baseline and unrelated content. If publication is inappropriate due to confidentiality, safety, or incomplete evidence, document the reason and mark it pending instead of disclosing private material.
- A documentation-only update is permitted only after checking that no public-facing summary needs updating. A material change to project status (including a scoped remediation closure) is not exempt merely because its detailed report is Markdown. If HTML changes, synchronize the release version and date across all pages, update README and CHANGELOG, and run the established protected PR and deployment checks.
- Before merge, explicitly record the report-to-website reconciliation, affected page/card, classification, dates, status, counts, link target and residual limitations. After merge, independently check the live page text and report link plus release consistency; distinguish HTTP checks from owner-reported visual acceptance. Never declare website publication verified from repository contents alone. If live deployment, required CI or visual acceptance is pending, report that status.
- Do not create a second project entry for the same investigation or silently upgrade a scoped acceptance to a comprehensive security guarantee. Preserve original evidence and investigation dates.

This gate is a mandatory human/AI-assisted workflow review, not an automated semantic CI assertion.


## Standalone application architecture — v2.17 (maintainer-approved December 15, 2026)

Keep the Software page as a concise project directory. Larger interactive applications live at dedicated nested routes, with a direct launch link on their Software card, a back link to that card, inherited visual identity, accessible landmarks and synchronized portfolio metadata. Preserve existing card fragment links; application routes do not increase research/lab counts or add primary navigation categories. The first route is `blackbox/index.html` (`/blackbox/`); Binary Explorer uses `binary-explorer/index.html` (`/binary-explorer/`). Atlas is a future proposal, not yet implemented. Register each new application in `APPLICATIONS` in `tools/perimeter/validate.py`; recursive page validation rejects unregistered HTML and checks nested paths, directory index targets, fragments, versions and defensive source patterns while enforcing shared navigation only on the eight primary pages. Test both valid and invalid nested links. Verify every application and existing deep link on mobile and desktop after deployment. No change to production security settings or third-party dependencies is required for this architecture.

## Operation Lighthouse — controlled Intelligence archive (v2.20)

The maintainer requested a dedicated Intelligence page. It originally occupied category 07; v2.29 moves it to category 03 following maintainer navigation feedback, without changing research/lab counts. The page hosts only expressly approved public-source reports; its archive is distinct from private investigation storage and the scheduled personal Lighthouse briefing. The archive was empty in v2.20; approved report editions are separately published. No automatic publication, external API, live threat feed, or private backend access is introduced. See [the editorial and archive workflow](intelligence/README.md) for the report publication checklist and static article format. Use the existing protected release process for every approved edition. Feature the three newest approved briefings and keep all earlier editions in the searchable archive, both in newest-publication order, with accurate dates, links and limitations. For each approved briefing, retain canonical Markdown and generate a matching accessible static HTML report under `intelligence/briefings/`. Register nested report routes in `REPORTS` in the Perimeter validator; include them in synchronized release metadata, local link checks and live acceptance. Reports are not primary pages or applications and must preserve a direct back link to the archive. No private casebook is published.
